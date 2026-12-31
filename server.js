'use strict';
/* Vila Viva · servidor MMO.
   - Serve o jogo (public/vila-viva.html) com a ponte de rede injetada.
   - /ws: sala em tempo real (retransmite mensagens e presença) e banco simples (o mundo salvo).
   O jogo continua com um jogador "anfitrião" (o mais antigo conectado) que simula o mundo; o servidor
   guarda o mundo no disco, então a vila continua existindo quando todos saem. */
const http=require('http'), fs=require('fs'), path=require('path'), crypto=require('crypto'), zlib=require('zlib'), {WebSocketServer}=require('ws');
const createAccounts=require('./accounts');
const PORT=+process.env.PORT||3000;
const DATA=process.env.DATA_DIR||path.join(__dirname,'data');
const GAME=process.env.GAME_FILE||path.join(__dirname,'public','vila-viva.html');
const ADMIN_KEY=process.env.ADMIN_KEY||'';
const MAX_PEERS=+process.env.MAX_PEERS||40, MAX_ROOMS=+process.env.MAX_ROOMS||20, MAX_DOC=8*1024*1024, RATE=+process.env.RATE||150;
fs.mkdirSync(DATA,{recursive:true});
// ---- saúde (M03): erros recentes e contadores, visíveis em /status sem abrir o servidor ----
const HEALTH={start:Date.now(),errs:[],nErr:0,conn:0,desc:0,full:0};
const _ce=console.error.bind(console);
console.error=(...a)=>{ try{ HEALTH.nErr++; HEALTH.errs.push({t:Date.now(),m:a.map(x=>x&&x.message||String(x)).join(' ').slice(0,200)}); if(HEALTH.errs.length>30) HEALTH.errs.shift(); }catch(e){} _ce(...a); };
process.on('unhandledRejection',e=>console.error('promessa sem tratamento',e&&e.message||e));
process.on('uncaughtException',e=>console.error('erro não tratado',e&&e.stack||e));
let shimSrc=fs.readFileSync(path.join(__dirname,'report.js'),'utf8').replace('__REL__',String(process.env.RENDER_GIT_COMMIT||'dev').slice(0,7)).replace('__LIVE__',process.env.SENTRY_LIVE==='1'?'1':'0')+'\n'+fs.readFileSync(path.join(__dirname,'shim.js'),'utf8');
shimSrc=shimSrc.replace('__SHIFT__',String((shimSrc.match(/\n/g)||[]).length)); // Parte 514: o Sentry desconta as linhas postas antes do jogo
let htmlCache={m:0,body:null,etag:'',gz:null,br:null};
function gameHtml(){ const st=fs.statSync(GAME); if(!htmlCache.body||st.mtimeMs!==htmlCache.m){ let h=fs.readFileSync(GAME,'utf8');
    if(!/<!doctype/i.test(h)) h='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>*,*::before,*::after{box-sizing:border-box}body{margin:0}</style><script>'+shimSrc+'</script></head><body>'+h+'</body></html>';
    else h=h.replace(/<head[^>]*>/i,m=>m+'<script>'+shimSrc+'</script>');
    htmlCache={m:st.mtimeMs,body:h,etag:'"'+crypto.createHash('sha1').update(h).digest('hex').slice(0,16)+'"',gz:null,br:null}; } return htmlCache.body; }
// Parte 507: o jogo vai comprimido (brotli ou gzip, feito uma vez) e com ETag; quem já tem a versão atual recebe 304 e não baixa de novo
function gameEnc(acc){ gameHtml(); const C=htmlCache; acc=String(acc||'');
  if(/\bbr\b/.test(acc)){ if(!C.br) C.br=zlib.brotliCompressSync(Buffer.from(C.body),{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:9,[zlib.constants.BROTLI_PARAM_SIZE_HINT]:C.body.length}}); return ['br',C.br]; }
  if(/\bgzip\b/.test(acc)){ if(!C.gz) C.gz=zlib.gzipSync(Buffer.from(C.body),{level:9}); return ['gzip',C.gz]; }
  return [null,C.body]; }
function sendGame(req,res){ const b=gameHtml(), tag=htmlCache.etag; const hd={'content-type':'text/html; charset=utf-8','cache-control':'no-cache','etag':tag,'vary':'Accept-Encoding'};
  const inm=String(req.headers['if-none-match']||''); if(inm&&inm.split(/\s*,\s*/).includes(tag)){ res.writeHead(304,{etag:tag,'cache-control':'no-cache','vary':'Accept-Encoding'}); return res.end(); }
  let enc=null, body=b; try{ [enc,body]=gameEnc(req.headers['accept-encoding']); }catch(e){ enc=null; body=b; } if(enc) hd['content-encoding']=enc;
  res.writeHead(200,hd); return res.end(req.method==='HEAD'?undefined:body); }

// ---- salas ----
const rooms=new Map(); // nome -> {name, peers:Map, docs:Map, dirty:Set, timer}
const slug=s=>String(s||'vila').replace(/[^\w-]/g,'').slice(0,32)||'vila';
function roomFile(r,p){ return path.join(DATA,r.name+'__'+p.replace(/[^\w-]/g,'_')+'.json'); }
function getRoom(name){ let r=rooms.get(name); if(r) return r; if(!(name in META)&&roomCount()>=MAX_ROOMS) return null;
  r={name,peers:new Map(),docs:new Map(),dirty:new Set(),rdirty:new Set(),timer:null,rtimer:null}; rooms.set(name,r); return r; }
// Armazenamento externo opcional (Upstash Redis via REST): a vila sobrevive a reinícios mesmo sem disco.
const REMOTE_URL=(process.env.UPSTASH_REDIS_REST_URL||'').replace(/\/$/,''), REMOTE_TOKEN=process.env.UPSTASH_REDIS_REST_TOKEN||'', REMOTE=!!(REMOTE_URL&&REMOTE_TOKEN);
const REMOTE_MS=+process.env.REMOTE_SAVE_MS||45000;
async function rcmd(args){ const res=await fetch(REMOTE_URL,{method:'POST',headers:{authorization:'Bearer '+REMOTE_TOKEN,'content-type':'application/json'},body:JSON.stringify(args)}); if(!res.ok) throw new Error('remoto '+res.status); const j=await res.json(); if(j.error) throw new Error(j.error); return j.result; }
const rkey=(r,p)=>'vila:'+r.name+':'+p.replace(/[^\w-]/g,'_');
async function readDoc(r,p){ if(r.docs.has(p)) return r.docs.get(p); let v=null;
  if(REMOTE){ try{ const t=await rcmd(['GET',rkey(r,p)]); if(t) v=JSON.parse(t); }catch(e){ console.error('leitura remota falhou',p,e.message); } }
  if(v==null){ try{ v=JSON.parse(fs.readFileSync(roomFile(r,p),'utf8')); }catch(e){} }
  if(r.docs.has(p)) return r.docs.get(p); r.docs.set(p,v); return v; }
