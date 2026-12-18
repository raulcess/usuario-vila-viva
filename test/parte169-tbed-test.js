const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3802, SALA='bd'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/bd'+Date.now()}),stdio:'ignore'});
(async()=>{ await sleep(1500); const b=await chromium.launch(); const mk=async(nm,i)=>{ const c=await b.newContext(); const pg=await c.newPage(); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(a=>window.__vila.born({name:a[0],fem:!!a[1],hair:'#222',skin:'#c68642',prof:'lenhador'}),[nm,i]); await sleep(2500); return pg; };
 const h=await mk('Host',0), g=await mk('Guest',1); await sleep(2000);
 await h.evaluate(()=>window.__vila.u169.setHour(22)); await sleep(3000); const before=await h.evaluate(()=>window.__vila.u169.bedPl(901,3,2));
 await g.evaluate(()=>window.__vila.u169.sleepTest(901,3,2)); await sleep(2500);
 const after=await h.evaluate(()=>window.__vila.u169.bedPl(901,3,2)); console.log(JSON.stringify(await h.evaluate(()=>{ const N=window.__vila.u169.net(); return N&&N.room?N.room.peers().map(p=>({k:p.kind,st:p.sameTab,pr:p.presence})):'sem room'; }))); const other=await h.evaluate(()=>window.__vila.u169.bedPl(901,5,2));
 console.log(JSON.stringify({antes:before,depois:after,outraCama:other})); await b.close(); srv.kill(); process.exit(0); })();
