'use strict';
/* Vila Viva · servidor MMO.
   - Serve o jogo (public/vila-viva.html) com a ponte de rede injetada.
   - /ws: sala em tempo real (retransmite mensagens e presença) e banco simples (o mundo salvo).
   O jogo continua com um jogador "anfitrião" (o mais antigo conectado) que simula o mundo; o servidor
   guarda o mundo no disco, então a vila continua existindo quando todos saem. */
const http=require('http'), fs=require('fs'), path=require('path'), crypto=require('crypto'), {WebSocketServer}=require('ws');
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
const shimSrc=fs.readFileSync(path.join(__dirname,'report.js'),'utf8').replace('__REL__',String(process.env.RENDER_GIT_COMMIT||'dev').slice(0,7))+'\n'+fs.readFileSync(path.join(__dirname,'shim.js'),'utf8');
let htmlCache={m:0,body:null};
function gameHtml(){ const st=fs.statSync(GAME); if(!htmlCache.body||st.mtimeMs!==htmlCache.m){ let h=fs.readFileSync(GAME,'utf8');
    if(!/<!doctype/i.test(h)) h='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>*,*::before,*::after{box-sizing:border-box}body{margin:0}</style><script>'+shimSrc+'</script></head><body>'+h+'</body></html>';
    else h=h.replace(/<head[^>]*>/i,m=>m+'<script>'+shimSrc+'</script>');
    htmlCache={m:st.mtimeMs,body:h}; } return htmlCache.body; }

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
function writeDoc(r,p,data){ if(r.deleted) return; if(p==='world/state') noteMeta(r,data); r.docs.set(p,data); r.dirty.add(p); r.rdirty.add(p); if(!r.timer) r.timer=setTimeout(()=>flush(r),1500); if(REMOTE&&!r.rtimer) r.rtimer=setTimeout(()=>flushRemote(r),REMOTE_MS); }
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
async function bakSave(r,d){ const ps=[...r.docs.keys()].filter(p=>p.startsWith('world/')&&r.docs.get(p)!=null); const idx=await bakIndex(r);
  for(const p of ps) await rcmd(['SET',bakKey(r,d,p),JSON.stringify(r.docs.get(p))]);
  idx.push({d,ps,at:Date.now()}); while(idx.length>BAK_DAYS+3){ const old=idx.shift(); for(const p of old.ps){ try{ await rcmd(['DEL',bakKey(r,old.d,p)]); }catch(e){} } }
  await rcmd(['SET',bakIdxKey(r),JSON.stringify(idx)]); }
async function backupRoom(r){ if(!REMOTE||r.bakBusy) return; const st=r.docs.get('world/state');
  if(!st||typeof st!=='object'||!Array.isArray(st.ents)||!st.ents.length) return;
  r.bakBusy=true; try{ const d=dayStamp(), idx=await bakIndex(r); if(idx.some(e=>e.d===d)) return; await bakSave(r,d); r.lastBackup=Date.now(); console.log('backup do mundo',r.name,d); } finally{ r.bakBusy=false; } }
const adminOk=req=>{ const k=String(req.headers['x-admin-key']||''); if(!ADMIN_KEY||k.length!==ADMIN_KEY.length) return false; return crypto.timingSafeEqual(Buffer.from(k),Buffer.from(ADMIN_KEY)); };
async function restoreRoom(r,d){ if(r.peers.size) return {code:409,err:'A sala tem jogadores. Peça que saiam antes de restaurar.'};
  const idx=await bakIndex(r), e=idx.find(x=>x.d===d); if(!e) return {code:404,err:'Backup não encontrado.'};
  const docs={}; for(const p of e.ps){ const t=await rcmd(['GET',bakKey(r,d,p)]); if(t==null) return {code:500,err:'Backup incompleto: '+p}; try{ docs[p]=JSON.parse(t); }catch(x){ return {code:500,err:'Backup ilegível: '+p}; } }
  for(const p of e.ps) await readDoc(r,p);
  await bakSave(r,'antes-'+Date.now()); // cópia do estado atual, para desfazer a restauração
  for(const p of e.ps){ await rcmd(['SET',rkey(r,p),JSON.stringify(docs[p])]); r.docs.set(p,docs[p]); try{ const f=roomFile(r,p), tmp=f+'.tmp'; fs.writeFileSync(tmp,JSON.stringify(docs[p])); fs.renameSync(tmp,f); }catch(x){} }
  r.dirty.clear(); r.rdirty.clear(); if(docs['world/state']) noteMeta(r,docs['world/state']);
  return {code:200,ok:true,dia:d,docs:e.ps}; }