// Parte 514: o mundo (world/*) só é gravado por quem hospeda a vila agora; se ninguém hospeda (vila solo, primeira vez), quem chega primeiro grava.
// Dois anfitriões ao mesmo tempo: vale o que hospeda há mais tempo (menor 'ha').
// Parte 818: o servidor guarda quem hospeda (r.host). Quem hospeda é o único que grava o mundo; sem ninguém hospedando, quem chega primeiro grava.
function canWrite514(r,id,pe,p){ if(!/^(world|ckpt)\//.test(p)) return true; if(r.host&&r.peers.has(r.host)) return r.host===id; return true; }
// Parte 818: a presença vem do cliente, mas a hora de entrada (s), o anfitrião (h) e desde quando ele hospeda (ha) quem decide é o servidor.
// Só um hospeda por vez: quem pede enquanto outro hospeda recebe 'hs' com h:0 e segue o anfitrião. A troca por desempenho continua: o anfitrião larga (h:0) e o próximo pede.
const PRES_MAX818=4096, HOST_IDLE896=+process.env.HOST_IDLE||10000;
function pres818(r,id,pe,p){ p=(p&&typeof p==='object'&&!Array.isArray(p))?Object.assign({},p):{}; try{ if(JSON.stringify(p).length>PRES_MAX818){ const q={}; ['r','hc','q','h','c','x','y','f','w','sp','z'].forEach(k=>{ if(k in p&&typeof p[k]!=='object') q[k]=p[k]; }); p=q; } }catch(e){ p={}; }
  p.s=pe.joinAt; const want=+p.h===1; let cur=r.host&&r.peers.get(r.host);
  // Parte 896: anfitrião calado há HOST_IDLE896 (aba congelada, celular que trocou de app) perde a vez para quem pede
  if(want&&cur&&r.host!==id&&Date.now()-(cur.lastAct896||cur.joinAt||0)>HOST_IDLE896){ const old=r.host; r.host=null; cur.hostAt=0; if(cur.presence&&typeof cur.presence==='object'){ cur.presence=Object.assign({},cur.presence,{h:0,ha:0}); bcast(r,{t:'pres',peer:old,p:cur.presence},old); } cur.hsSent=0; sendTo(cur.ws,{t:'hs',h:0,ha:0,host:id}); cur=null; }
  if(want&&(!cur||r.host===id)){ if(r.host!==id){ r.host=id; pe.hostAt=Date.now(); } p.h=1; p.ha=pe.hostAt; }
  else { p.h=0; p.ha=0; if(r.host===id) r.host=null; }
  if(want!==(p.h===1)||pe.hsSent!==p.h){ pe.hsSent=p.h; sendTo(pe.ws,{t:'hs',h:p.h,ha:p.ha|0,host:r.host||null}); }
  return p; }
// Parte 818: id de visitante nunca tem a forma de uma conta, e só quem tem a chave (gk) da sessão anterior pode voltar com o mesmo id
// Parte 819: lista fechada de documentos. Gravar: só o mundo (world/*, até 8 nomes) e o ponto de volta (ckpt/state, ckpt/tiles), e só quem hospeda.
// Ler: o mundo e o ponto de volta; o correio (mail/caravanas) só quem hospeda. O registro de moderação e o resto ficam só no servidor.
const DS_OK819=/^(world\/[\w-]{1,24}|ckpt\/(state|tiles))$/, DG_OK819=/^(world\/[\w-]{1,24}|ckpt\/(state|tiles)|mail\/caravanas)$/, E_MAX819=64*1024;
function dsOk819(r,id,p){ if(!DS_OK819.test(p)) return false; if(/^world\//.test(p)&&!r.docs.has(p)&&[...r.docs.keys()].filter(k=>/^world\//.test(k)).length>=8) return false; return true; }
function dgOk819(r,id,p){ if(!DG_OK819.test(p)) return false; if(p==='mail/caravanas') return !(r.host&&r.peers.has(r.host))||r.host===id; return true; }
const ACC_ID818=/^a[0-9a-f]{12}$/, newGid818=()=>'u'+crypto.randomBytes(7).toString('hex');
function writeDoc(r,p,data){ if(r.deleted) return; if(p==='world/state'){ guardLoss(r,data); noteMeta(r,data); ownSeed(r,data); } else if(p==='world/tiles') r.tilesPrev=r.docs.get(p); r.docs.set(p,data); r.dirty.add(p); r.rdirty.add(p); if(!r.timer) r.timer=setTimeout(()=>flush(r),1500); if(REMOTE&&!r.rtimer) r.rtimer=setTimeout(()=>flushRemote(r),REMOTE_MS); }
function flush(r){ r.timer=null; for(const p of r.dirty){ const f=roomFile(r,p), tmp=f+'.tmp'; try{ fs.writeFileSync(tmp,JSON.stringify(r.docs.get(p))); fs.renameSync(tmp,f); r.lastLocal=Date.now(); }catch(e){ r.localFails=(r.localFails||0)+1; console.error('falha ao salvar',p,e.message); } } r.dirty.clear(); }
async function flushRemote(r){ r.rtimer=null; if(!REMOTE) return; const ps=[...r.rdirty]; r.rdirty.clear();
  for(const p of ps){ try{ await rcmd(['SET',rkey(r,p),JSON.stringify(r.docs.get(p))]); r.lastRemote=Date.now(); r.remoteFails=0; }catch(e){ r.remoteFails=(r.remoteFails||0)+1; console.error('salvar remoto falhou',p,e.message); r.rdirty.add(p); } }
  if(r.rdirty.size&&!r.rtimer) r.rtimer=setTimeout(()=>flushRemote(r),Math.min(REMOTE_MS,15000));
  backupRoom(r).catch(e=>console.error('backup falhou',e.message)); }
async function flushAll(){ saveMeta().catch(()=>{}); rooms.forEach(flush); if(REMOTE){ for(const r of rooms.values()){ if(r.rtimer){ clearTimeout(r.rtimer); r.rtimer=null; } await flushRemote(r); } } }
// ---- backup diário do mundo (Redis): guarda os últimos dias, só quando há um estado válido ----
const BAK_DAYS=+process.env.BAK_DAYS||7;
const bakKey=(r,d,p)=>'vila:'+r.name+':bak:'+d+':'+p.replace(/[^\w-]/g,'_');
const bakIdxKey=r=>'vila:'+r.name+':bak_idx';
const dayStamp=()=>new Date().toISOString().slice(0,10).replace(/-/g,'');
async function bakIndex(r){ if(r.bakIdx) return r.bakIdx; let a=[]; try{ const t=await rcmd(['GET',bakIdxKey(r)]); if(t) a=JSON.parse(t); }catch(e){ if(!REMOTE) return []; throw e; } return (r.bakIdx=Array.isArray(a)?a:[]); }
// Parte 806: a cópia vai comprimida, é lida de volta e conferida antes de entrar na lista, e além dos últimos dias fica uma por semana
const BAK_WEEKS=4, BAK_EXTRA=4;
const bakPack=v=>'gz1:'+zlib.gzipSync(Buffer.from(JSON.stringify(v))).toString('base64');
const bakUnpack=t=>typeof t==='string'&&t.startsWith('gz1:')?JSON.parse(zlib.gunzipSync(Buffer.from(t.slice(4),'base64')).toString()):JSON.parse(t);
const bakSum=t=>crypto.createHash('sha1').update(t).digest('hex').slice(0,16);
const bakOkState=st=>!!(st&&typeof st==='object'&&Array.isArray(st.ents)&&st.ents.length);
// o mapa e o estado são gravados em dois recados: só vale o par da mesma gravação
const bakPair=(st,ti)=>!(st&&ti&&st.rev&&ti.rev&&st.rev!==ti.rev);
// pura: quais cópias ficam (últimos dias, uma por semana antes disso e as últimas feitas à parte)
function bakKeep(idx){ const dia=idx.filter(e=>/^\d{8}$/.test(e.d)), ex=idx.filter(e=>!/^\d{8}$/.test(e.d)), keep=new Set([...dia.slice(-BAK_DAYS),...ex.slice(-BAK_EXTRA)]), wk=new Map(); dia.slice(0,-BAK_DAYS||undefined).forEach(e=>{ const w=Math.floor((e.at||0)/6048e5); if(!wk.has(w)) wk.set(w,e); }); [...wk.values()].slice(-BAK_WEEKS).forEach(e=>keep.add(e)); return idx.filter(e=>keep.has(e)); }
async function bakSave(r,d,from){ const M=from||r.docs, ps=[...M.keys()].filter(p=>p.startsWith('world/')&&M.get(p)!=null); if(!ps.length) return; const st=M.get('world/state'), sums={};
  for(const p of ps){ const t=bakPack(M.get(p)), k=bakKey(r,d,p), h=bakSum(t); let ok=false; for(let i=0;i<2&&!ok;i++){ await rcmd(['SET',k,t]); const v=await rcmd(['GET',k]); try{ ok=typeof v==='string'&&bakSum(v)===h&&bakUnpack(v)!=null; }catch(e){} } if(!ok) throw new Error('cópia de '+r.name+' não conferiu ('+p+')'); sums[p]=h; }
  const old=await bakIndex(r), all=[...old.filter(e=>e.d!==d),{d,ps,at:Date.now(),h:sums,dia:st&&st.day|0,pop:st&&Array.isArray(st.ents)?st.ents.length:0,pr:st&&st.blds?Object.keys(st.blds).length:0}], idx=bakKeep(all);
  r.bakIdx=idx; await rcmd(['SET',bakIdxKey(r),JSON.stringify(idx)]);
  for(const e of all) if(!idx.includes(e)) for(const p of e.ps){ try{ await rcmd(['DEL',bakKey(r,e.d,p)]); }catch(x){} } }
// confere uma cópia guardada sem mexer na vila: lê tudo, compara a soma e vê se abre
async function bakCheck(r,d){ const e=(await bakIndex(r)).find(x=>x.d===d); if(!e) return {ok:false,err:'Backup não encontrado.'}; const docs={}; for(const p of e.ps){ const t=await rcmd(['GET',bakKey(r,d,p)]); if(t==null) return {ok:false,err:'Backup incompleto: '+p}; if(e.h&&e.h[p]&&bakSum(t)!==e.h[p]) return {ok:false,err:'Backup alterado: '+p}; try{ docs[p]=bakUnpack(t); }catch(x){ return {ok:false,err:'Backup ilegível: '+p}; } }
  if(e.ps.includes('world/state')&&!bakOkState(docs['world/state'])) return {ok:false,err:'Backup sem moradores.'}; if(!bakPair(docs['world/state'],docs['world/tiles'])) return {ok:false,err:'Mapa e moradores de gravações diferentes.'}; return {ok:true,e,docs}; }
// pura: a gravação nova parece perda (metade da gente sumiu ou o dia voltou)?
function looksLoss(a,b){ if(!bakOkState(a)||a.ents.length<8||!b||typeof b!=='object') return false; const n=Array.isArray(b.ents)?b.ents.length:0; return n<a.ents.length/2||(b.day|0)<(a.day|0)-2; }
// antes de uma gravação dessas valer, a vila de antes vai para uma cópia à parte (no máximo uma por hora)
function guardLoss(r,data){ if(!REMOTE) return; const a=r.docs.get('world/state'); if(!looksLoss(a,data)||Date.now()-(r.lossAt||0)<3600000) return; r.lossAt=Date.now(); let ti=r.docs.get('world/tiles'); if(ti&&!bakPair(a,ti)) ti=r.tilesPrev&&bakPair(a,r.tilesPrev)?r.tilesPrev:null; const M=new Map([['world/state',a]]); if(ti) M.set('world/tiles',ti); for(const [p,v] of r.docs) if(p.startsWith('world/')&&!M.has(p)&&p!=='world/tiles') M.set(p,v);
  console.log('cópia antes de queda',r.name,a.ents.length,'->',data&&Array.isArray(data.ents)?data.ents.length:0); bakSave(r,'queda-'+Date.now(),M).catch(e=>console.error('backup falhou',e.message)); }
async function backupRoom(r){ if(!REMOTE||r.bakBusy||Date.now()<(r.bakNext||0)) return; const st=r.docs.get('world/state');
  if(!bakOkState(st)||!bakPair(st,r.docs.get('world/tiles'))) return;
  r.bakBusy=true; try{ const d=dayStamp(), idx=await bakIndex(r); if(idx.some(e=>e.d===d)) return; await bakSave(r,d); r.lastBackup=Date.now(); r.bakFails=0; console.log('backup do mundo',r.name,d); } catch(e){ r.bakFails=(r.bakFails||0)+1; r.bakNext=Date.now()+600000; throw e; } finally{ r.bakBusy=false; } }
const adminOk=req=>{ const k=String(req.headers['x-admin-key']||''); if(!ADMIN_KEY||k.length!==ADMIN_KEY.length) return false; return crypto.timingSafeEqual(Buffer.from(k),Buffer.from(ADMIN_KEY)); };
async function restoreRoom(r,d){ if(r.peers.size) return {code:409,err:'A sala tem jogadores. Peça que saiam antes de restaurar.'};
  const q=await bakCheck(r,d); if(!q.ok) return {code:/encontrado/.test(q.err)?404:500,err:q.err}; const e=q.e, docs=q.docs;
  for(const p of e.ps) await readDoc(r,p);
  await bakSave(r,'antes-'+Date.now()); // cópia do estado atual, para desfazer a restauração
  for(const p of e.ps){ await rcmd(['SET',rkey(r,p),JSON.stringify(docs[p])]); r.docs.set(p,docs[p]); try{ const f=roomFile(r,p), tmp=f+'.tmp'; fs.writeFileSync(tmp,JSON.stringify(docs[p])); fs.renameSync(tmp,f); }catch(x){} }
  r.dirty.clear(); r.rdirty.clear(); if(docs['world/state']) noteMeta(r,docs['world/state']);
  return {code:200,ok:true,dia:d,docs:e.ps}; }
// ---- chave/valor (contas, segredo, índice de salas): Upstash se houver, senão disco ----
const kvFile=k=>path.join(DATA,'kv__'+crypto.createHash('sha1').update(k).digest('hex').slice(0,20)+'.json');
async function kvGet(k){ if(REMOTE){ try{ const v=await rcmd(['GET',k]); if(v!=null) return v; }catch(e){ console.error('kv leitura falhou',e.message); } } try{ return fs.readFileSync(kvFile(k),'utf8'); }catch(e){ return null; } }
async function kvSet(k,v){ try{ fs.writeFileSync(kvFile(k),v); }catch(e){} if(REMOTE){ try{ await rcmd(['SET',k,v]); }catch(e){ console.error('kv gravação falhou',e.message); } } }
// Parte 842: para as contas, se o armazenamento remoto falhar e não houver cópia no disco, é erro (servidor acordando), não "conta não existe" — assim ninguém é deslogado nem tem a conta trocada por uma falha passageira
async function kvGetAcc842(k){ if(REMOTE){ let bad=null; for(let i=0;i<2;i++){ try{ const v=await rcmd(['GET',k]); if(v!=null) return v; bad=null; break; }catch(e){ bad=e; } } if(bad){ try{ return fs.readFileSync(kvFile(k),'utf8'); }catch(e){} throw new Error('contas indisponíveis agora'); } } try{ return fs.readFileSync(kvFile(k),'utf8'); }catch(e){ return null; } }
let ACC=null, SECRET=''; const ajRate542=new Map();
const accReady=(async()=>{ SECRET=process.env.SESSION_SECRET||await kvGet('vila:secret'); if(!SECRET){ SECRET=crypto.randomBytes(32).toString('hex'); await kvSet('vila:secret',SECRET); }
  ACC=createAccounts({kvGet:kvGetAcc842,kvSet,secret:SECRET}); try{ const t=await kvGet('vila:rooms'); if(t) Object.assign(META,JSON.parse(t)); }catch(e){}
  // Parte 897: vila com mundo no disco que ficou fora do índice (queda antes de gravar o índice) volta para o lobby
  try{ let add=0; for(const f of fs.readdirSync(DATA)){ const m=/^([\w-]{1,32})__world_state\.json$/.exec(f); if(!m||m[1] in META||m[1]===PRACA) continue; try{ const d=JSON.parse(fs.readFileSync(path.join(DATA,f),'utf8')); if(!d||typeof d!=='object') continue; META[m[1]]={own:null,vn:String(d.name||'').slice(0,40),dia:d.day|0,era:d.era|0,pop:Array.isArray(d.ents)?d.ents.length:0,joy:d.joy|0,nw:newsOf(d),go:0,at:Date.now()}; add++; }catch(e){} } if(add){ metaDirty=true; saveMeta().catch(()=>{}); console.log('índice de salas: '+add+' vila(s) recuperada(s) do disco'); } }catch(e){} })();
const META={}; let metaDirty=false, metaT=null;
// notícias de outras vilas (Parte 101): os marcos mais recentes de cada sala, só texto limpo
const cleanNews=t=>typeof t!=='string'||t==='true'?'':String(t==null?'':t).replace(/<[^>]*>/g,'').replace(/(https?:\/\/|www\.)\S+/gi,'[link]').replace(/\s+/g,' ').trim().slice(0,140);
function newsOf(d){ const M=Array.isArray(d.marcos)?d.marcos:[]; return M.slice(-4).map(m=>({d:Math.max(0,(m&&m.d)|0),t:cleanNews(m&&m.txt)})).filter(x=>x.t); }
function noticias(exceto){ return Object.entries(META).filter(([n,m])=>n!==exceto&&m&&Array.isArray(m.nw)&&m.nw.length).map(([n,m])=>({sala:n,vila:m.vn||n,dia:m.dia||0,era:m.era||0,pop:m.pop||0,itens:m.nw.slice(-4),em:m.at||0})).sort((a,b)=>b.em-a.em).slice(0,12); }
function noteMeta(r,d){ if(!d||typeof d!=='object') return; const had897=!!META[r.name], own=(META[r.name]&&META[r.name].own)||r.owner||null, ownCh897=had897&&JSON.stringify(META[r.name].own||null)!==JSON.stringify(own); META[r.name]={own,vn:String(d.name||'').slice(0,40),dia:d.day|0,era:d.era|0,pop:Array.isArray(d.ents)?d.ents.length:0,joy:d.joy|0,nw:newsOf(d),go:Math.max(0,Math.min(999,d.goH131n|0)),at:Date.now()}; metaDirty=true;
  if(!had897||ownCh897){ if(metaT){ clearTimeout(metaT); metaT=null; } saveMeta().catch(()=>{}); return; } // Parte 897: vila nova ou dono novo vai para o índice na hora (antes esperava 45 s e um kill -9 deixava a vila sem dono)
  if(!metaT) metaT=setTimeout(saveMeta,45000); }
async function saveMeta(){ metaT=null; if(!metaDirty) return; metaDirty=false; try{ await kvSet('vila:rooms',JSON.stringify(META)); }catch(e){ metaDirty=true; } }
// Parte 897: só contam as vilas que têm mundo gravado (índice) e as salas com alguém dentro agora; sala vazia sem mundo não ocupa vaga
const roomCount=()=>{ const S=new Set(Object.keys(META)); for(const [n,r] of rooms) if(r.peers.size) S.add(n); return S.size; };
const accId=nick=>'a'+crypto.createHash('sha1').update(nick.toLowerCase()).digest('hex').slice(0,12);
function charOf(r,c){ const st=r.docs.get('world/state'); const e=st&&Array.isArray(st.ents)?st.ents.find(x=>x.id===c):null; return e?{nome:e.name,prof:e.prof}:null; }
const PRACA='praca';
function isOwner(n,acc,kh){ if(n===PRACA) return false; const o=(META[n]&&META[n].own)||(rooms.get(n)&&rooms.get(n).owner); if(!o) return false; return !!((acc&&o.acc===acc)||(kh&&o.kh===kh)); }
// ---- cargos: dono e ajudantes (Parte 146) ----
const ownObj=n=>n===PRACA?null:(META[n]&&META[n].own)||(rooms.get(n)&&rooms.get(n).owner)||null;
function cargoOf(n,pe){ if(pe.dono) return 'dono'; const o=ownObj(n); if(pe.nick&&o&&Array.isArray(o.aj)&&o.aj.some(h=>h.a===accId(pe.nick))) return 'aj'; return ''; }
const podeDecidir=(n,pe)=>!!(pe.admin||cargoOf(n,pe));
function cgState(r,pe){ const o=ownObj(r.name)||{}, aj=(o.aj||[]).map(h=>h.n), cand=[]; r.peers.forEach(p=>{ if(p.nick&&!p.dono&&!(o.aj||[]).some(h=>h.a===accId(p.nick))&&!cand.includes(p.nick)) cand.push(p.nick); });
  return {k:'st',eu:cargoOf(r.name,pe),dono:o.nick||null,aj,cand}; }
function cgSend(ws,data){ sendTo(ws,{t:'m',topic:'cg',peer:'srv',data}); }
function cgBroadcast(r){ r.peers.forEach(pe=>cgSend(pe.ws,cgState(r,pe))); }
function cgCmd(r,id,pe,d){ if(!d||typeof d!=='object') return; const o=ownObj(r.name);
  if(d.k==='list'){ cgSend(pe.ws,cgState(r,pe)); return; }
  const nk=String(d.nick||'').slice(0,24);
  if(d.k==='add'){ if(!pe.dono||!o){ cgSend(pe.ws,{k:'erro',t:'Só o dono da vila escolhe ajudantes.'}); return; } o.aj=Array.isArray(o.aj)?o.aj:[];
    if(o.aj.length>=5){ cgSend(pe.ws,{k:'erro',t:'A vila já tem 5 ajudantes.'}); return; } let alvo=null; r.peers.forEach(p=>{ if(p.nick&&p.nick.toLowerCase()===nk.toLowerCase()) alvo=p; });
    if(!alvo||alvo.dono){ cgSend(pe.ws,{k:'erro',t:'Essa pessoa precisa estar na vila agora e ter conta.'}); return; } if(o.aj.some(h=>h.a===accId(alvo.nick))) return;
    o.aj.push({a:accId(alvo.nick),n:alvo.nick}); metaDirty=true; saveMeta().catch(()=>{}); slogAdd(r,{k:'aj+',by:id,byNick:pe.nick||'dono',pn:alvo.nick}); cgSend(alvo.ws,{k:'virou',t:'Você agora é ajudante desta vila.'}); cgBroadcast(r); return; }
  if(d.k==='rem'){ if(!o||!Array.isArray(o.aj)) return; const self=pe.nick&&pe.nick.toLowerCase()===nk.toLowerCase(); if(!pe.dono&&!self){ cgSend(pe.ws,{k:'erro',t:'Só o dono tira ajudantes.'}); return; }
    const n0=o.aj.length; o.aj=o.aj.filter(h=>h.n.toLowerCase()!==nk.toLowerCase()); if(o.aj.length!==n0){ metaDirty=true; saveMeta().catch(()=>{}); slogAdd(r,{k:'aj-',by:id,byNick:pe.nick||'dono',pn:nk}); } cgBroadcast(r); return; } }
const khOf=k=>{ k=String(k||'').slice(0,80); return k.length>=16?crypto.createHash('sha256').update('own:'+k).digest('hex').slice(0,32):null; };
function listaSalas(acc,kh){ const names=new Set([PRACA,...Object.keys(META),...rooms.keys()]); const out=[];
  names.forEach(n=>{ const r=rooms.get(n), m=META[n]||{}; const on=[]; if(r) r.peers.forEach(pe=>{ if(pe.nick){ const ch=charOf(r,pe.presence&&pe.presence.c); on.push({nick:pe.nick,pers:ch?ch.nome:null,prof:ch?ch.prof:null}); } });
    out.push({meu:isOwner(n,acc,kh)||undefined,praca:n===PRACA?1:undefined,am:partnersOf(n),sala:n,vila:n===PRACA?'Praça do Mundo':(m.vn||null),dia:m.dia||0,era:m.era||0,pop:m.pop||0,joy:m.joy||0,online:r?r.peers.size:0,jogadores:on,em:m.at||0,go:m.go||0,oc:OC.list.filter(o=>o.done&&(o.a===n||o.b===n)).length,ocv:OC.list.filter(o=>!o.done&&(o.a===n||o.b===n)).length,dono:n===PRACA?null:((m.own&&m.own.nick)||null),nw:(m.nw||[]).slice(-3),fest:festOn(n)?1:undefined}); });
  out.sort((a,b)=>(b.fest|0)-(a.fest|0)||b.online-a.online||b.em-a.em); return out; }
// ---- vilas amigas por convite e caravanas entre salas (Parte 102) ----
const LINKS={pares:[],conv:[]}; let linksT=null; const CAR_MIN_MS=+process.env.CAR_MIN_MS||300000, CAR_LAST=new Map();
const linksReady=(async()=>{ await accReady; try{ const t=await kvGet('vila:links'); if(t){ const o=JSON.parse(t); if(Array.isArray(o.pares)) LINKS.pares=o.pares.filter(p=>Array.isArray(p)&&p.length===2); if(Array.isArray(o.conv)) LINKS.conv=o.conv.filter(c=>c&&c.de&&c.para); } }catch(e){} })();
function saveLinks(){ if(linksT) return; linksT=setTimeout(()=>{ linksT=null; kvSet('vila:links',JSON.stringify(LINKS)).catch(()=>{}); },1500); }
const linked=(a,b)=>LINKS.pares.some(p=>(p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a));
const partnersOf=a=>LINKS.pares.filter(p=>p[0]===a||p[1]===a).map(p=>p[0]===a?p[1]:p[0]);
const vnOf=n=>(META[n]&&META[n].vn)||n;
function lkSend(ws,data){ sendTo(ws,{t:'m',topic:'lk',peer:'srv',data}); }
function lkBroadcast(name,data){ const r=rooms.get(name); if(r) r.peers.forEach(pe=>lkSend(pe.ws,data)); }
function lkState(n){ return {k:'list',sala:n,pares:partnersOf(n).map(s=>({sala:s,vila:vnOf(s)})),conv:LINKS.conv.filter(c=>c.para===n).map(c=>({sala:c.de,vila:vnOf(c.de)})),env:LINKS.conv.filter(c=>c.de===n).map(c=>({sala:c.para,vila:vnOf(c.para)}))}; }
// ---- encomendas entre vilas e obras conjuntas (Parte 148) ----
const ENC={list:[],seq:1}, OC={list:[],seq:1}; let encT=null, ocT=null;
const encReady=(async()=>{ await accReady; try{ const t=await kvGet('vila:enc'); if(t){ const o=JSON.parse(t); if(Array.isArray(o.list)){ ENC.list=o.list; ENC.seq=o.seq|0||1; } } }catch(e){} try{ const t=await kvGet('vila:oc'); if(t){ const o=JSON.parse(t); if(Array.isArray(o.list)){ OC.list=o.list; OC.seq=o.seq|0||1; } } }catch(e){} })();
function saveEnc(){ if(encT) return; encT=setTimeout(()=>{ encT=null; kvSet('vila:enc',JSON.stringify(ENC)).catch(()=>{}); },1500); }
function saveOc(){ if(ocT) return; ocT=setTimeout(()=>{ ocT=null; kvSet('vila:oc',JSON.stringify(OC)).catch(()=>{}); },1500); }
const ITEM_RE=/^[a-z_]{2,24}$/, ENC_DAYS=3;
async function mailTo(sala,item){ const tr=getRoom(sala); if(!tr) return; await readDoc(tr,'mail/caravanas'); const L=tr.docs.get('mail/caravanas'), arr=Array.isArray(L)?L.slice(-29):[]; arr.push(Object.assign({at:Date.now()},item)); writeDoc(tr,'mail/caravanas',arr); lkBroadcast(sala,{k:'avisa'}); }
function encExpire(){ const now=Date.now(); let ch=false; ENC.list=ENC.list.filter(o=>{ if(now-o.at<ENC_DAYS*86400000) return true; if(o.de in META) mailTo(o.de,{de:o.de,vila:'Encomenda vencida',bens:{[o.offer.k]:o.offer.n},enc:1,msg:`Ninguém entregou a encomenda de ${o.want.n} ${o.want.k}. A oferta voltou para o armazém.`}).catch(()=>{}); ch=true; return false; }); if(ch) saveEnc(); }
function encState(me){ encExpire(); return {k:'encs',lista:ENC.list.slice(-60).map(o=>({id:o.id,de:o.de,vila:vnOf(o.de),want:o.want,offer:o.offer,at:o.at,meu:o.de===me?1:0,amiga:linked(o.de,me)?1:0}))}; }
function ocPair(a,b){ return OC.list.filter(o=>(o.a===a&&o.b===b)||(o.a===b&&o.b===a)); }
function ocNeed(n){ const m=1+.5*n, base={madeira:240,pedra:240,tabuas:90,tijolo:70,barras:25}, q={}; for(const k in base) q[k]=Math.round(base[k]*m/5)*5; return q; }
function ocState(me){ return {k:'ocs',sala:me,lista:OC.list.filter(o=>o.a===me||o.b===me).slice(-20).map(o=>({id:o.id,a:o.a,b:o.b,va:vnOf(o.a),vb:vnOf(o.b),n:o.n,need:o.need,got:o.got,done:o.done?1:0,ga:o.g&&o.g[o.a]||{},gb:o.g&&o.g[o.b]||{}}))}; }
function ocBroadcast(o){ lkBroadcast(o.a,ocState(o.a)); lkBroadcast(o.b,ocState(o.b)); }
// ---- Parte 834: o que sai do armazém só vale o que quem hospeda tirou de verdade; o que vem da mochila tem teto por conta e por dia ----
// O servidor pede a quem hospeda para tirar do armazém (enctira com tk); quem hospeda responde quanto tirou (tirou) e só isso conta.
const PEND834=new Map(); let tk834=0; const TIRA_MS834=+process.env.TIRA_MS||20000, BAG_DAY834=+process.env.BAG_DAY||600, BAG834=new Map();
function tira834(r,item,n,txt,then){ const host=r.host&&r.peers.get(r.host); if(!host||!(n>0)) return false; const tk='t'+(++tk834)+'_'+Date.now().toString(36);
  const to=setTimeout(()=>{ const P=PEND834.get(tk); if(P){ PEND834.delete(tk); Promise.resolve(P.then(0)).catch(e=>console.error('armazém',e.message)); } },TIRA_MS834);
  PEND834.set(tk,{room:r.name,host:r.host,item,n,then,to}); lkSend(host.ws,{k:'enctira',item,n,txt,tk}); return true; }
function tirou834(r,id,d){ const P=PEND834.get(String(d.tk||'')); if(!P||P.room!==r.name||P.host!==id) return; PEND834.delete(String(d.tk)); clearTimeout(P.to); const n=Math.max(0,Math.min(P.n,Math.floor(+d.n||0))); Promise.resolve(P.then(n)).catch(e=>console.error('armazém',e.message)); }
const SEM_HOST834='Ninguém está hospedando a vila agora. Tente de novo em instantes.';
// da mochila: até BAG_DAY834 por pessoa e por dia (Liga, pedidos e obras conjuntas juntos); conta pela conta, ou pelo endereço para quem entra sem conta
function bag834(pe,asked){ const k=pe.nick?accId(pe.nick):'ip:'+(pe.ip||'?'), d=dayStamp(), b=BAG834.get(k); const used=b&&b.d===d?b.n:0, n=Math.max(0,Math.min(asked,BAG_DAY834-used)); if(BAG834.size>5000) BAG834.clear(); BAG834.set(k,{d,n:used+n}); return {n,t:n<asked?`Da mochila dá para mandar até ${BAG_DAY834} por dia.`:''}; }
async function encCmd(r,id,pe,d){ await encReady; const me=r.name, now=Date.now(), pode=podeDecidir(me,pe), sl=x=>String(x||'').toLowerCase().replace(/[^\w-]/g,'').slice(0,32), num=(x,a,b)=>Math.max(a,Math.min(b,Math.floor(+x||0)));
  const err=t=>lkSend(pe.ws,{k:'erro',t});
  if(d.k==='encs'){ lkSend(pe.ws,encState(me)); return; }
  if(d.k==='ocs'){ lkSend(pe.ws,ocState(me)); return; }
  if(d.k==='ocall'){ lkSend(pe.ws,{k:'ocall',lista:OC.list.filter(o=>!o.done).slice(-30).map(o=>({id:o.id,n:o.n,va:vnOf(o.a),vb:vnOf(o.b),need:o.need,got:o.got}))}); return; }
  if(d.k==='encnova'){ if(!pode) return err('Só o dono ou um ajudante publica encomendas.'); const w=d.want||{}, f=d.offer||{};
    if(!ITEM_RE.test(w.k||'')||!ITEM_RE.test(f.k||'')||w.k===f.k) return err('Escolha itens diferentes para pedir e oferecer.');
    if(ENC.list.filter(o=>o.de===me).length+(r.encP834|0)>=3) return err('Cada vila pode ter até 3 encomendas abertas.');
    const o={id:'e'+(ENC.seq++),de:me,want:{k:w.k,n:num(w.n,5,200)},offer:{k:f.k,n:num(f.n,1,200)},at:now};
    // Parte 834: a oferta só é publicada com o que saiu de verdade do armazém
    const go=tira834(r,o.offer.k,o.offer.n,`📦 A vila publicou uma encomenda: pede ${o.want.n} e oferece ${o.offer.n} do armazém.`,async n=>{ r.encP834=Math.max(0,(r.encP834|0)-1); if(n<1){ err('O armazém não tem esse material para oferecer.'); return; } o.offer.n=n; o.at=Date.now(); ENC.list.push(o); while(ENC.list.length>300) ENC.list.shift(); saveEnc(); lkBroadcast(me,encState(me)); });
    if(!go) return err(SEM_HOST834); r.encP834=(r.encP834|0)+1; return; }
  if(d.k==='encx'){ const i=ENC.list.findIndex(o=>o.id===d.id&&o.de===me); if(i<0) return; if(!pode) return err('Só o dono ou um ajudante cancela encomendas.'); const o=ENC.list.splice(i,1)[0]; saveEnc();
    await mailTo(me,{de:me,vila:'Encomenda cancelada',bens:{[o.offer.k]:o.offer.n},enc:1,msg:'A encomenda foi cancelada e a oferta voltou para o armazém.'}); lkBroadcast(me,encState(me)); return; }
  if(d.k==='encdar'){ if(!pode) return err('Só o dono ou um ajudante entrega encomendas do armazém.'); const i=ENC.list.findIndex(o=>o.id===d.id); if(i<0) return err('Essa encomenda já foi entregue ou venceu.'); const o=ENC.list[i]; if(o.de===me) return; if(o.busy834) return err('Essa encomenda já está sendo entregue.');
    // Parte 834: só entrega se o armazém tiver tudo; o que saiu e não bastou volta pelo correio
    o.busy834=1; const go=tira834(r,o.want.k,o.want.n,`📦 A vila entregou uma encomenda para ${vnOf(o.de)}.`,async n=>{ o.busy834=0; const j=ENC.list.indexOf(o);
      if(n<o.want.n||j<0){ if(n>0) await mailTo(me,{de:me,vila:'Encomenda',bens:{[o.want.k]:n},enc:1,msg:j<0?'A encomenda já tinha sido entregue; o material voltou para o armazém.':`Faltou ${o.want.k} no armazém para entregar a encomenda; o que saiu voltou.`}); if(j>=0) err('O armazém não tem o bastante para essa encomenda.'); return; }
      ENC.list.splice(j,1); saveEnc();
      await mailTo(o.de,{de:me,vila:vnOf(me),bens:{[o.want.k]:o.want.n},enc:1,msg:`📦 ${vnOf(me)} entregou a encomenda: chegaram ${o.want.n} ${o.want.k}.`});
      await mailTo(me,{de:o.de,vila:vnOf(o.de),bens:{[o.offer.k]:o.offer.n},enc:1,msg:`📦 ${vnOf(o.de)} pagou a encomenda com ${o.offer.n} ${o.offer.k}.`});
      lkBroadcast(o.de,encState(o.de)); lkBroadcast(me,encState(me)); });
    if(!go){ o.busy834=0; return err(SEM_HOST834); } return; }
  if(d.k==='ocnova'){ if(!pode) return err('Só o dono ou um ajudante começa uma obra conjunta.'); const com=sl(d.com); await linksReady; if(!linked(me,com)) return err('A obra conjunta só pode ser feita com uma vila amiga.');
    const P=ocPair(me,com); if(P.some(o=>!o.done)) return err('Já existe uma obra conjunta com essa vila.'); const n=P.length+1;
    const o={id:'o'+(OC.seq++),a:me,b:com,n,need:ocNeed(n-1),got:{},g:{},at:now,done:0}; OC.list.push(o); while(OC.list.length>400) OC.list.shift(); saveOc();
    lkBroadcast(me,{k:'ocmsg',t:`🌉 ${vnOf(me)} e ${vnOf(com)} começaram juntas o Marco da Amizade ${n}.`}); lkBroadcast(com,{k:'ocmsg',t:`🌉 ${vnOf(me)} e ${vnOf(com)} começaram juntas o Marco da Amizade ${n}.`}); ocBroadcast(o); return; }
  if(d.k==='ocdoa'){ const o=OC.list.find(x=>x.id===d.id); const item=String(d.item||''); let asked=num(d.n,0,500); const arm=d.de==='arm';
    if(!o||o.done||(o.a!==me&&o.b!==me)||!(item in o.need)){ if(!arm&&asked) lkSend(pe.ws,{k:'ocvolta',item,n:asked}); return; }
    if(arm&&!pode) return err('Só o dono ou um ajudante doa do armazém.');
    const rest=Math.max(0,o.need[item]-(o.got[item]||0)); let n=Math.min(rest,asked);
    if(!arm){ const b=bag834(pe,n); if(asked>b.n) lkSend(pe.ws,{k:'ocvolta',item,n:asked-b.n}); if(b.t) err(b.t); n=b.n; if(!n) return; return ocCredit834(o,me,item,n); }
    if(!n) return; if(!tira834(r,item,n,`🌉 A vila doou ${n} do armazém para o Marco da Amizade.`,nn=>{ const left=Math.max(0,o.need[item]-(o.got[item]||0)), k=Math.min(nn,left); if(nn>k) mailTo(me,{de:me,vila:'Marco da Amizade',bens:{[item]:nn-k},enc:1,msg:'O Marco já tinha esse material; o que sobrou voltou para o armazém.'}).catch(()=>{}); if(k>0&&!o.done) return ocCredit834(o,me,item,k); })) return err(SEM_HOST834); return; } }
async function ocCredit834(o,me,item,n){ const now=Date.now();
    o.got[item]=(o.got[item]||0)+n; (o.g[me]||(o.g[me]={}))[item]=((o.g[me]||{})[item]||0)+n;
    if(Object.keys(o.need).every(k=>(o.got[k]||0)>=o.need[k])){ o.done=1; o.fim=now; const t=`🌉 O Marco da Amizade ${o.n} de ${vnOf(o.a)} e ${vnOf(o.b)} ficou pronto!`;
      await mailTo(o.a,{de:o.b,vila:vnOf(o.b),bens:{},oc:{n:o.n,com:vnOf(o.b)},msg:t}); await mailTo(o.b,{de:o.a,vila:vnOf(o.a),bens:{},oc:{n:o.n,com:vnOf(o.a)},msg:t}); lkBroadcast(o.a,{k:'ocmsg',t}); lkBroadcast(o.b,{k:'ocmsg',t}); }
    saveOc(); ocBroadcast(o); }
// ---- Parte 741: Liga das Vilas — um projeto por semana para todas as vilas; quem ajuda recebe os presentes de cada etapa ----
const LG={p:null,h:[],bn:null}; let lgT=null; const LG_STEP=[25,50,75,100], LG_DAY=600, LG_MIN=30;
const LG_PROJ=[['ponte',{madeira:900,pedra:900,tabuas:300}],['biblioteca',{tabuas:400,ervas:200,tecido:60}],['farol',{pedra:900,vidro:120,barras:150}],['celeiro',{trigo:600,peixe:400,frutas:600}],['relogio',{tijolo:500,barras:200,aco:60}]];
const lgReady=(async()=>{ await accReady; try{ const t=await kvGet('vila:liga'); if(t){ const o=JSON.parse(t); if(o&&o.p&&LG_PROJ.some(x=>x[0]===o.p.k)){ LG.p=o.p; LG.h=Array.isArray(o.h)?o.h.slice(-12):[]; LG.bn=o.bn||null; LG.pd=o.pd&&Array.isArray(o.pd.L)?o.pd:null; LG.mt=o.mt&&typeof o.mt==='object'?o.mt:{}; LG.md=o.md&&Array.isArray(o.md.L)?o.md:null; } } }catch(e){} })();
const lgFlush=()=>{ if(lgT){ clearTimeout(lgT); lgT=null; } return kvSet('vila:liga',JSON.stringify(LG)).catch(()=>{}); };
function lgSave(){ if(!lgT) lgT=setTimeout(()=>{ lgT=null; kvSet('vila:liga',JSON.stringify(LG)).catch(()=>{}); },3000); }
const lgWeek=t=>Math.floor(((t||Date.now())/86400000+3)/7);
// a meta acompanha quantas vilas jogaram nos últimos 7 dias
function lgRoll(){ const w=lgWeek(), now=Date.now(); if(LG.p&&(LG.p.w>=w||(!LG.p.done&&LG.p.w>=w-1))) return; if(LG.p) { try{ lmRoll(LG.p); }catch(e){} LG.h.push({k:LG.p.k,w:LG.p.w,ok:LG.p.done?1:0,n:Object.keys(LG.p.g).length}); while(LG.h.length>12) LG.h.shift(); }
  const act=Object.keys(META).filter(n=>n!==PRACA&&META[n]&&now-(META[n].at||0)<7*86400000).length, m=Math.max(1,Math.min(12,.6+act*.25)), P=LG_PROJ[w%LG_PROJ.length], need={}; for(const k in P[1]) need[k]=Math.round(P[1][k]*m/10)*10; LG.p={w,k:P[0],need,got:{},g:{},st:0,at:now}; lgSave(); }
const lgPct=()=>{ let a=0,b=0; for(const k in LG.p.need){ b+=1; a+=Math.min(1,(LG.p.got[k]||0)/LG.p.need[k]); } return Math.floor(100*a/b+1e-9); };
function lgState(me){ lgRoll(); const g=LG.p.g[me]||{}, L=Object.entries(LG.p.g).sort((a,b)=>b[1].t-a[1].t); return {k:'lgs',p:{k:LG.p.k,need:LG.p.need,got:LG.p.got,pct:lgPct(),done:LG.p.done?1:0,fim:((LG.p.w+(LG.p.done?1:2))*7-3)*86400000},eu:{t:g.t|0,hoje:g.dia===dayStamp()?g.hj|0:0,max:LG_DAY,min:LG_MIN},vilas:L.slice(0,12).map(x=>({vila:vnOf(x[0]),t:x[1].t,meu:x[0]===me?1:0})),total:L.length,bn:LG.bn&&LG.bn.ate>Date.now()&&Array.isArray(LG.bn.v)&&LG.bn.v.includes(me)?{k:LG.bn.k,ate:LG.bn.ate,n:LG.bn.v.length}:null,h:LG.h.slice(-6),ped:lpState(me),md:lmState(me)}; }
const LG_GIFT=[{moedas:60},{barras:10,tabuas:20},{vidro:6,tecido:6},{moedas:180,aco:5}];
async function lgCmd(r,id,pe,d){ await lgReady; const me=r.name; if(me===PRACA&&d.k!=='lgs') return; if(d.k==='lgs'){ lkSend(pe.ws,lgState(me)); return; } if(d.k==='lgped') return lpCmd(r,pe,d); if(d.k!=='lgdoa') return; lgRoll();
  const item=String(d.item||''), arm=d.de==='arm', asked=Math.max(0,Math.min(200,Math.floor(+d.n||0))), back=n=>{ if(!arm&&n>0) lkSend(pe.ws,{k:'lgvolta',item,n}); }; if(!asked) return;
  if(LG.p.done||!(item in LG.p.need)){ back(asked); lkSend(pe.ws,lgState(me)); return; } if(arm&&!podeDecidir(me,pe)){ lkSend(pe.ws,{k:'erro',t:'Só o dono ou um ajudante doa do armazém.'}); return; }
  const cap=()=>{ const g=LG.p.g[me]||{hj:0,dia:''}; const hj=g.dia===dayStamp()?g.hj|0:0; return Math.max(0,Math.min(LG.p.done?0:Math.max(0,LG.p.need[item]-(LG.p.got[item]||0)),LG_DAY-hj)); };
  let n=Math.min(asked,cap()); back(asked-n); const hj0=()=>{ const g=LG.p.g[me]; return g&&g.dia===dayStamp()?g.hj|0:0; };
  if(!n){ lkSend(pe.ws,{k:'lgmsg',t:hj0()>=LG_DAY?'A vila já mandou o máximo de hoje para a Liga. Amanhã tem mais.':'Desse material o projeto já tem o bastante.'}); return; }
  // Parte 834: da mochila só com conta e com teto por dia; do armazém só o que quem hospeda tirou de verdade
  if(!arm){ const b=bag834(pe,n); back(n-b.n); if(b.t) lkSend(pe.ws,{k:'lgmsg',t:b.t}); if(!b.n) return; return lgCredit834(me,item,b.n); }
  if(!tira834(r,item,n,`A vila mandou ${n} do armazém para a Liga das Vilas.`,nn=>{ const k=Math.min(nn,cap()); if(nn>k) mailTo(me,{de:'liga',vila:'Liga das Vilas',bens:{[item]:nn-k},enc:1,msg:'A Liga já tinha esse material; o que sobrou voltou para o armazém.'}).catch(()=>{}); if(k>0) lgCredit834(me,item,k); })) lkSend(pe.ws,{k:'erro',t:SEM_HOST834}); }
function lgCredit834(me,item,n){ lgRoll(); if(LG.p.done||!(item in LG.p.need)) return; const g=LG.p.g[me]||(LG.p.g[me]={t:0,hj:0,dia:''}); if(g.dia!==dayStamp()){ g.dia=dayStamp(); g.hj=0; }
  LG.p.got[item]=(LG.p.got[item]||0)+n; g.t+=n; g.hj+=n;
  const pc=lgPct(); while(LG.p.st<4&&pc>=LG_STEP[LG.p.st]){ const s=LG.p.st++, fim=s===3; if(fim){ LG.p.done=Date.now(); LG.bn={k:LG.p.k,ate:Date.now()+7*86400000,v:Object.keys(LG.p.g).filter(q=>LG.p.g[q].t>=LG_MIN)}; } for(const q in LG.p.g) if(LG.p.g[q].t>=LG_MIN) mailTo(q,{de:'liga',vila:'Liga das Vilas',bens:LG_GIFT[s],enc:1,msg:fim?'A Liga das Vilas terminou o projeto da semana! Chegou o presente final, e a bênção vale por sete dias.':`O projeto da Liga das Vilas chegou a ${LG_STEP[s]}%. Chegou um presente para quem ajudou.`}).catch(()=>{}); }
  lgSave(); rooms.forEach((q,n2)=>{ if(q.peers.size&&(LG.p.g[n2]||n2===me)) lkBroadcast(n2,lgState(n2)); }); }
// ---- Parte 757: pedidos das vilas — todo dia a Liga mostra até três pedidos de vilas que jogaram na semana; quem manda recebe moedas pelo correio, e a vila que pediu recebe o material quando o pedido fecha ----
const LP_ITEMS={madeira:1,pedra:1,tabuas:2,peixe:2,pao:2,trigo:1,frutas:1,ervas:1,tecido:4,barras:4,vidro:4,tijolo:2};
function lpRoll(){ const d=dayStamp(); if(LG.pd&&LG.pd.dia===d) return; const now=Date.now(), act=new Set(Object.keys(META).filter(n=>n!==PRACA&&META[n]&&now-(META[n].at||0)<7*86400000)); rooms.forEach((q,n)=>{ if(n!==PRACA&&q.peers.size) act.add(n); }); const K=Object.keys(LP_ITEMS); let seed=(+d)%2147483647||7; const rnd=()=>{ seed=(seed*48271)%2147483647; return seed/2147483647; }; const pool=[...act].sort(), L=[]; for(let i=0;i<3&&pool.length;i++){ const de=pool.splice(Math.floor(rnd()*pool.length),1)[0], item=K[Math.floor(rnd()*K.length)], n=Math.round((20+rnd()*40)/5)*5; L.push({id:i+1,de,item,n,got:0,done:0,by:{}}); } LG.pd={dia:d,L}; lgSave(); }
function lpState(me){ lpRoll(); return LG.pd.L.map(p=>({id:p.id,vila:vnOf(p.de),item:p.item,n:p.n,got:p.got,done:p.done,meu:p.de===me?1:0,eu:p.by[me]|0})); }
async function lpCmd(r,pe,d){ const me=r.name; if(me===PRACA) return; lpRoll(); const p=LG.pd.L.find(x=>x.id===(d.id|0)), arm=d.de==='arm', asked=Math.max(0,Math.min(200,Math.floor(+d.n||0))), item=String(d.item||''); const back=n=>{ if(!arm&&n>0&&/^[a-z_]{2,24}$/.test(item)) lkSend(pe.ws,{k:'lgvolta',item,n}); };
  if(!p||p.done||p.de===me||item!==p.item){ back(asked); lkSend(pe.ws,{k:'lgmsg',t:p&&p.de===me?'A sua vila não pode atender o próprio pedido.':'Esse pedido já foi atendido.'}); lkSend(pe.ws,lgState(me)); return; }
  if(arm&&!podeDecidir(me,pe)){ lkSend(pe.ws,{k:'erro',t:'Só o dono ou um ajudante manda do armazém.'}); return; }
  let n=Math.min(asked,p.n-p.got); back(asked-n); if(n<=0) return;
  // Parte 834: da mochila só com conta e com teto por dia; do armazém só o que quem hospeda tirou de verdade
  if(!arm){ const b=bag834(pe,n); back(n-b.n); if(b.t) lkSend(pe.ws,{k:'lgmsg',t:b.t}); if(!b.n) return; return lpCredit834(me,p,item,b.n); }
  if(!tira834(r,item,n,`A vila mandou ${n} do armazém para o pedido de ${vnOf(p.de)}.`,nn=>{ const k=p.done?0:Math.min(nn,p.n-p.got); if(nn>k) mailTo(me,{de:'liga',vila:'Liga das Vilas',bens:{[item]:nn-k},enc:1,msg:'O pedido já estava completo; o que sobrou voltou para o armazém.'}).catch(()=>{}); if(k>0) lpCredit834(me,p,item,k); })) lkSend(pe.ws,{k:'erro',t:SEM_HOST834}); }
function lpCredit834(me,p,item,n){ p.got+=n; p.by[me]=(p.by[me]|0)+n;
  const m=Math.max(1,Math.round(n*(LP_ITEMS[item]||1)*1.5)); mailTo(me,{de:'liga',vila:'Liga das Vilas',bens:{moedas:m},enc:1,msg:`${vnOf(p.de)} agradece: ${n} de ${item} pelo pedido da Liga renderam ${m} moedas.`}).catch(()=>{});
  if(p.got>=p.n){ p.done=1; const quem=Object.keys(p.by).map(vnOf); mailTo(p.de,{de:'liga',vila:'Liga das Vilas',bens:{[item]:p.n},enc:1,msg:`O seu pedido na Liga foi atendido por ${quem.slice(0,4).join(', ')}: chegaram ${p.n} de ${item}.`}).catch(()=>{}); }
  lgSave(); rooms.forEach((q,n2)=>{ if(q.peers.size) lkBroadcast(n2,lgState(n2)); }); }
// ---- Parte 769: medalhas da Liga — quando o projeto da semana fecha, as três vilas que mais entregaram ganham medalha de ouro, prata e bronze, com um presente pelo correio; cada vila guarda quantas medalhas já ganhou ----
const LM_GIFT=[{moedas:150,barras:3},{moedas:100,barras:2},{moedas:60,barras:1}], LM_N=['ouro','prata','bronze'];
function lmRoll(p){ if(!p||!p.g) return; if(LG.md&&LG.md.w===p.w&&LG.md.k===p.k) return; const L=Object.entries(p.g).filter(x=>x[0]!==PRACA&&x[1]&&x[1].t>=LG_MIN).sort((a,b)=>b[1].t-a[1].t).slice(0,3); LG.mt=LG.mt||{}; LG.md={w:p.w,k:p.k,L:L.map((x,i)=>({de:x[0],i,t:x[1].t|0}))};
  L.forEach((x,i)=>{ const m=LG.mt[x[0]]||(LG.mt[x[0]]=[0,0,0]); m[i]=(m[i]|0)+1; mailTo(x[0],{de:'liga',vila:'Liga das Vilas',bens:LM_GIFT[i],enc:1,msg:`Medalha de ${LM_N[i]} da Liga das Vilas! A sua vila foi a ${i+1}ª que mais ajudou o projeto da semana, com ${x[1].t|0} entregues.`}).catch(()=>{}); }); }
function lmState(me){ const md=LG.md, m=(LG.mt&&LG.mt[me])||[0,0,0]; return {w:md?md.w:0,L:md?md.L.map(x=>({vila:vnOf(x.de),i:x.i,t:x.t,meu:x.de===me?1:0})):[],eu:[m[0]|0,m[1]|0,m[2]|0]}; }
async function linkCmd(r,id,pe,d){ if(!d||typeof d!=='object') return; if(d.k==='tirou') return tirou834(r,id,d); if(typeof d.k==='string'&&/^lg/.test(d.k)) return lgCmd(r,id,pe,d); if(typeof d.k==='string'&&/^(enc|oc)/.test(d.k)) return encCmd(r,id,pe,d); await linksReady; const me=r.name, now=Date.now(), okUser=podeDecidir(me,pe), sl=x=>String(x||'').toLowerCase().replace(/[^\w-]/g,'').slice(0,32);
  if(d.k==='list'){ lkSend(pe.ws,lkState(me)); return; }
  if(d.k==='inv'){ const to=sl(d.to); if(!okUser){ lkSend(pe.ws,{k:'erro',t:'Só o dono ou um ajudante da vila pode convidar outra vila.'}); return; }
    if(!to||to===me||!(to in META)||linked(me,to)){ lkSend(pe.ws,{k:'erro',t:'Não dá para convidar essa vila.'}); return; }
    if(partnersOf(me).length>=5||partnersOf(to).length>=5){ lkSend(pe.ws,{k:'erro',t:'Cada vila pode ter no máximo 5 vilas amigas.'}); return; }
    if(LINKS.conv.some(c=>c.de===to&&c.para===me)){ LINKS.conv=LINKS.conv.filter(c=>!(c.de===to&&c.para===me)); LINKS.pares.push([me,to]); lkBroadcast(to,{k:'aceito',sala:me,vila:vnOf(me)}); lkBroadcast(me,{k:'aceito',sala:to,vila:vnOf(to)}); }
    else if(!LINKS.conv.some(c=>c.de===me&&c.para===to)){ LINKS.conv.push({de:me,para:to,at:now}); while(LINKS.conv.length>200) LINKS.conv.shift(); lkBroadcast(to,{k:'convite',sala:me,vila:vnOf(me)}); }
    saveLinks(); lkBroadcast(me,lkState(me)); lkBroadcast(to,lkState(to)); return; }
  if(d.k==='ok'||d.k==='no'){ const de=sl(d.de); if(!okUser){ lkSend(pe.ws,{k:'erro',t:'Só o dono ou um ajudante da vila pode responder convites.'}); return; } const i=LINKS.conv.findIndex(c=>c.de===de&&c.para===me); if(i<0) return; LINKS.conv.splice(i,1);
    if(d.k==='ok'&&!linked(me,de)&&partnersOf(me).length<5&&partnersOf(de).length<5){ LINKS.pares.push([de,me]); lkBroadcast(de,{k:'aceito',sala:me,vila:vnOf(me)}); lkBroadcast(me,{k:'aceito',sala:de,vila:vnOf(de)}); }
    saveLinks(); lkBroadcast(me,lkState(me)); lkBroadcast(de,lkState(de)); return; }
  if(d.k==='cut'){ const o=sl(d.outra); if(!okUser) return; LINKS.pares=LINKS.pares.filter(p=>!((p[0]===me&&p[1]===o)||(p[0]===o&&p[1]===me))); saveLinks(); lkBroadcast(me,lkState(me)); lkBroadcast(o,lkState(o)); return; }
  if(d.k==='car'){ const to=sl(d.to); if(!linked(me,to)) return; const key=me+'>'+to; if(now-(CAR_LAST.get(key)||0)<CAR_MIN_MS) return;
    const bens={}; let tot=0; if(d.bens&&typeof d.bens==='object') for(const k of Object.keys(d.bens).slice(0,12)){ if(!/^\w{1,20}$/.test(k)) continue; const n=Math.max(0,Math.min(30-tot,d.bens[k]|0)); if(n>0){ bens[k]=n; tot+=n; } }
    if(!tot) return; const tr=getRoom(to); if(!tr) return; CAR_LAST.set(key,now);
    await readDoc(tr,'mail/caravanas'); const L=tr.docs.get('mail/caravanas'), arr=Array.isArray(L)?L.slice(-19):[]; arr.push({de:me,vila:vnOf(me),bens,at:now}); writeDoc(tr,'mail/caravanas',arr);
    lkSend(pe.ws,{k:'carok',to,vila:vnOf(to),bens}); lkBroadcast(to,{k:'avisa'}); return; }
  if(d.k==='pega'){ if(r.host!==id) return; // Parte 819: só quem hospeda tira o correio (é quem guarda no armazém)
    await readDoc(r,'mail/caravanas'); const L=r.docs.get('mail/caravanas'); if(Array.isArray(L)&&L.length){ writeDoc(r,'mail/caravanas',[]); lkSend(pe.ws,{k:'chegou',lista:L}); } return; } // Parte 834: lê e esvazia no mesmo instante (dois pedidos juntos não entregam a mesma carta duas vezes)
}
async function deleteRoom(n){ const r=rooms.get(n); try{ await encReady; const e0=ENC.list.length, o0=OC.list.length; ENC.list=ENC.list.filter(o=>o.de!==n); if(LG.mt&&LG.mt[n]) delete LG.mt[n]; if(LG.p&&LG.p.g[n]){ delete LG.p.g[n]; lgSave(); } OC.list=OC.list.filter(o=>o.a!==n&&o.b!==n); if(ENC.list.length!==e0) saveEnc(); if(OC.list.length!==o0) saveOc(); }catch(e){}
  if(r){ if(r.timer){ clearTimeout(r.timer); r.timer=null; } if(r.rtimer){ clearTimeout(r.rtimer); r.rtimer=null; } r.dirty.clear(); r.rdirty.clear(); r.deleted=true; for(const [,pe] of r.peers){ try{ pe.ws.close(4040,'vila excluida'); }catch(e){} } rooms.delete(n); }
  try{ for(const f of fs.readdirSync(DATA)){ if(f.startsWith(n+'__')&&f[n.length+2]!=='_'){ try{ fs.unlinkSync(path.join(DATA,f)); }catch(e){} } } }catch(e){}
  if(REMOTE){ try{ let cur='0', keys=[]; for(let i=0;i<50;i++){ const rs=await rcmd(['SCAN',cur,'MATCH','vila:'+n+':*','COUNT','200']); cur=String(rs[0]); keys=keys.concat(rs[1]||[]); if(cur==='0') break; } for(let i=0;i<keys.length;i+=50) await rcmd(['DEL',...keys.slice(i,i+50)]); }catch(e){ console.error('excluir remoto falhou',e.message); } }
  try{ fs.unlinkSync(kvFile(ownKey(n))); }catch(e){}
  delete META[n]; metaDirty=true; await saveMeta();
  LINKS.pares=LINKS.pares.filter(p=>p[0]!==n&&p[1]!==n); LINKS.conv=LINKS.conv.filter(c=>c.de!==n&&c.para!==n); saveLinks(); }
// ---- Parte 440: donos dos personagens (sala -> personagem -> conta). Fica fora dos documentos da vila: jogador nenhum escreve aqui ----
const OWN_MAX=3, OWN_ROOM=300, OWN_NEW=600000, ownKey=n=>'vila:'+n+':@donos';
function ownLoad(r){ if(!r.ownP) r.ownP=(async()=>{ let t=null, bad=false; if(REMOTE){ for(let i=0;i<3;i++){ try{ t=await rcmd(['GET',ownKey(r.name)]); bad=false; break; }catch(e){ bad=true; await new Promise(z=>setTimeout(z,400*(i+1))); } } }
    if(t==null){ try{ t=fs.readFileSync(kvFile(ownKey(r.name)),'utf8'); }catch(e){} } let o=null; try{ o=t?JSON.parse(t):null; }catch(e){}
    if(bad&&!o){ console.error('donos: leitura falhou',r.name); r.ownP=null; r.own=null; return; } // sem certeza não reserva nem grava por cima; tenta de novo na próxima entrada
    r.own={seed:o&&o.seed||0,nl:o&&o.nl?1:0,e:o&&o.e&&typeof o.e==='object'?o.e:{}}; const st=r.docs.get('world/state'); if(st) ownSeed(r,st); })(); return r.ownP; }
function ownSave(r){ if(r.ownT||r.deleted||!r.own) return; r.ownT=setTimeout(()=>{ r.ownT=null; ownFlush(r); },1500); }
function ownFlush(r){ if(r.ownT){ clearTimeout(r.ownT); r.ownT=null; } if(r.deleted||!r.own) return Promise.resolve(); return kvSet(ownKey(r.name),JSON.stringify(r.own)); }
// mundo novo na mesma sala: os números dos moradores recomeçam, então as reservas antigas não valem
function ownSeed(r,st){ const O=r.own, sd=st&&st.seed; if(!O||!sd||O.seed===sd) return; if(O.seed){ O.e={}; O.nl=1; r.peers.forEach(v=>{ v.link=0; }); } O.seed=sd; ownSave(r); ownSendAll(r); }
function ownPrune(r){ const O=r.own, st=r.docs.get('world/state'); if(!O||!st||!Array.isArray(st.ents)||!st.ents.length) return; const viv=new Set(st.ents.map(e=>e&&e.id)), now=Date.now(); let n=0; for(const k of Object.keys(O.e)) if(!viv.has(+k)&&now-O.e[k].t>OWN_NEW){ delete O.e[k]; n++; } if(n) ownSave(r); }
function ownOther(r,pe,k){ const c=r.own&&r.own.e[k]; return !!(c&&(!pe.nick||c.a!==accId(pe.nick))); }
function ownMine(r,pe){ return !r.own||!pe.nick?[]:Object.keys(r.own.e).filter(k=>r.own.e[k].a===accId(pe.nick)).sort((a,b)=>r.own.e[b].t-r.own.e[a].t).map(Number); }
function ownClaim(r,pe,k){ const O=r.own; if(!O||!pe.nick||r.name===PRACA) return; if(!O.e[k]){ if(Object.keys(O.e).length>=OWN_ROOM) return; const M=ownMine(r,pe); while(M.length>=OWN_MAX) delete O.e[M.pop()]; O.e[k]={a:accId(pe.nick),t:0}; } O.e[k].t=Date.now(); ownSave(r); ownSendAll(r); }
function ownMsg(r,pe){ return {t:'own',l:pe.link|0,m:ownMine(r,pe),x:r.own&&r.name!==PRACA?Object.keys(r.own.e).filter(k=>ownOther(r,pe,k)).map(Number):[]}; }
function ownSendAll(r){ r.peers.forEach(v=>sendTo(v.ws,ownMsg(r,v))); }
function sendTo(ws,o){ if(ws.readyState===1){ try{ ws.send(JSON.stringify(o)); }catch(e){} } }
const STAT={out:0,inn:0,msgs:0};
function bcast(r,o,except){ const s=JSON.stringify(o); r.peers.forEach((pe,id)=>{ if(id!==except&&pe.ws.readyState===1){ STAT.out+=s.length; try{ pe.ws.send(s); }catch(e){} } }); }

// ---- http ----
const ALLOW_GUESTS=process.env.ALLOW_GUESTS!=='0';
// Parte 898: o endereço de quem chama é o que o proxy do Render acrescentou (o último da lista); os primeiros da lista o próprio visitante pode inventar
const PROXY_HOPS898=Math.max(0,+(process.env.PROXY_HOPS??1)|0);
const clientIp=req=>{ const L=String(req.headers['x-forwarded-for']||'').split(',').map(x=>x.trim()).filter(Boolean); const v=PROXY_HOPS898&&L.length?L[Math.max(0,L.length-PROXY_HOPS898)]:''; return String(v||req.socket.remoteAddress||'?').trim(); };
function jsonRes(res,code,o){ res.writeHead(code,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}); res.end(JSON.stringify(o)); }
function readBody(req){ return new Promise((ok,no)=>{ let b=''; req.on('data',d=>{ b+=d; if(b.length>4096){ req.destroy(); no(new Error('grande')); } }); req.on('end',()=>{ try{ ok(JSON.parse(b||'{}')); }catch(e){ no(e); } }); req.on('error',no); }); }
// ---- mercado entre vilas: oferta e procura de todas as vilas, esquecendo aos poucos (meia-vida de 6 h) ----
const MK={r:{},h:{},ht:0,salas:{},t:Date.now()}; let mkDirty=false; const MKHL=6*3600e3, mkRate=new Map();
(async()=>{ try{ const v=await kvGet('vila:mercado'); if(v){ const o=JSON.parse(v); if(o&&o.r&&typeof o.r==='object'){ MK.r=o.r; MK.h=o.h||{}; MK.ht=+o.ht||0; MK.salas=o.salas||{}; MK.t=+o.t||Date.now(); } } }catch(e){} })();
function mkDecay(){ const now=Date.now(), f=Math.pow(.5,(now-MK.t)/MKHL); if(f<.9999){ for(const k in MK.r){ const x=MK.r[k]; x.s*=f; x.d*=f; if(x.s+x.d<.5) delete MK.r[k]; } MK.t=now; } }
function mkMult(k){ const x=MK.r[k]; if(!x) return 1; const m=1+.4*(x.d-x.s)/(x.d+x.s+600); return Math.max(.6,Math.min(1.4,Math.round(m*100)/100)); }
function mkSnap(){ mkDecay(); const now=Date.now(); if(now-MK.ht>3600e3){ MK.h={}; for(const k in MK.r) MK.h[k]=mkMult(k); MK.ht=now; mkDirty=true; }
  const p={}, tr={}; for(const k in MK.r){ const v=mkMult(k); if(v===1) continue; p[k]=v; const o=MK.h[k]==null?1:MK.h[k]; tr[k]=v>o+.02?1:v<o-.02?-1:0; }
  for(const s in MK.salas) if(now-MK.salas[s]>86400e3) delete MK.salas[s]; return {precos:p,tend:tr,vilas:Object.keys(MK.salas).length,em:now}; }
setInterval(async()=>{ const now=Date.now(); for(const [ip,L] of mkRate) if(!L.some(t=>now-t<60000)) mkRate.delete(ip); if(!mkDirty) return; mkDirty=false; try{ await kvSet('vila:mercado',JSON.stringify(MK)); }catch(e){} },120000);
// ---- Parte 186: Lua de Sangue (só dono/ajudante comanda; o anfitrião executa) ----
const LS_CMDS=new Set(['marcar','struct','def','sino','ja','apoio','alvo']), lsRate=new Map();
function lsCmd(r,id,pe,d){ if(!d||typeof d!=='object'||d.k!=='cmd'||!LS_CMDS.has(d.c)) return; if(r.name===PRACA) return;
  const ok=!!(pe.admin||podeDecidir(r.name,pe)||!ownObj(r.name)); if(!ok){ sendTo(pe.ws,{t:'m',topic:'ls',peer:'srv',data:{k:'no'}}); return; }
  const now=Date.now(), last=lsRate.get(id)||0; if(now-last<120) return; lsRate.set(id,now); if(lsRate.size>500) lsRate.clear();
  let a=null; if(d.c==='struct') a=['portao','torre','balista','barricada','enfermaria','lanterna'].includes(d.a)?d.a:null; else if(d.c==='def'&&d.a&&typeof d.a==='object') a={id:(+d.a.id|0),po:['seg','portao','livre'].includes(d.a.po)?d.a.po:'livre'}; else if(d.c==='apoio'&&d.a&&typeof d.a==='object') a={id:(+d.a.id|0),on:!!d.a.on}; else if(d.c==='alvo'&&d.a&&typeof d.a==='object') a={x:(+d.a.x|0),y:(+d.a.y|0)};
  if(d.c==='marcar') r.lsMk=Date.now();
  bcast(r,{t:'m',topic:'ls',peer:'srv',data:{k:'cmd',c:d.c,a,by:String(pe.nick||'').slice(0,24)}}); }
// ---- Parte 194: ranking da Lua de Sangue por liga (melhor noite da temporada; sem pontos por abate) ----
const LR={s:{}}; let lrT=null;
(async()=>{ try{ await accReady; const v=await kvGet('vila:lua'); if(v){ const o=JSON.parse(v); if(o&&o.s&&typeof o.s==='object') LR.s=o.s; } }catch(e){} })();
function lrSave(){ if(lrT) return; lrT=setTimeout(()=>{ lrT=null; kvSet('vila:lua',JSON.stringify(LR)).catch(()=>{}); },3000); }
const lrSeason=()=>new Date().toISOString().slice(0,7);
const lrLiga=pop=>pop<12?'pequena':pop<30?'media':'grande';
function lrCmd(r,id,pe,d){ if(!d||typeof d!=='object'||r.name===PRACA) return; const ok=!!(pe.admin||podeDecidir(r.name,pe)||!ownObj(r.name)); if(!ok) return;
  const now=Date.now(); if(!r.lsMk||now-r.lsMk>4*3600e3) return; if(r.lrLast&&now-r.lrLast<60000) return;
  const w=Math.max(0,Math.min(300,d.w|0)), ch=Math.max(0,Math.min(Math.floor(w/10),d.ch|0)), st=Math.max(0,Math.min(13,d.st|0)), pop=Math.max(1,Math.min(400,d.pop|0)), res=d.res==='sino'?'sino':'caiu';
  if(w>Math.floor((now-r.lsMk)/7000)+3) return; r.lrLast=now;
  const pts=w*10+ch*40+(res==='sino'&&w>=5?10:0)+st*2, se=lrSeason(), T=LR.s[se]||(LR.s[se]={}), cur=T[r.name];
  if(!cur||pts>cur.pts){ T[r.name]={pts,w,ch,res,liga:lrLiga(pop),d:now}; lrSave(); }
  const ks=Object.keys(LR.s).sort(); while(ks.length>6){ delete LR.s[ks.shift()]; }
  sendTo(pe.ws,{t:'m',topic:'lsr',peer:'srv',data:{k:'ok',pts,best:(T[r.name]||{}).pts|0}}); }
function lrList(liga,sala){ const se=lrSeason(), T=LR.s[se]||{}; const L=Object.keys(T).map(n=>Object.assign({sala:n,vila:vnOf(n)},T[n])).filter(x=>!liga||x.liga===liga).sort((a,b)=>b.pts-a.pts||a.d-b.d);
  const pos=L.findIndex(x=>x.sala===sala); return {temporada:se,liga:liga||null,top:L.slice(0,10).map((x,i)=>({pos:i+1,vila:x.vila,pts:x.pts,w:x.w,ch:x.ch,res:x.res,meu:x.sala===sala?1:undefined})),eu:pos>=0?{pos:pos+1,pts:L[pos].pts,w:L[pos].w}:null}; }
// ---- Parte 184: festa aberta (visitas entre vilas) ----
const FEST=new Map();
function festOn(n){ const f=FEST.get(n); return !!(f&&f.until>Date.now()); }
function fvCmd(r,id,pe,d){ if(!d||typeof d!=='object'||d.k!=='on') return; const ok=!!(pe.admin||podeDecidir(r.name,pe)||(!ownObj(r.name)&&r.name!==PRACA)); if(!ok){ sendTo(pe.ws,{t:'m',topic:'fv',peer:'srv',data:{k:'st',ok:false}}); return; }
  const was=festOn(r.name); if(d.on){ FEST.set(r.name,{until:Date.now()+3600000}); } else FEST.delete(r.name); sendTo(pe.ws,{t:'m',topic:'fv',peer:'srv',data:{k:'st',ok:true,on:!!d.on}});
  if(d.on&&!was){ const vila=vnOf(r.name); (LINKS.pares||[]).forEach(pr=>{ if(!pr.includes(r.name)) return; const o=pr[0]===r.name?pr[1]:pr[0], ro=rooms.get(o); if(ro) bcast(ro,{t:'m',topic:'fv',peer:'srv',data:{k:'conv',sala:r.name,vila}}); }); } }
// ---- Parte 178: modo live (espectadores mandam comandos pela página /live/<sala>) ----
const LV_CMDS=new Set(['entrar','dancar','sentar','dormir','praca','casa','trabalho','falar','acenar','presente','sair']), lvRate=new Map();
const lvName=t=>String(t==null?'':t).replace(/[^\p{L}\p{N} _.-]/gu,'').replace(/\s+/g,' ').trim().slice(0,16);
function lvOn(r){ return !!(r&&r.live&&r.live.on&&Date.now()-r.live.t<200000); }
function lvCmd(r,id,pe,d){ if(!d||typeof d!=='object') return; if(d.k==='on'){ const ok=!!(pe.admin||podeDecidir(r.name,pe)||(!ownObj(r.name)&&r.name!==PRACA)); if(ok) r.live={on:!!d.on,t:Date.now(),by:id}; sendTo(pe.ws,{t:'m',topic:'lv',peer:'srv',data:{k:'st',on:ok&&!!d.on,ok}}); } }
setInterval(()=>{ const now=Date.now(); for(const [k,t] of lvRate) if(now-t>60000) lvRate.delete(k); },60000).unref();
const LIVE_HTML=sala=>`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vila Viva ao vivo</title><style>
body{margin:0;font-family:system-ui,sans-serif;background:#1f2a1c;color:#f3ead2;min-height:100vh;display:flex;justify-content:center}main{max-width:460px;width:100%;padding:18px 16px 40px}
h1{font-size:24px;margin:6px 0 2px}p{margin:6px 0;line-height:1.45}.st{font-size:14px;color:#cfe3b8}.off{color:#f0b9a0}label{display:block;font-weight:700;margin:14px 0 6px}
input{width:100%;box-sizing:border-box;font-size:17px;padding:11px 12px;border-radius:8px;border:2px solid #6b7d4f;background:#fbf6e6;color:#1f2a1c}
.g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}button{font-size:16px;font-weight:800;padding:12px 8px;border-radius:8px;border:0;background:#e8c35a;color:#2a210c;cursor:pointer;min-height:48px}
button.big{grid-column:1/-1;background:#9fd16a}button:disabled{opacity:.5}button:focus-visible,input:focus-visible{outline:3px solid #fff;outline-offset:2px}
#msg{min-height:24px;font-weight:700;margin-top:12px}.row{display:flex;gap:8px;margin-top:8px}.row input{flex:1}.row button{flex:none;padding:0 16px}</style></head><body><main>
<h1>Vila Viva ao vivo</h1><p class="st" id="st">Conectando…</p><p>Entre na vila como morador e mande comandos. Seu morador vive lá de verdade: trabalha, conversa e anda pela vila.</p>
<label for="nm">Seu nome na vila</label><input id="nm" maxlength="16" autocomplete="nickname" placeholder="Ex.: Lia">
<div class="g"><button class="big" data-c="entrar">Entrar na vila</button><button data-c="dancar">Dançar</button><button data-c="acenar">Acenar</button><button data-c="sentar">Sentar</button><button data-c="dormir">Cochilar</button><button data-c="praca">Ir à praça</button><button data-c="casa">Ir para casa</button><button data-c="presente">Dar presente</button><button data-c="sair">Sair da vila</button></div>
<label for="tx">Falar algo na vila</label><div class="row"><input id="tx" maxlength="80" placeholder="Oi, vizinhos!"><button data-c="falar">Falar</button></div>
<label for="tb">Mudar de trabalho</label><div class="row"><input id="tb" maxlength="16" placeholder="lenhador, pescador, mineiro…"><button data-c="trabalho">Trocar</button></div>
<p id="msg" role="status"></p></main><script>
const S=${JSON.stringify(sala)}, $=i=>document.getElementById(i); try{ $('nm').value=localStorage.getItem('vv-live-nome')||''; }catch(e){}
async function st(){ try{ const r=await fetch('/api/live?sala='+encodeURIComponent(S)); const j=await r.json(); $('st').textContent=j.on?('Ao vivo: '+(j.vila||'vila')+' está recebendo moradores.'):'A live desta vila não está ligada agora.'; $('st').className='st'+(j.on?'':' off'); }catch(e){ $('st').textContent='Sem conexão.'; } }
st(); setInterval(st,20000);
document.addEventListener('click',async ev=>{ const b=ev.target.closest('[data-c]'); if(!b) return; const n=$('nm').value.trim(); if(n.length<2){ $('msg').textContent='Escreva seu nome primeiro.'; $('nm').focus(); return; } try{ localStorage.setItem('vv-live-nome',n); }catch(e){}
  const c=b.dataset.c, a=c==='falar'?$('tx').value.trim():c==='trabalho'?$('tb').value.trim():''; if((c==='falar'||c==='trabalho')&&!a){ $('msg').textContent='Escreva primeiro.'; return; }
  b.disabled=true; try{ const r=await fetch('/api/live',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({sala:S,n,c,a})}); const j=await r.json(); $('msg').textContent=j.ok?'Enviado!':(j.err||'Não foi.'); if(j.ok&&c==='falar') $('tx').value=''; }catch(e){ $('msg').textContent='Sem conexão.'; } setTimeout(()=>{ b.disabled=false; },2500); });
</script></body></html>`;
async function api(req,res,u){
  await accReady;
  if(u==='/api/lua'&&req.method==='GET'){ const q=new URL(req.url,'http://x').searchParams, lg=q.get('liga'); return jsonRes(res,200,lrList(['pequena','media','grande'].includes(lg)?lg:null,slug(q.get('sala')||''))); }
  if(u==='/api/live'&&req.method==='GET'){ const sl=slug(new URL(req.url,'http://x').searchParams.get('sala')), r=rooms.get(sl); return jsonRes(res,200,{on:lvOn(r),vila:sl===PRACA?'Praça do Mundo':vnOf(sl),online:r?r.peers.size:0}); }
  if(u==='/api/live'&&req.method==='POST'){ const ip=clientIp(req), now=Date.now(); if(now-(lvRate.get(ip)||0)<2500) return jsonRes(res,429,{err:'Espere um pouquinho.'}); lvRate.set(ip,now);
    let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); } const r=rooms.get(slug(b.sala)); if(!lvOn(r)) return jsonRes(res,200,{err:'A live desta vila não está ligada agora.'});
    const n=lvName(b.n), c=String(b.c||''); if(n.length<2) return jsonRes(res,200,{err:'Nome curto demais.'}); if(!LV_CMDS.has(c)) return jsonRes(res,200,{err:'Comando desconhecido.'});
    const a=c==='falar'?cleanTxt(String(b.a||'').replace(/\s+/g,' ').trim(),80):c==='trabalho'?lvName(b.a).toLowerCase():''; const v=crypto.createHash('sha1').update(ip+'|'+n.toLowerCase()).digest('hex').slice(0,10);
    bcast(r,{t:'m',topic:'lv',peer:'srv',data:{k:'cmd',v,n,c,a}}); return jsonRes(res,200,{ok:true}); }
  if(u==='/api/mercado'&&req.method==='GET') return jsonRes(res,200,mkSnap());
  if(u==='/api/mercado'&&req.method==='POST'){ const ip=clientIp(req), now=Date.now(), rl=(mkRate.get(ip)||[]).filter(t=>now-t<60000); if(rl.length>=12) return jsonRes(res,429,{err:'Devagar.'}); rl.push(now); mkRate.set(ip,rl);
    let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); } const ops=Array.isArray(b.ops)?b.ops.slice(0,60):[]; mkDecay(); let n=0;
    for(const o of ops){ if(!Array.isArray(o)) continue; const k=String(o[0]||''), q=Math.round(+o[1]||0); if(!/^[a-z_]{2,24}$/.test(k)||!q||Math.abs(q)>300) continue; const x=MK.r[k]||(MK.r[k]={s:0,d:0}); if(q>0) x.s+=q; else x.d+=-q; n++; }
    const ks=Object.keys(MK.r); if(ks.length>300){ ks.sort((a,c)=>(MK.r[a].s+MK.r[a].d)-(MK.r[c].s+MK.r[c].d)).slice(0,ks.length-300).forEach(k=>delete MK.r[k]); }
    const sl=slug(b.sala); if(sl&&n) MK.salas[sl]=now; if(n) mkDirty=true; return jsonRes(res,200,mkSnap()); }
  if(u==='/api/noticias'&&req.method==='GET'){ const ex=String(new URL(req.url,'http://x').searchParams.get('exceto')||'').toLowerCase().replace(/[^\w-]/g,'').slice(0,32); return jsonRes(res,200,{noticias:noticias(ex)}); }
  if(u==='/api/salas'&&req.method==='GET'){ const q=new URL(req.url,'http://x').searchParams, nk=q.get('tok')?ACC.verify(q.get('tok')):null; return jsonRes(res,200,{salas:listaSalas(nk?accId(nk):null,khOf(q.get('own'))),max:MAX_ROOMS,limite:MAX_PEERS,visitante:ALLOW_GUESTS}); }
  if(u==='/api/conta/ajustes'){ // Parte 542: ajustes que seguem a conta
    if(req.method==='GET'){ const nick=await ACC.valid(new URL(req.url,'http://x').searchParams.get('tok')); if(!nick) return jsonRes(res,401,{err:'Entre na conta de novo.'}); return jsonRes(res,200,{aj:await ACC.getAj(nick)}); }
    if(req.method==='POST'){ let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); } const nick=await ACC.valid(b.tok); if(!nick) return jsonRes(res,401,{err:'Entre na conta de novo.'});
      const now=Date.now(), k='aj:'+nick.toLowerCase(), rl=(ajRate542.get(k)||[]).filter(t=>now-t<60000); if(rl.length>=20) return jsonRes(res,429,{err:'Devagar.'}); rl.push(now); ajRate542.set(k,rl);
      const r=await ACC.setAj(nick,b.aj); return r.err?jsonRes(res,r.code||400,{err:r.err}):jsonRes(res,200,{ok:true}); } }
  if(u==='/api/eu'&&req.method==='GET'){ const tok=new URL(req.url,'http://x').searchParams.get('tok'); let nick=null; try{ nick=await ACC.valid(tok); }catch(e){ return jsonRes(res,503,{err:'O servidor está acordando.'}); } return nick?jsonRes(res,200,{nick,rec:await ACC.hasCode(nick)}):jsonRes(res,401,{err:'Sessão inválida.'}); }
  if((u==='/api/registrar'||u==='/api/entrar')&&req.method==='POST'){ let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); }
    const r=u==='/api/registrar'?await ACC.register(b.nick,b.senha,clientIp(req)):await ACC.login(b.nick,b.senha,clientIp(req)); return r.err?jsonRes(res,r.code||400,{err:r.err}):jsonRes(res,200,{nick:r.nick,tok:r.tok,rec:r.rec}); }
  if((u==='/api/recuperar'||u==='/api/conta/senha')&&req.method==='POST'){ let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); }
    const r=u==='/api/recuperar'?await ACC.recover(b.nick,b.codigo,b.senha,clientIp(req)):await ACC.change(b.tok,b.atual,b.nova==null?null:b.nova,clientIp(req)); if(!r.err&&(u==='/api/recuperar'||b.nova!=null)) rooms.forEach(rm=>rm.peers.forEach(pe=>{ if(pe.nick===r.nick) try{ pe.ws.close(4002,'senha trocada'); }catch(e){} })); return r.err?jsonRes(res,r.code||400,{err:r.err}):jsonRes(res,200,{nick:r.nick,tok:r.tok,rec:r.rec}); }
  if(u==='/api/sala/excluir'&&req.method==='POST'){ let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); }
    const n=slug(b.sala), nk=b.tok?await ACC.valid(b.tok):null, acc=nk?accId(nk):null, kh=khOf(b.own), adm=adminOk(req);
    if(!(n in META)&&!rooms.has(n)) return jsonRes(res,404,{err:'Essa vila não existe mais.'});
    if(n===PRACA&&!adm) return jsonRes(res,403,{err:'A Praça do Mundo é de todas as vilas e não pode ser excluída.'});
    if(!adm&&!isOwner(n,acc,kh)) return jsonRes(res,403,{err:'Só quem criou a vila pode excluir.'});
    if(String(b.confirma||'')!==n) return jsonRes(res,400,{err:'Confirme digitando o nome da sala.'});
    await deleteRoom(n); return jsonRes(res,200,{ok:true}); }
  if(u.startsWith('/api/admin/')){ if(!adminOk(req)) return jsonRes(res,403,{err:'Proibido.'}); if(u==='/api/admin/saude'&&req.method==='GET') return jsonRes(res,200,statusInfo(true)); if(!REMOTE) return jsonRes(res,501,{err:'Sem armazenamento remoto.'});
    if(u==='/api/admin/backups'&&req.method==='GET'){ const out={}; for(const n of new Set([...rooms.keys(),...Object.keys(META)])){ const r=getRoom(n); if(!r) continue; try{ out[n]=(await bakIndex(r)).map(e=>({dia:e.d,docs:e.ps.length,em:e.at,diaDaVila:e.dia,moradores:e.pop,predios:e.pr})); }catch(e){ out[n]='erro'; } } return jsonRes(res,200,{backups:out}); }
    if(u==='/api/admin/conferir'&&req.method==='GET'){ const out={}; for(const n of new Set([...rooms.keys(),...Object.keys(META)])){ const r=getRoom(n); if(!r) continue; const L=out[n]=[]; try{ for(const e of await bakIndex(r)){ const q=await bakCheck(r,e.d); L.push({dia:e.d,ok:q.ok,erro:q.err}); } }catch(e){ L.push({ok:false,erro:'sem resposta do armazenamento'}); } } return jsonRes(res,200,{conferidos:out}); }
    if(u==='/api/admin/backup'&&req.method==='POST'){ let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); } const r=rooms.get(b.sala); if(!r||!r.docs.get('world/state')) return jsonRes(res,404,{err:'Sala não carregada.'}); await bakSave(r,'manual-'+Date.now()); return jsonRes(res,200,{ok:true}); }
    if(u==='/api/admin/restaurar'&&req.method==='POST'){ let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); } const r=getRoom(String(b.sala||'')); if(!r) return jsonRes(res,404,{err:'Sala desconhecida.'}); const o=await restoreRoom(r,String(b.dia||'')); return jsonRes(res,o.code,o); } }
  jsonRes(res,404,{err:'nao encontrado'}); }
