// Parte 127: livro da família chega ao convidado.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const PORT=3784; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/tf'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>localStorage.setItem('vila-viva-tut','1'); const errs=[];
 const H=await (await b.newContext()).newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); await H.addInitScript(init); await H.goto(`http://localhost:${PORT}/?visitante=1&sala=fam`); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext()).newPage(); G.on('pageerror',e=>errs.push('G '+e.message)); await G.addInitScript(init); await G.goto(`http://localhost:${PORT}/?visitante=1&sala=fam`); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 const gid=await G.evaluate(()=>window.__vila.S.ctrl);
 await H.evaluate(id=>{ const V=window.__vila,S=V.S,e=S.ents.find(o=>o.id===id); const r=V.ev70(`${e.name} e Ana se casaram na capela.`,true); return {r,sn:e.sn,f:S.fam129}; },gid).then(x=>console.log('host',JSON.stringify(x))); await sleep(4000);
 const g=await G.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); V.p106.openSheet('perso','familia'); const t=document.getElementById('sheetBody').textContent; return {f:S.fam129,role:String(V.role),sn:p.sn,has:/se casaram/.test(t),book:/Livro da família/.test(t)}; });
 console.log(JSON.stringify(g),errs); const ok=g.role==='guest'&&g.has&&g.book&&!errs.length; console.log(ok?'OK familia-mmo':'FALHOU familia-mmo'); await b.close(); srv.kill(); process.exit(0); })();