// ---- chave/valor (contas, segredo, índice de salas): Upstash se houver, senão disco ----
const kvFile=k=>path.join(DATA,'kv__'+crypto.createHash('sha1').update(k).digest('hex').slice(0,20)+'.json');
async function kvGet(k){ if(REMOTE){ try{ const v=await rcmd(['GET',k]); if(v!=null) return v; }catch(e){ console.error('kv leitura falhou',e.message); } } try{ return fs.readFileSync(kvFile(k),'utf8'); }catch(e){ return null; } }
async function kvSet(k,v){ try{ fs.writeFileSync(kvFile(k),v); }catch(e){} if(REMOTE){ try{ await rcmd(['SET',k,v]); }catch(e){ console.error('kv gravação falhou',e.message); } } }
let ACC=null, SECRET='';
const accReady=(async()=>{ SECRET=process.env.SESSION_SECRET||await kvGet('vila:secret'); if(!SECRET){ SECRET=crypto.randomBytes(32).toString('hex'); await kvSet('vila:secret',SECRET); }
  ACC=createAccounts({kvGet,kvSet,secret:SECRET}); try{ const t=await kvGet('vila:rooms'); if(t) Object.assign(META,JSON.parse(t)); }catch(e){} })();
const META={}; let metaDirty=false, metaT=null;
// notícias de outras vilas (Parte 101): os marcos mais recentes de cada sala, só texto limpo
const cleanNews=t=>String(t==null?'':t).replace(/<[^>]*>/g,'').replace(/(https?:\/\/|www\.)\S+/gi,'[link]').replace(/\s+/g,' ').trim().slice(0,140);
function newsOf(d){ const M=Array.isArray(d.marcos)?d.marcos:[]; return M.slice(-4).map(m=>({d:Math.max(0,(m&&m.d)|0),t:cleanNews(m&&m.txt)})).filter(x=>x.t); }
function noticias(exceto){ return Object.entries(META).filter(([n,m])=>n!==exceto&&m&&Array.isArray(m.nw)&&m.nw.length).map(([n,m])=>({sala:n,vila:m.vn||n,dia:m.dia||0,era:m.era||0,pop:m.pop||0,itens:m.nw.slice(-4),em:m.at||0})).sort((a,b)=>b.em-a.em).slice(0,12); }
function noteMeta(r,d){ if(!d||typeof d!=='object') return; const own=(META[r.name]&&META[r.name].own)||r.owner||null; META[r.name]={own,vn:String(d.name||'').slice(0,40),dia:d.day|0,era:d.era|0,pop:Array.isArray(d.ents)?d.ents.length:0,joy:d.joy|0,nw:newsOf(d),at:Date.now()}; metaDirty=true; if(!metaT) metaT=setTimeout(saveMeta,45000); }
async function saveMeta(){ metaT=null; if(!metaDirty) return; metaDirty=false; try{ await kvSet('vila:rooms',JSON.stringify(META)); }catch(e){ metaDirty=true; } }
const roomCount=()=>new Set([...rooms.keys(),...Object.keys(META)]).size;
const accId=nick=>'a'+crypto.createHash('sha1').update(nick.toLowerCase()).digest('hex').slice(0,12);
function charOf(r,c){ const st=r.docs.get('world/state'); const e=st&&Array.isArray(st.ents)?st.ents.find(x=>x.id===c):null; return e?{nome:e.name,prof:e.prof}:null; }
function isOwner(n,acc,kh){ const o=(META[n]&&META[n].own)||(rooms.get(n)&&rooms.get(n).owner); if(!o) return false; return !!((acc&&o.acc===acc)||(kh&&o.kh===kh)); }
// ---- cargos: dono e ajudantes (Parte 146) ----
const ownObj=n=>(META[n]&&META[n].own)||(rooms.get(n)&&rooms.get(n).owner)||null;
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
function listaSalas(acc,kh){ const names=new Set([...Object.keys(META),...rooms.keys()]); const out=[];
  names.forEach(n=>{ const r=rooms.get(n), m=META[n]||{}; const on=[]; if(r) r.peers.forEach(pe=>{ if(pe.nick){ const ch=charOf(r,pe.presence&&pe.presence.c); on.push({nick:pe.nick,pers:ch?ch.nome:null,prof:ch?ch.prof:null}); } });
    out.push({meu:isOwner(n,acc,kh)||undefined,am:partnersOf(n),sala:n,vila:m.vn||null,dia:m.dia||0,era:m.era||0,pop:m.pop||0,joy:m.joy||0,online:r?r.peers.size:0,jogadores:on,em:m.at||0}); });
  out.sort((a,b)=>b.online-a.online||b.em-a.em); return out; }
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
async function linkCmd(r,id,pe,d){ if(!d||typeof d!=='object') return; await linksReady; const me=r.name, now=Date.now(), okUser=podeDecidir(me,pe), sl=x=>String(x||'').toLowerCase().replace(/[^\w-]/g,'').slice(0,32);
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
    const L=await readDoc(tr,'mail/caravanas'), arr=Array.isArray(L)?L.slice(-19):[]; arr.push({de:me,vila:vnOf(me),bens,at:now}); writeDoc(tr,'mail/caravanas',arr);
    lkSend(pe.ws,{k:'carok',to,vila:vnOf(to),bens}); lkBroadcast(to,{k:'avisa'}); return; }
  if(d.k==='pega'){ const L=await readDoc(r,'mail/caravanas'); if(Array.isArray(L)&&L.length){ writeDoc(r,'mail/caravanas',[]); lkSend(pe.ws,{k:'chegou',lista:L}); } return; }
}
async function deleteRoom(n){ const r=rooms.get(n);
  if(r){ if(r.timer){ clearTimeout(r.timer); r.timer=null; } if(r.rtimer){ clearTimeout(r.rtimer); r.rtimer=null; } r.dirty.clear(); r.rdirty.clear(); r.deleted=true; for(const [,pe] of r.peers){ try{ pe.ws.close(4040,'vila excluida'); }catch(e){} } rooms.delete(n); }
  try{ for(const f of fs.readdirSync(DATA)){ if(f.startsWith(n+'__')&&f[n.length+2]!=='_'){ try{ fs.unlinkSync(path.join(DATA,f)); }catch(e){} } } }catch(e){}
  if(REMOTE){ try{ let cur='0', keys=[]; for(let i=0;i<50;i++){ const rs=await rcmd(['SCAN',cur,'MATCH','vila:'+n+':*','COUNT','200']); cur=String(rs[0]); keys=keys.concat(rs[1]||[]); if(cur==='0') break; } for(let i=0;i<keys.length;i+=50) await rcmd(['DEL',...keys.slice(i,i+50)]); }catch(e){ console.error('excluir remoto falhou',e.message); } }
  delete META[n]; metaDirty=true; await saveMeta();
  LINKS.pares=LINKS.pares.filter(p=>p[0]!==n&&p[1]!==n); LINKS.conv=LINKS.conv.filter(c=>c.de!==n&&c.para!==n); saveLinks(); }
