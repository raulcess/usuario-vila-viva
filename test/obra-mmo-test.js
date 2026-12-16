// Parte 127: grande obra: convidado doa, anfitrião recebe; ao terminar o convidado ganha a recompensa.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const PORT=3785; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/tg'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>localStorage.setItem('vila-viva-tut','1'); const errs=[];
 const H=await (await b.newContext()).newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); await H.addInitScript(init); await H.goto(`http://localhost:${PORT}/?visitante=1&sala=gob`); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext()).newPage(); G.on('pageerror',e=>errs.push('G '+e.message)); await G.addInitScript(init); await G.goto(`http://localhost:${PORT}/?visitante=1&sala=gob`); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 await H.evaluate(()=>window.__vila.g131.go131Start()); await sleep(3000);
 const g1=await G.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const k=Object.keys(S.go131.need)[0]; p.bag[k]=7; p.bag.moedas=0; V.g131.go131Give(p,k); return {id:S.ctrl,k,role:String(V.role)}; }); await sleep(3000);
 const h1=await H.evaluate(g=>{ const S=window.__vila.S; const v=S.go131.got[g.k]; const by=S.go131.by[g.id]; const p=S.ents.find(e=>e.id===S.ctrl); for(const kk in S.go131.need){ const rem=S.go131.need[kk]-(S.go131.got[kk]||0); window.__vila.g131.go131Add(p,kk,rem); } return {v,by:by&&by.v,done:!S.go131}; },g1); await sleep(5000);
 const g2=await G.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {m:p.bag.moedas,h:(S.goH131||[]).length}; });
 console.log(JSON.stringify({g1,h1,g2}),errs); const ok=g1.role==='guest'&&h1.v===7&&h1.by===7&&h1.done&&g2.h===1&&g2.m===25&&!errs.length; console.log(ok?'OK obra-mmo':'FALHOU obra-mmo'); await b.close(); srv.kill(); process.exit(0); })();