function statusInfo(adm){ const now=Date.now(), ago=t=>t?Math.round((now-t)/1000):null, rooms_={}; let players=0, alerts=[];
  rooms.forEach((r,n)=>{ const st=r.docs.get('world/state'); players+=r.peers.size;
    rooms_[n]={jogadores:r.peers.size,populacao:st&&Array.isArray(st.ents)?st.ents.length:null,salvoLocalHa:ago(r.lastLocal),salvoRemotoHa:ago(r.lastRemote),falhasRemoto:r.remoteFails||0,falhasLocal:r.localFails||0,pendente:r.rdirty.size+r.dirty.size,backupHa:ago(r.lastBackup)};
    if(r.remoteFails>=2) alerts.push('Sala '+n+': salvamento remoto falhando ('+r.remoteFails+'x seguidas).'); if(r.localFails) alerts.push('Sala '+n+': falha ao gravar no disco.');
    if(r.bakFails) alerts.push('Sala '+n+': cópia de segurança falhando ('+r.bakFails+'x).');
    if(REMOTE&&r.rdirty.size&&r.lastRemote&&now-r.lastRemote>180000) alerts.push('Sala '+n+': há mais de 3 min sem salvar no Redis.'); });
  const recent=HEALTH.errs.filter(e=>now-e.t<600000).length; if(recent>=10) alerts.push(recent+' erros nos últimos 10 min.');
  const mem=process.memoryUsage(); if(mem.rss>400*1024*1024) alerts.push('Memória alta ('+Math.round(mem.rss/1048576)+' MB).');
  const o={ok:!alerts.length,alertas:alerts,onlineHa:Math.round((now-HEALTH.start)/1000),jogadores:players,maxJogadores:MAX_PEERS,salas:rooms_,salasMax:MAX_ROOMS,remoto:REMOTE,errosTotal:HEALTH.nErr,errosUltimos10min:recent,memoriaMB:Math.round(mem.rss/1048576),rede:{enviado:STAT.out,recebido:STAT.inn,msgs:STAT.msgs},conexoes:HEALTH.conn,desconexoes:HEALTH.desc,salaCheia:HEALTH.full};
  if(adm) o.erros=HEALTH.errs.slice(-30).map(e=>({haS:Math.round((now-e.t)/1000),msg:e.m}));
  return o; }