function sendTo(ws,o){ if(ws.readyState===1){ try{ ws.send(JSON.stringify(o)); }catch(e){} } }
const STAT={out:0,inn:0,msgs:0};
function bcast(r,o,except){ const s=JSON.stringify(o); r.peers.forEach((pe,id)=>{ if(id!==except&&pe.ws.readyState===1){ STAT.out+=s.length; try{ pe.ws.send(s); }catch(e){} } }); }

// ---- http ----
const ALLOW_GUESTS=process.env.ALLOW_GUESTS!=='0';
const clientIp=req=>String((req.headers['x-forwarded-for']||'').split(',')[0]||req.socket.remoteAddress||'?').trim();
function jsonRes(res,code,o){ res.writeHead(code,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}); res.end(JSON.stringify(o)); }
function readBody(req){ return new Promise((ok,no)=>{ let b=''; req.on('data',d=>{ b+=d; if(b.length>4096){ req.destroy(); no(new Error('grande')); } }); req.on('end',()=>{ try{ ok(JSON.parse(b||'{}')); }catch(e){ no(e); } }); req.on('error',no); }); }
async function api(req,res,u){
  await accReady;
  if(u==='/api/noticias'&&req.method==='GET'){ const ex=String(new URL(req.url,'http://x').searchParams.get('exceto')||'').toLowerCase().replace(/[^\w-]/g,'').slice(0,32); return jsonRes(res,200,{noticias:noticias(ex)}); }
  if(u==='/api/salas'&&req.method==='GET'){ const q=new URL(req.url,'http://x').searchParams, nk=q.get('tok')?ACC.verify(q.get('tok')):null; return jsonRes(res,200,{salas:listaSalas(nk?accId(nk):null,khOf(q.get('own'))),max:MAX_ROOMS,limite:MAX_PEERS,visitante:ALLOW_GUESTS}); }
  if(u==='/api/eu'&&req.method==='GET'){ const tok=new URL(req.url,'http://x').searchParams.get('tok'); const nick=ACC.verify(tok); return nick&&await ACC.exists(nick)?jsonRes(res,200,{nick}):jsonRes(res,401,{err:'Sessão inválida.'}); }
  if((u==='/api/registrar'||u==='/api/entrar')&&req.method==='POST'){ let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); }
    const r=u==='/api/registrar'?await ACC.register(b.nick,b.senha,clientIp(req)):await ACC.login(b.nick,b.senha,clientIp(req)); return r.err?jsonRes(res,r.code||400,{err:r.err}):jsonRes(res,200,{nick:r.nick,tok:r.tok}); }
  if(u==='/api/sala/excluir'&&req.method==='POST'){ let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); }
    const n=slug(b.sala), nk=b.tok?ACC.verify(b.tok):null, acc=nk?accId(nk):null, kh=khOf(b.own), adm=adminOk(req);
    if(!(n in META)&&!rooms.has(n)) return jsonRes(res,404,{err:'Essa vila não existe mais.'});
    if(!adm&&!isOwner(n,acc,kh)) return jsonRes(res,403,{err:'Só quem criou a vila pode excluir.'});
    if(String(b.confirma||'')!==n) return jsonRes(res,400,{err:'Confirme digitando o nome da sala.'});
    await deleteRoom(n); return jsonRes(res,200,{ok:true}); }
  if(u.startsWith('/api/admin/')){ if(!adminOk(req)) return jsonRes(res,403,{err:'Proibido.'}); if(u==='/api/admin/saude'&&req.method==='GET') return jsonRes(res,200,statusInfo(true)); if(!REMOTE) return jsonRes(res,501,{err:'Sem armazenamento remoto.'});
    if(u==='/api/admin/backups'&&req.method==='GET'){ const out={}; for(const n of new Set([...rooms.keys(),...Object.keys(META)])){ const r=getRoom(n); if(!r) continue; try{ out[n]=(await bakIndex(r)).map(e=>({dia:e.d,docs:e.ps.length,em:e.at})); }catch(e){ out[n]='erro'; } } return jsonRes(res,200,{backups:out}); }
    if(u==='/api/admin/backup'&&req.method==='POST'){ let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); } const r=rooms.get(b.sala); if(!r||!r.docs.get('world/state')) return jsonRes(res,404,{err:'Sala não carregada.'}); await bakSave(r,'manual-'+Date.now()); return jsonRes(res,200,{ok:true}); }
    if(u==='/api/admin/restaurar'&&req.method==='POST'){ let b; try{ b=await readBody(req); }catch(e){ return jsonRes(res,400,{err:'Pedido inválido.'}); } const r=getRoom(String(b.sala||'')); if(!r) return jsonRes(res,404,{err:'Sala desconhecida.'}); const o=await restoreRoom(r,String(b.dia||'')); return jsonRes(res,o.code,o); } }
  jsonRes(res,404,{err:'nao encontrado'}); }
