'use strict';
/* Vila Viva · servidor MMO.
   - Serve o jogo (public/vila-viva.html) com a ponte de rede injetada.
   - /ws: sala em tempo real (retransmite mensagens e presença) e banco simples (o mundo salvo).
   O jogo continua com um jogador "anfitrião" (o mais antigo conectado) que simula o mundo; o servidor
   guarda o mundo no disco, então a vila continua existindo quando todos saem. */
const http=require('http'), fs=require('fs'), path=require('path'), {WebSocketServer}=require('ws');
const PORT=+process.env.PORT||3000;
const DATA=process.env.DATA_DIR||path.join(__dirname,'data');
const GAME=process.env.GAME_FILE||path.join(__dirname,'public','vila-viva.html');
const ADMIN_KEY=process.env.ADMIN_KEY||'';
const MAX_PEERS=+process.env.MAX_PEERS||40, MAX_ROOMS=+process.env.MAX_ROOMS||20, MAX_DOC=8*1024*1024, RATE=+process.env.RATE||150;
fs.mkdirSync(DATA,{recursive:true});
const shimSrc=fs.readFileSync(path.join(__dirname,'shim.js'),'utf8');
let htmlCache={m:0,body:null};
function gameHtml(){ const st=fs.statSync(GAME); if(!htmlCache.body||st.mtimeMs!==htmlCache.m){ let h=fs.readFileSync(GAME,'utf8');
    if(!/<!doctype/i.test(h)) h='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>*,*::before,*::after{box-sizing:border-box}body{margin:0}</style><script>'+shimSrc+'</script></head><body>'+h+'</body></html>';
    else h=h.replace(/<head[^>]*>/i,m=>m+'<script>'+shimSrc+'</script>');
    htmlCache={m:st.mtimeMs,body:h}; } return htmlCache.body; }

// ---- salas ----
const rooms=new Map(); // nome -> {name, peers:Map, docs:Map, dirty:Set, timer}
const slug=s=>String(s||'vila').replace(/[^\w-]/g,'').slice(0,32)||'vila';
function roomFile(r,p){ return path.join(DATA,r.name+'__'+p.replace(/[^\w-]/g,'_')+'.json'); }
function getRoom(name){ let r=rooms.get(name); if(r) return r; if(rooms.size>=MAX_ROOMS) return null;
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
function writeDoc(r,p,data){ r.docs.set(p,data); r.dirty.add(p); r.rdirty.add(p); if(!r.timer) r.timer=setTimeout(()=>flush(r),1500); if(REMOTE&&!r.rtimer) r.rtimer=setTimeout(()=>flushRemote(r),REMOTE_MS); }
function flush(r){ r.timer=null; for(const p of r.dirty){ const f=roomFile(r,p), tmp=f+'.tmp'; try{ fs.writeFileSync(tmp,JSON.stringify(r.docs.get(p))); fs.renameSync(tmp,f); }catch(e){ console.error('falha ao salvar',p,e.message); } } r.dirty.clear(); }
async function flushRemote(r){ r.rtimer=null; if(!REMOTE) return; const ps=[...r.rdirty]; r.rdirty.clear();
  for(const p of ps){ try{ await rcmd(['SET',rkey(r,p),JSON.stringify(r.docs.get(p))]); }catch(e){ console.error('salvar remoto falhou',p,e.message); r.rdirty.add(p); } }
  if(r.rdirty.size&&!r.rtimer) r.rtimer=setTimeout(()=>flushRemote(r),Math.min(REMOTE_MS,15000)); }
async function flushAll(){ rooms.forEach(flush); if(REMOTE){ for(const r of rooms.values()){ if(r.rtimer){ clearTimeout(r.rtimer); r.rtimer=null; } await flushRemote(r); } } }
function sendTo(ws,o){ if(ws.readyState===1){ try{ ws.send(JSON.stringify(o)); }catch(e){} } }
const STAT={out:0,inn:0,msgs:0};
function bcast(r,o,except){ const s=JSON.stringify(o); r.peers.forEach((pe,id)=>{ if(id!==except&&pe.ws.readyState===1){ STAT.out+=s.length; try{ pe.ws.send(s); }catch(e){} } }); }

// ---- http ----
const srv=http.createServer((req,res)=>{ const u=req.url.split('?')[0];
  try{
    if(u==='/'||u==='/index.html'||u==='/vila-viva.html'){ const b=gameHtml(); res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}); return res.end(b); }
    if(u==='/health'){ res.writeHead(200,{'content-type':'text/plain'}); return res.end('ok'); }
    if(u==='/api/status'){ const o={}; rooms.forEach((r,n)=>o[n]=r.peers.size); res.writeHead(200,{'content-type':'application/json'}); return res.end(JSON.stringify({rooms:o,maxPeers:MAX_PEERS,stat:STAT})); }
  }catch(e){ res.writeHead(500); return res.end('erro'); }
  res.writeHead(404); res.end('nao encontrado'); });