// ---- moderação mínima (M31): denúncias, silêncio automático, expulsão e log social ----
const URL_RE=/(https?:\/\/|www\.)\S+/gi, CH_MIN_MS=600, RP_MIN_MS=15000, MUTE_MIN=10, BAN_MAX_MIN=1440, SLOG_MAX=200;
const cleanTxt=(t,n)=>String(t==null?'':t).replace(/[<>]/g,'').replace(URL_RE,'[link]').slice(0,n);
function slogGet(r){ if(!r.slog){ r.slog=[]; readDoc(r,'modlog').then(a=>{ if(Array.isArray(a)) r.slog=a.concat(r.slog).slice(-SLOG_MAX); }).catch(()=>{}); } return r.slog; }
function slogAdd(r,o){ const L=slogGet(r); o.at=Date.now(); L.push(o); while(L.length>SLOG_MAX) L.shift(); writeDoc(r,'modlog',L); }
// ponto de volta (Parte 89): o anfitrião grava ckpt/state e ckpt/tiles antes de decisões grandes; o moderador pode restaurar
async function restoreCk(r,id,pe){ const now=Date.now(); if(now-(r.lastCkr||0)<60000) return; const s=await readDoc(r,'ckpt/state'), t=await readDoc(r,'ckpt/tiles');
  if(!s||!t||s.rev!==t.rev||!Array.isArray(s.ents)||!s.ents.length||!t.ground||!t.obj){ sendTo(pe.ws,{t:'m',topic:'mod',peer:'srv',data:{k:'ckerr'}}); return; }
  r.lastCkr=now; const rev=now, s2=Object.assign({},s,{rev}), t2=Object.assign({},t,{rev}); delete s2.ckw; delete s2.ckd;
  writeDoc(r,'world/tiles',t2); writeDoc(r,'world/state',s2); slogAdd(r,{k:'ck',by:id,byNick:pe.nick||id.slice(0,6),w:String(s.ckw||'').slice(0,40),d:s.ckd|0});
  flush(r); for(const [,v] of r.peers){ try{ v.ws.close(4030,'restaurado'); }catch(e){} } }
