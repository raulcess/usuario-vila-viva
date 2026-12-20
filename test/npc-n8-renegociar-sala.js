const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3982, SALA='rn'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/rn'+Date.now()}),stdio:'ignore'});
(async()=>{ await sleep(1500); const b=await chromium.launch(); const P=[];
 for(let i=0;i<2;i++){ const c=await b.newContext(); const pg=await c.newPage(); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"snd":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(3000); for(let w=0;w<40;w++){ if(['guest','host'].includes(await pg.evaluate(()=>window.__vila.role))) break; await sleep(500); } await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),'R'+i); await sleep(1500); P.push(pg); }
 setInterval(()=>P.forEach(p=>p.keyboard.press('Shift').catch(()=>{})),3000);
 const gid=await P[1].evaluate(()=>window.__vila.S.ctrl);
 const u0=await P[0].evaluate(gid=>{ const S=window.__vila.S; const e=S.ents.find(o=>o.age>=18&&o.id!==S.ctrl&&o.id!==gid); S.reqs=[{id:9501,eid:e.id,k:'traz',res:'pedra',n:3,why:'x',m:5,until:(S.day|0)+1,pm:{by:gid,d:S.day|0}}]; return S.reqs[0].until; },gid);
 await sleep(4000);
 await P[1].evaluate(()=>{ const d=document.createElement('div'); d.innerHTML='<button data-rn234="9501" id="rnb">x</button>'; document.body.appendChild(d); document.getElementById('rnb').click(); });
 await sleep(5000); const h=await P[0].evaluate(()=>{ const r=window.__vila.S.reqs.find(x=>x.id===9501); return r&&{until:r.until,rn:r.pm&&r.pm.rn}; }); const g=await P[1].evaluate(()=>{ const r=window.__vila.S.reqs.find(x=>x.id===9501); return r&&{until:r.until,rn:r.pm&&r.pm.rn}; });
 console.log(h&&h.until===u0+2&&h.rn===1&&g&&g.until===u0+2?'OK convidado renegocia e o anfitrião aplica uma vez':'FALHA '+JSON.stringify({u0,h,g})); await b.close(); srv.kill(); process.exit(0); })();
