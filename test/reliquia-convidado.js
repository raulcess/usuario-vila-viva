const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3944, SALA='tt'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/tt'+Date.now()}),stdio:'ignore'});
(async()=>{ await sleep(1500); const b=await chromium.launch(); const P=[];
 for(let i=0;i<2;i++){ const c=await b.newContext({viewport:{width:700,height:450}}); const pg=await c.newPage(); pg.on('pageerror',e=>console.log(i,'ERR',e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"snd":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(3000); for(let w=0;w<60;w++){ if(["guest","host"].includes(await pg.evaluate(()=>window.__vila.role))) break; await sleep(500); } await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),'R'+i); await sleep(1200); await pg.evaluate(()=>{ setInterval(()=>document.dispatchEvent(new KeyboardEvent('keydown',{key:'Shift'})),700); }); P.push(pg); }
 const H=P[0]; await sleep(3000);
 for(const k of ['javali','sapo','arvore_viva']){ const id=await H.evaluate(k=>{ const a=window.__vila.spawnMon(k,true); return a&&a.id; },k); await sleep(2500);
  const g=await P[1].evaluate(id=>{ const V=window.__vila,S=V.S,a=S.animals.find(o=>o.id===id); return a?{k:a.kind,boss:a.boss,disg:a.disg,hp:a.hp}:null; },id);
  await H.evaluate(()=>{ window.__r0=Math.random; Math.random=()=>0.01; }); await P[1].evaluate(id=>{ const V=window.__vila,S=V.S,a=S.animals.find(o=>o.id===id); if(!a) return; a.hp=.1; V.u197.hit(id); },id); await sleep(2500); await H.evaluate(()=>{ Math.random=window.__r0; });
  const h=await H.evaluate(id=>{ const S=window.__vila.S,a=S.animals.find(o=>o.id===id); return a?{hp:a.hp,disg:a.disg}:'morto'; },id); console.log(k,'guest vê',JSON.stringify(g),'host depois',JSON.stringify(h)); }
 await sleep(12000); console.log('mf', await H.evaluate(()=>JSON.stringify(window.__vila.S.mf211)));
 await b.close(); srv.kill(); })();