function modCmd(r,id,pe,d){ if(!d||typeof d!=='object') return; const now=Date.now();
  if(d.k==='rp'){ if(now-(pe.lastRp||0)<RP_MIN_MS) return; const tid=String(d.p||'').replace(/[^\w]/g,'').slice(0,24); if(!tid||tid===id) return; pe.lastRp=now;
    const w=['ofensa','spam','outro'].includes(d.w)?d.w:'outro'; slogAdd(r,{k:'rp',by:id,byNick:pe.nick||id.slice(0,6),p:tid,pn:cleanTxt(d.n,14),t:cleanTxt(d.t,120),w});
    const L=slogGet(r), who=new Set(L.filter(x=>x.k==='rp'&&x.p===tid&&now-x.at<600000).map(x=>x.by)); const need=r.peers.size<=5?2:3; const tp=r.peers.get(tid);
    if(tp&&who.size>=need&&!(tp.muteUntil>now)){ tp.muteUntil=now+MUTE_MIN*60000; slogAdd(r,{k:'am',p:tid,pn:cleanTxt(d.n,14),min:MUTE_MIN}); sendTo(tp.ws,{t:'m',topic:'mod',peer:'srv',data:{k:'muted',min:MUTE_MIN}}); } return; }
  if(!pe.admin) return;
  // Parte 652: atalho de ensaio da história — só administrador e só em sala de teste
  if(d.k==='ens'){ sendTo(pe.ws,{t:'m',topic:'mod',peer:'srv',data:{k:'ens',ok:/^(teste|ensaio)/i.test(r.name)}}); return; }
  if(d.k==='list'&&!r.docs.has('ckpt/state')&&!pe.ckLoad){ pe.ckLoad=1; readDoc(r,'ckpt/state').catch(()=>null).then(()=>{ pe.ckLoad=0; modCmd(r,id,pe,d); }); return; }
  if(d.k==='ckr'){ restoreCk(r,id,pe).catch(e=>console.error('restaurar ponto falhou',e.message)); return; }
  if(d.k==='list'){ const ck=r.docs.get('ckpt/state'); sendTo(pe.ws,{t:'m',topic:'mod',peer:'srv',data:{k:'list',ck:ck&&ck.ckw?{w:String(ck.ckw).slice(0,40),d:ck.ckd|0,at:ck.rev|0}:null,online:[...r.peers].map(([k,v])=>({p:k,n:v.nick||k.slice(0,6),mu:(v.muteUntil>now)?Math.ceil((v.muteUntil-now)/60000):0})),log:slogGet(r).slice(-60).reverse(),bans:[...(r.bans||[])].filter(([k,u])=>u>now).map(([k,u])=>({p:k,min:Math.ceil((u-now)/60000)}))}}); return; }
  if(d.k==='kick'){ const tid=String(d.p||'').replace(/[^\w]/g,'').slice(0,24), tp=r.peers.get(tid); if(!tp||tid===id) return; const min=Math.max(1,Math.min(BAN_MAX_MIN,d.min|0||30)); (r.bans||(r.bans=new Map())).set(tid,now+min*60000);
    slogAdd(r,{k:'kk',by:id,byNick:pe.nick||id.slice(0,6),p:tid,pn:tp.nick||tid.slice(0,6),min}); try{ tp.ws.close(4011,'removido'); }catch(e){} return; }
  if(d.k==='unban'){ const tid=String(d.p||'').replace(/[^\w]/g,'').slice(0,24); if(r.bans&&r.bans.delete(tid)) slogAdd(r,{k:'ub',by:id,byNick:pe.nick||id.slice(0,6),p:tid}); const tp=r.peers.get(tid); if(tp&&tp.muteUntil>now){ tp.muteUntil=0; slogAdd(r,{k:'um',by:id,p:tid}); } }
}
const STATUS_HTML='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vila Viva · saúde</title><style>body{font:15px system-ui;background:#1b2418;color:#eaf0dc;margin:0;padding:16px;max-width:760px;margin:auto}h1{font-size:20px}.b{padding:10px 14px;border-radius:10px;margin:10px 0;font-weight:600}.ok{background:#2f5d2a}.ruim{background:#7a2a22}.c{background:#26321f;border-radius:10px;padding:10px 14px;margin:8px 0}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:3px 6px;font-size:13px}pre{white-space:pre-wrap;font-size:12px}input{padding:6px;border-radius:6px;border:0}button{padding:6px 12px;border-radius:6px;border:0;background:#c9a24a}</style></head><body><h1>Vila Viva · saúde do servidor</h1><div id=s class=b>carregando…</div><div id=d></div><div class=c><b>Erros recentes</b> (precisa da chave de administrador)<br><input id=k type=password placeholder=chave> <button onclick=er()>ver</button><pre id=e></pre></div><script>function t(s){if(s==null)return"—";if(s<90)return s+" s";if(s<5400)return Math.round(s/60)+" min";return Math.round(s/3600)+" h"}async function ld(){try{const j=await(await fetch("/api/status")).json();const b=document.getElementById("s");b.className="b "+(j.ok?"ok":"ruim");b.textContent=j.ok?"Tudo certo":"Atenção: "+j.alertas.join(" ");let h="<div class=c>No ar há "+t(j.onlineHa)+" · jogadores "+j.jogadores+"/"+j.maxJogadores+" · memória "+j.memoriaMB+" MB · erros (10 min) "+j.errosUltimos10min+" · Redis "+(j.remoto?"ligado":"desligado")+"</div><div class=c><table><tr><th>Sala<th>Jogando<th>Pop.<th>Salvo (redis)<th>Backup<th>Falhas</tr>";for(const n in j.salas){const r=j.salas[n];h+="<tr><td>"+n.replace(/[<&]/g,"")+"<td>"+r.jogadores+"<td>"+(r.populacao==null?"—":r.populacao)+"<td>"+t(r.salvoRemotoHa)+"<td>"+t(r.backupHa)+"<td>"+(r.falhasRemoto+r.falhasLocal)}document.getElementById("d").innerHTML=h+"</table></div>"}catch(x){document.getElementById("s").className="b ruim";document.getElementById("s").textContent="Servidor não respondeu."}}async function er(){const r=await fetch("/api/admin/saude",{headers:{"x-admin-key":document.getElementById("k").value}});const j=await r.json();document.getElementById("e").textContent=r.ok?(j.erros.length?j.erros.map(e=>"há "+t(e.haS)+": "+e.msg).join("\\n"):"Nenhum erro registrado."):(j.err||"Chave inválida.")}ld();setInterval(ld,10000)</script></body></html>';
const srv=http.createServer((req,res)=>{ const u=req.url.split('?')[0];
  try{
    if(u==='/'||u==='/index.html'||u==='/vila-viva.html') return sendGame(req,res);
    if(u.startsWith('/v/')&&req.method==='GET'){ const n=slug(decodeURIComponent(u.slice(3))); res.writeHead(302,{location:'/?sala='+encodeURIComponent(n),'cache-control':'no-store'}); return res.end(); }
    if(u.startsWith('/live/')&&req.method==='GET'){ res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}); return res.end(LIVE_HTML(slug(decodeURIComponent(u.slice(6)))).replace('</title>','</title>')); }
    if(u==='/health'){ res.writeHead(200,{'content-type':'text/plain'}); return res.end('ok'); }
    if(u.startsWith('/api/')&&u!=='/api/status'){ api(req,res,u).catch(e=>{ console.error('api',e.message); try{ jsonRes(res,500,{err:'Erro no servidor.'}); }catch(x){} }); return; }
    if(u==='/api/status'){ res.writeHead(200,{'content-type':'application/json','cache-control':'no-store'}); return res.end(JSON.stringify(statusInfo(false))); }
    if(u==='/status'){ res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}); return res.end(STATUS_HTML); }
  }catch(e){ res.writeHead(500); return res.end('erro'); }
  res.writeHead(404); res.end('nao encontrado'); });