function statusInfo(adm){ const now=Date.now(), ago=t=>t?Math.round((now-t)/1000):null, rooms_={}; let players=0, alerts=[];
  rooms.forEach((r,n)=>{ const st=r.docs.get('world/state'); players+=r.peers.size;
    rooms_[n]={jogadores:r.peers.size,populacao:st&&Array.isArray(st.ents)?st.ents.length:null,salvoLocalHa:ago(r.lastLocal),salvoRemotoHa:ago(r.lastRemote),falhasRemoto:r.remoteFails||0,falhasLocal:r.localFails||0,pendente:r.rdirty.size+r.dirty.size,backupHa:ago(r.lastBackup)};
    if(r.remoteFails>=2) alerts.push('Sala '+n+': salvamento remoto falhando ('+r.remoteFails+'x seguidas).'); if(r.localFails) alerts.push('Sala '+n+': falha ao gravar no disco.');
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
    if(u==='/'||u==='/index.html'||u==='/vila-viva.html'){ const b=gameHtml(); res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}); return res.end(b); }
    if(u==='/health'){ res.writeHead(200,{'content-type':'text/plain'}); return res.end('ok'); }
    if(u.startsWith('/api/')&&u!=='/api/status'){ api(req,res,u).catch(e=>{ console.error('api',e.message); try{ jsonRes(res,500,{err:'Erro no servidor.'}); }catch(x){} }); return; }
    if(u==='/api/status'){ res.writeHead(200,{'content-type':'application/json','cache-control':'no-store'}); return res.end(JSON.stringify(statusInfo(false))); }
    if(u==='/status'){ res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}); return res.end(STATUS_HTML); }
  }catch(e){ res.writeHead(500); return res.end('erro'); }
  res.writeHead(404); res.end('nao encontrado'); });
