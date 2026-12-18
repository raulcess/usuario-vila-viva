const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3803, SALA='sv'+Date.now(), DATA='/tmp/sv'+Date.now(); let srv; const start=()=>{ srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:DATA}),stdio:'ignore'}); };
(async()=>{ start(); await sleep(1500); const b=await chromium.launch(); const c=await b.newContext(); const pg=await c.newPage(); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000);
 await pg.evaluate(()=>window.__vila.born({name:'Host',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(25000);
 const mark=await pg.evaluate(()=>{ const S=window.__vila.S; const e=S.ents.find(x=>x.id!==S.ctrl); e.name='Novinha'; window.__vila.u169.addLog('Nasceu Novinha, filha de teste.'); return e.id; });
 await sleep(5000); srv.kill(); await sleep(2000); start(); await sleep(2500); await c.close();
 const c2=await b.newContext(); const p2=await c2.newPage(); await p2.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await p2.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(8000);
 const nm=await p2.evaluate(id=>{ const e=window.__vila.S.ents.find(x=>x.id===id); return e&&e.name; },mark); console.log(JSON.stringify({salvou:nm==='Novinha',nome:nm})); await b.close(); srv.kill(); process.exit(0); })();