const wss=new WebSocketServer({server:srv,path:'/ws',maxPayload:MAX_DOC,perMessageDeflate:{threshold:512}});
wss.on('connection',(ws,req)=>{
  const q=new URL(req.url,'http://x').searchParams, name=slug(q.get('sala')); let id=String(q.get('id')||'').replace(/[^\w]/g,'').slice(0,24);
  const r=getRoom(name); if(!r||!id){ ws.close(1008,'sala indisponivel'); return; }
  if(r.peers.size>=MAX_PEERS&&!r.peers.has(id)){ ws.close(1013,'sala cheia'); return; }
  const old=r.peers.get(id); if(old){ try{ old.ws.terminate(); }catch(e){} r.peers.delete(id); bcast(r,{t:'leave',peer:id}); }
  const admin=!!ADMIN_KEY&&q.get('admin')===ADMIN_KEY; const pe={ws,presence:{},admin,tok:RATE,tt:Date.now(),alive:true}; r.peers.set(id,pe);
  sendTo(ws,{t:'welcome',admin,peers:[...r.peers].filter(([k])=>k!==id).map(([k,v])=>({peer:k,presence:v.presence}))});
  bcast(r,{t:'join',peer:id,presence:{}},id);
  ws.on('pong',()=>{ pe.alive=true; });
  ws.on('message',buf=>{ pe.alive=true; STAT.inn+=buf.length; STAT.msgs++; const now=Date.now(); pe.tok=Math.min(RATE*2,pe.tok+(now-pe.tt)/1000*RATE); pe.tt=now; if(pe.tok<1) return; pe.tok--;
    let m; try{ m=JSON.parse(buf.toString()); }catch(e){ return; } if(!m||typeof m.t!=='string') return;
    if(m.t==='e'){ if(typeof m.topic!=='string') return; bcast(r,{t:'m',topic:m.topic.slice(0,16),peer:id,data:m.data},id); }
    else if(m.t==='pres'){ pe.presence=(m.p&&typeof m.p==='object')?m.p:{}; bcast(r,{t:'pres',peer:id,p:pe.presence},id); }
    else if(m.t==='ds'){ if(typeof m.path!=='string'||!/^[\w/-]{1,40}$/.test(m.path)) return; writeDoc(r,m.path,m.data); }
    else if(m.t==='dg'){ if(typeof m.path!=='string'||!/^[\w/-]{1,40}$/.test(m.path)) return; readDoc(r,m.path).then(d=>sendTo(ws,{t:'dr',id:m.id,exists:d!=null,data:d})).catch(()=>sendTo(ws,{t:'dr',id:m.id,exists:false,data:null})); } });
  ws.on('close',()=>{ if(r.peers.get(id)===pe){ r.peers.delete(id); bcast(r,{t:'leave',peer:id}); } });
  ws.on('error',()=>{});
});
setInterval(()=>{ wss.clients.forEach(ws=>{ if(ws.isAlive===false) return; }); rooms.forEach(r=>r.peers.forEach(pe=>{ if(!pe.alive){ try{ pe.ws.terminate(); }catch(e){} return; } pe.alive=false; try{ pe.ws.ping(); }catch(e){} })); },20000);
for(const sig of ['SIGINT','SIGTERM']) process.on(sig,()=>{ const t=setTimeout(()=>process.exit(0),6000); flushAll().finally(()=>{ clearTimeout(t); process.exit(0); }); });
setInterval(()=>{ flushAll().catch(()=>{}); },60000);
if(require.main===module) srv.listen(PORT,()=>console.log('Vila Viva em http://localhost:'+PORT+' (dados em '+DATA+(REMOTE?', espelhado no armazenamento remoto':'')+')'));
module.exports={srv,flushAll,rooms};