const wss=new WebSocketServer({server:srv,path:'/ws',maxPayload:MAX_DOC,perMessageDeflate:{threshold:512}});
// Parte 103: a chave de moderador pode vir no cabeçalho de protocolo (fora do endereço e do histórico)
function protoKey(req){ try{ const h=String(req.headers['sec-websocket-protocol']||''); const t=h.split(',').map(x=>x.trim()).find(x=>x.startsWith('vv-adm-')); return t?Buffer.from(t.slice(7),'hex').toString('utf8'):''; }catch(e){ return ''; } }
wss.on('connection',(ws,req)=>{
  ws.on('error',()=>{}); const early=[], col=b=>{ if(early.length<200) early.push(b); }; ws.on('message',col);
  accReady.then(()=>onConn(ws,req,early,col)).catch(()=>{ try{ ws.close(1011,'erro'); }catch(e){} }); });
async function onConn(ws,req,early,col){
  const q=new URL(req.url,'http://x').searchParams, name=slug(q.get('sala')); let id=String(q.get('id')||'').replace(/[^\w]/g,'').slice(0,24);
  const tok=q.get('tok'); let nick=null, link=0;
  if(tok){ nick=ACC.verify(tok); if(!nick||!(await ACC.exists(nick))){ ws.close(4002,'sessao invalida'); return; } id=accId(nick); link=await ACC.getLink(nick,name); }
  else if(!ALLOW_GUESTS){ ws.close(4003,'login necessario'); return; }
  const r=getRoom(name); if(!r||!id){ ws.close(1008,'sala indisponivel'); return; }
  if(!r.owner&&!(META[name]&&META[name].own)){ const kh=khOf(q.get('own')); if(nick||kh){ r.owner={acc:nick?accId(nick):null,kh,nick:nick||null}; if(META[name]){ META[name].own=r.owner; metaDirty=true; saveMeta().catch(()=>{}); } } }
  if(ws.readyState!==1) return;
  if(r.peers.size>=MAX_PEERS&&!r.peers.has(id)){ HEALTH.full++; ws.close(1013,'sala cheia'); return; }
  const old=r.peers.get(id); if(old){ try{ old.ws.close(nick?4001:1000,'outra sessao'); setTimeout(()=>{ try{ old.ws.terminate(); }catch(e){} },300); }catch(e){} r.peers.delete(id); bcast(r,{t:'leave',peer:id}); }
  { const bn=r.bans&&r.bans.get(id); if(bn&&bn>Date.now()){ ws.close(4012,'removido'); return; } }
  const admin=!!ADMIN_KEY&&(q.get('admin')===ADMIN_KEY||protoKey(req)===ADMIN_KEY); const pe={ws,presence:{},admin,nick,link,tok:RATE,tt:Date.now(),alive:true};
  { const kh0=khOf(q.get('own')); pe.dono=isOwner(name,nick?accId(nick):null,kh0); const o=ownObj(name); if(pe.dono&&o&&nick&&(!o.acc||!o.nick)){ o.acc=o.acc||accId(nick); if(o.acc===accId(nick)) o.nick=nick; metaDirty=true; saveMeta().catch(()=>{}); } } r.peers.set(id,pe); HEALTH.conn++; slogAdd(r,{k:'j',by:id,byNick:nick||id.slice(0,6),adm:admin?1:0});
  sendTo(ws,{t:'welcome',self:id,nick,link,admin,peers:[...r.peers].filter(([k])=>k!==id).map(([k,v])=>({peer:k,presence:v.presence,nick:v.nick||null}))});
  bcast(r,{t:'join',peer:id,presence:{},nick},id);
  ws.on('pong',()=>{ pe.alive=true; });
  const handle=buf=>{ pe.alive=true; STAT.inn+=buf.length; STAT.msgs++; const now=Date.now(); pe.tok=Math.min(RATE*2,pe.tok+(now-pe.tt)/1000*RATE); pe.tt=now; if(pe.tok<1) return; pe.tok--;
    let m; try{ m=JSON.parse(buf.toString()); }catch(e){ return; } if(!m||typeof m.t!=='string') return;
    if(m.t==='e'&&m.topic==='mod'){ modCmd(r,id,pe,m.data); return; }
    if(m.t==='e'&&m.topic==='cg'){ cgCmd(r,id,pe,m.data); return; }
    if(m.t==='e'&&m.topic==='lk'){ linkCmd(r,id,pe,m.data).catch(e=>console.error('vilas amigas',e.message)); return; }
    if(m.t==='e'&&m.topic==='ch'&&m.data&&typeof m.data==='object'&&!m.data.n&&typeof m.data.em!=='string'){ if(pe.muteUntil>now) return; if(now-(pe.lastCh||0)<CH_MIN_MS) return; pe.lastCh=now; if(typeof m.data.t==='string') m.data.t=cleanTxt(m.data.t,120); }
    if(m.t==='e'){ if(typeof m.topic!=='string') return; bcast(r,{t:'m',topic:m.topic.slice(0,16),peer:id,data:m.data},id); }
    else if(m.t==='pi'){ if(typeof m.k==='number') sendTo(ws,{t:'po',k:m.k}); }
    else if(m.t==='pres'){ pe.presence=(m.p&&typeof m.p==='object')?m.p:{}; bcast(r,{t:'pres',peer:id,p:pe.presence},id); const c=pe.presence.c|0; if(pe.nick&&c>0&&c!==pe.link){ pe.link=c; ACC.setLink(pe.nick,name,c).catch(()=>{}); } }
    else if(m.t==='ds'){ if(typeof m.path!=='string'||!/^[\w/-]{1,40}$/.test(m.path)) return; writeDoc(r,m.path,m.data); }
    else if(m.t==='dg'){ if(typeof m.path!=='string'||!/^[\w/-]{1,40}$/.test(m.path)) return; readDoc(r,m.path).then(d=>sendTo(ws,{t:'dr',id:m.id,exists:d!=null,data:d})).catch(()=>sendTo(ws,{t:'dr',id:m.id,exists:false,data:null})); } };
  ws.removeListener('message',col); ws.on('message',handle); early.splice(0).forEach(handle);
  ws.on('close',()=>{ if(r.peers.get(id)===pe){ slogAdd(r,{k:'l',by:id,byNick:nick||id.slice(0,6)}); HEALTH.desc++; r.peers.delete(id); bcast(r,{t:'leave',peer:id}); } });
}
setInterval(()=>{ wss.clients.forEach(ws=>{ if(ws.isAlive===false) return; }); rooms.forEach(r=>r.peers.forEach(pe=>{ if(!pe.alive){ try{ pe.ws.terminate(); }catch(e){} return; } pe.alive=false; try{ pe.ws.ping(); }catch(e){} })); },20000);
for(const sig of ['SIGINT','SIGTERM']) process.on(sig,()=>{ const t=setTimeout(()=>process.exit(0),6000); flushAll().finally(()=>{ clearTimeout(t); process.exit(0); }); });
setInterval(()=>{ flushAll().catch(()=>{}); },60000);
if(require.main===module) srv.listen(PORT,()=>console.log('Vila Viva em http://localhost:'+PORT+' (dados em '+DATA+(REMOTE?', espelhado no armazenamento remoto':'')+')'));
module.exports={srv,flushAll,rooms};
