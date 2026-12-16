// Parte 127: presentes de peças: anfitrião dá ao convidado e o convidado dá ao anfitrião.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const PORT=3788; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/tp'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>localStorage.setItem('vila-viva-tut','1'); const errs=[];
 const H=await (await b.newContext()).newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); await H.addInitScript(init); await H.goto(`http://localhost:${PORT}/?visitante=1&sala=pre`); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext()).newPage(); G.on('pageerror',e=>errs.push('G '+e.message)); await G.addInitScript(init); await G.goto(`http://localhost:${PORT}/?visitante=1&sala=pre`); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 const gid=await G.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.dc137={bloco:3}; return S.ctrl; }); await sleep(2500);
 const hid=await H.evaluate(gid=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.dc137={cristal_luz:2}; V.g138.gift138Give(p,S.ents.find(e=>e.id===gid),'cristal_luz'); return S.ctrl; },gid); await sleep(5000);
 const g1=await G.evaluate(hid=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const got=p.dc137.cristal_luz|0; V.g138.gift138Give(p,S.ents.find(e=>e.id===hid),'bloco'); return {got,bloco:p.dc137.bloco,role:String(V.role)}; },hid); await sleep(5000);
 const h1=await H.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {bloco:p.dc137.bloco|0,cr:p.dc137.cristal_luz|0,left:(S.gift138||[]).length}; });
 await sleep(3000); const g2=await G.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {got:p.dc137.cristal_luz|0}; });
 console.log(JSON.stringify({g1,h1,g2}),errs); const ok=g1.role==='guest'&&g1.got===1&&g1.bloco===2&&h1.bloco===1&&h1.cr===1&&h1.left===0&&g2.got===1&&!errs.length; console.log(ok?'OK presente-mmo':'FALHOU presente-mmo'); await b.close(); srv.kill(); process.exit(0); })();
