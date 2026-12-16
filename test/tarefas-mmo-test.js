// Parte 127: tarefas do dia funcionam para o convidado e o anfitrião vê as moedas.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const PORT=3783; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/tt'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>localStorage.setItem('vila-viva-tut','1'); const errs=[];
 const H=await (await b.newContext()).newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); await H.addInitScript(init); await H.goto(`http://localhost:${PORT}/?visitante=1&sala=tar`); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext()).newPage(); G.on('pageerror',e=>errs.push('G '+e.message)); await G.addInitScript(init); await G.goto(`http://localhost:${PORT}/?visitante=1&sala=tar`); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 const g=await G.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.moedas=0; const T=V.e127.dt127Get(); T.ks.forEach(x=>V.e127.cnt(x.k,x.n)); return {role:String(V.role),id:S.ctrl,m:p.bag.moedas,all:T.all}; }); await sleep(4000);
 const h=await H.evaluate(id=>{ const S=window.__vila.S,e=S.ents.find(o=>o.id===id); return {m:e&&e.bag.moedas}; },g.id);
 console.log(JSON.stringify({g,h}),errs); const ok=g.role==='guest'&&g.m===50&&g.all&&h.m===50&&!errs.length; console.log(ok?'OK tarefas-mmo':'FALHOU tarefas-mmo'); await b.close(); srv.kill(); process.exit(0); })();