const wss=new WebSocketServer({server:srv,path:'/ws',maxPayload:MAX_DOC,perMessageDeflate:{threshold:512}});
// Parte 103: a chave de moderador pode vir no cabeçalho de protocolo (fora do endereço e do histórico)
function keyOk898(k){ k=String(k||''); if(!ADMIN_KEY||!k) return false; const a=crypto.createHash('sha256').update(k).digest(), b=crypto.createHash('sha256').update(ADMIN_KEY).digest(); return crypto.timingSafeEqual(a,b); }
function protoKey(req){ try{ const h=String(req.headers['sec-websocket-protocol']||''); const t=h.split(',').map(x=>x.trim()).find(x=>x.startsWith('vv-adm-')); return t?Buffer.from(t.slice(7),'hex').toString('utf8'):''; }catch(e){ return ''; } }
wss.on('connection',(ws,req)=>{
  ws.on('error',()=>{}); const early=[], col=b=>{ if(early.length<200) early.push(b); }; ws.on('message',col);
  accReady.then(()=>onConn(ws,req,early,col)).catch(e=>{ console.error('conexao',e&&e.message); try{ ws.close(1011,'erro'); }catch(_){} }); });
async function onConn(ws,req,early,col){
  const q=new URL(req.url,'http://x').searchParams, name=slug(q.get('sala')); let id=String(q.get('id')||'').replace(/[^\w]/g,'').slice(0,24);
  const tok=q.get('tok'); let nick=null, link=0;
  if(tok){ try{ nick=await ACC.valid(tok); }catch(e){ ws.close(1011,'tente de novo'); return; } if(!nick){ ws.close(4002,'sessao invalida'); return; } id=accId(nick); link=await ACC.getLink(nick,name); }
  else if(!ALLOW_GUESTS){ ws.close(4003,'login necessario'); return; }
  let gk=null; if(!nick){ const r0=rooms.get(name), g0=String(q.get('gk')||'').slice(0,40), old0=r0&&id&&r0.peers.get(id); if(!id||ACC_ID818.test(id)||(old0&&(old0.nick||!old0.gk||old0.gk!==g0))) id=newGid818(); gk=old0&&!old0.nick&&old0.gk===g0?g0:crypto.randomBytes(12).toString('hex'); }
  const r=getRoom(name); if(!r||!id){ ws.close(1008,'sala indisponivel'); return; } await ownLoad(r);
  if(name!==PRACA&&!r.owner&&!(META[name]&&META[name].own)){ const kh=khOf(q.get('own')); if(nick||kh){ r.owner={acc:nick?accId(nick):null,kh,nick:nick||null}; if(META[name]){ META[name].own=r.owner; metaDirty=true; saveMeta().catch(()=>{}); } } }
  if(ws.readyState!==1) return;
  if(r.peers.size>=MAX_PEERS&&!r.peers.has(id)){ HEALTH.full++; ws.close(1013,'sala cheia'); return; }
  const old=r.peers.get(id); const hostAt818=old&&r.host===id?old.hostAt:0; if(old){ try{ old.ws.close(nick?4001:1000,'outra sessao'); setTimeout(()=>{ try{ old.ws.terminate(); }catch(e){} },300); }catch(e){} r.peers.delete(id); bcast(r,{t:'leave',peer:id}); }
  { const bn=r.bans&&r.bans.get(id); if(bn&&bn>Date.now()){ ws.close(4012,'removido'); return; } }
  const admin=keyOk898(protoKey(req)); /* Parte 898: a chave de administrador só vale pelo cabeçalho do protocolo (não pelo endereço, que fica em históricos e registros), comparada em tempo constante */ const pe={ws,presence:{},admin,nick,link,tok:RATE,tt:Date.now(),alive:true,gk,joinAt:Date.now(),hostAt:hostAt818||0,ip:clientIp(req)};
  { const kh0=khOf(q.get('own')); pe.dono=isOwner(name,nick?accId(nick):null,kh0); const o=ownObj(name); if(pe.dono&&o&&nick&&(!o.acc||!o.nick)){ o.acc=o.acc||accId(nick); if(o.acc===accId(nick)) o.nick=nick; metaDirty=true; saveMeta().catch(()=>{}); } } r.peers.set(id,pe); HEALTH.conn++; slogAdd(r,{k:'j',by:id,byNick:nick||id.slice(0,6),adm:admin?1:0});
  ownPrune(r); if(r.own&&name!==PRACA&&nick&&link){ if(ownOther(r,pe,link)||(r.own.nl&&!r.own.e[link])) pe.link=link=0; else ownClaim(r,pe,link); }
  sendTo(ws,{t:'welcome',own:ownMsg(r,pe),self:id,gk,since:pe.joinAt,host:r.host||null,nick,link,admin,peers:[...r.peers].filter(([k])=>k!==id).map(([k,v])=>({peer:k,presence:v.presence,nick:v.nick||null}))});
  bcast(r,{t:'join',peer:id,presence:{},nick},id);
  ws.on('pong',()=>{ pe.alive=true; });
  const handle=buf=>{ pe.alive=true; STAT.inn+=buf.length; STAT.msgs++; const now=Date.now(); pe.lastAct896=now; /* Parte 896: hora da última mensagem do jogo (um navegador congelado responde ao ping, mas não manda nada) */ pe.tok=Math.min(RATE*2,pe.tok+(now-pe.tt)/1000*RATE); pe.tt=now; if(pe.tok<1) return; pe.tok--;
    let m; try{ m=JSON.parse(buf.toString()); }catch(e){ return; } if(!m||typeof m.t!=='string') return;
    if(m.t==='e'&&m.topic==='mod'){ modCmd(r,id,pe,m.data); return; }
    if(m.t==='e'&&m.topic==='cg'){ cgCmd(r,id,pe,m.data); return; }
    if(m.t==='e'&&m.topic==='lv'){ lvCmd(r,id,pe,m.data); return; }
    if(m.t==='e'&&m.topic==='fv'){ fvCmd(r,id,pe,m.data); return; }
    if(m.t==='e'&&m.topic==='ls'){ lsCmd(r,id,pe,m.data); return; }
    if(m.t==='e'&&m.topic==='lsr'){ lrCmd(r,id,pe,m.data); return; }
    if(m.t==='e'&&m.topic==='lk'){ linkCmd(r,id,pe,m.data).catch(e=>console.error('vilas amigas',e.message)); return; }
    if(m.t==='e'&&buf.length>E_MAX819&&r.host!==id) return; // Parte 819: recado grande só de quem hospeda
    if(m.t==='e'&&m.topic==='ch'&&m.data&&typeof m.data==='object'&&m.data.n&&r.host!==id) return; // Parte 819: fala de narrador (n) só de quem hospeda
    if(m.t==='e'&&m.topic==='ch'&&m.data&&typeof m.data==='object'&&!m.data.n&&typeof m.data.em==='string'){ if(pe.muteUntil>now) return; if(now-(pe.lastEm||0)<250) return; pe.lastEm=now; } // Parte 819: silenciado não manda emote, e emote tem intervalo
    if(m.t==='e'&&m.topic==='ch'&&m.data&&typeof m.data==='object'&&!m.data.n&&typeof m.data.em!=='string'){ if(pe.muteUntil>now) return; if(now-(pe.lastCh||0)<CH_MIN_MS) return; pe.lastCh=now; if(typeof m.data.t==='string') m.data.t=cleanTxt(m.data.t,120); }
    if(m.t==='e'){ if(typeof m.topic!=='string') return; bcast(r,{t:'m',topic:m.topic.slice(0,16),peer:id,data:m.data},id); }
    else if(m.t==='pi'){ if(typeof m.k==='number') sendTo(ws,{t:'po',k:m.k}); }
    else if(m.t==='pres'){ pe.presence=pres818(r,id,pe,m.p); bcast(r,{t:'pres',peer:id,p:pe.presence},id); const c=pe.presence.c|0; if(pe.nick&&c>0&&c!==pe.link&&!pe.lt) pe.lt=setTimeout(()=>{ pe.lt=null; const k=pe.presence.c|0; if(!k||k===pe.link) return; // Parte 410: só liga o personagem à conta quando ninguém mais na sala está com ele
        for(const [i,o] of r.peers) if(i!==id&&o.presence&&((o.presence.c|0)===k||(o.presence.ci|0)===k)) return; if(name!==PRACA&&ownOther(r,pe,k)) return; pe.link=k; ACC.setLink(pe.nick,name,k).catch(()=>{}); ownClaim(r,pe,k); },1500); }
    else if(m.t==='ds'){ if(typeof m.path!=='string'||!/^[\w/-]{1,40}$/.test(m.path)) return; if(!dsOk819(r,id,m.path)||!canWrite514(r,id,pe,m.path)){ r.denied514=(r.denied514|0)+1; return; } writeDoc(r,m.path,m.data); }
    else if(m.t==='dg'){ if(typeof m.path!=='string'||!/^[\w/-]{1,40}$/.test(m.path)) return; if(!dgOk819(r,id,m.path)){ sendTo(ws,{t:'dr',id:m.id,exists:false,data:null}); return; } readDoc(r,m.path).then(d=>sendTo(ws,{t:'dr',id:m.id,exists:d!=null,data:d})).catch(()=>sendTo(ws,{t:'dr',id:m.id,exists:false,data:null})); } };
  ws.removeListener('message',col); ws.on('message',handle); early.splice(0).forEach(handle);
  ws.on('close',()=>{ if(r.peers.get(id)===pe){ slogAdd(r,{k:'l',by:id,byNick:nick||id.slice(0,6)}); HEALTH.desc++; r.peers.delete(id); if(r.host===id) r.host=null; bcast(r,{t:'leave',peer:id}); } });
}
setInterval(()=>{ wss.clients.forEach(ws=>{ if(ws.isAlive===false) return; }); rooms.forEach(r=>r.peers.forEach(pe=>{ if(!pe.alive){ try{ pe.ws.terminate(); }catch(e){} return; } pe.alive=false; try{ pe.ws.ping(); }catch(e){} })); },20000);
for(const sig of ['SIGINT','SIGTERM']) process.on(sig,()=>{ const t=setTimeout(()=>process.exit(0),6000); (mkDirty?kvSet('vila:mercado',JSON.stringify(MK)).catch(()=>{}):Promise.resolve()).then(()=>lrT?(clearTimeout(lrT),lrT=null,kvSet('vila:lua',JSON.stringify(LR)).catch(()=>{})):null).then(()=>lgT?lgFlush():null).then(()=>Promise.all([...rooms.values()].filter(r=>r.ownT).map(ownFlush))).then(()=>flushAll()).finally(()=>{ clearTimeout(t); process.exit(0); }); });
setInterval(()=>{ flushAll().catch(()=>{}); },60000);
// Parte 897: sala vazia, já gravada, sai da memória depois de EMPTY_MS (volta do disco ou do remoto quando alguém entrar)
const EMPTY_MS897=+process.env.EMPTY_MS||600000;
setInterval(()=>{ const now=Date.now(); for(const [n,r] of rooms){ if(r.peers.size){ r.empty897=0; continue; } if(!r.empty897){ r.empty897=now; continue; }
  if(now-r.empty897<EMPTY_MS897||r.dirty.size||(REMOTE&&r.rdirty.size)||r.timer||r.rtimer||r.ownT) continue; rooms.delete(n); } },Math.min(60000,Math.max(500,EMPTY_MS897/4))).unref();
if(require.main===module) setTimeout(()=>{ try{ gameEnc('br'); gameEnc('gzip'); }catch(e){} },1500); // Parte 507: comprime antes do primeiro visitante
if(require.main===module) srv.listen(PORT,()=>console.log('Vila Viva em http://localhost:'+PORT+' (dados em '+DATA+(REMOTE?', espelhado no armazenamento remoto':'')+')'));
module.exports={srv,flushAll,rooms,bakKeep,looksLoss,bakPack,bakUnpack};
