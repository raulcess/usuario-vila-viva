// Parte 127: decoração: convidado coloca, anfitrião vê e bloqueia passagem; convidado não tira peça do anfitrião.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const PORT=3787; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/td'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>localStorage.setItem('vila-viva-tut','1'); const errs=[];
 const H=await (await b.newContext()).newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); await H.addInitScript(init); await H.goto(`http://localhost:${PORT}/?visitante=1&sala=dec`); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext()).newPage(); G.on('pageerror',e=>errs.push('G '+e.message)); await G.addInitScript(init); await G.goto(`http://localhost:${PORT}/?visitante=1&sala=dec`); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 const g=await G.evaluate(()=>{ const V=window.__vila,S=V.S,D=V.d136,p=S.ents.find(e=>e.id===S.ctrl); Object.assign(p.bag,{pedra:20}); p.dc137={bloco:4}; let x=-1,y=-1; for(let dy=-5;dy<=5&&x<0;dy++) for(let dx=-5;dx<=5;dx++) if(!D.dec136Can(p,p.x+dx,p.y+dy,'bloco')&&!D.dec136Can(p,p.x+dx+1,p.y+dy,'bloco')){ x=p.x+dx; y=p.y+dy; break; }
   D.dec136Start('bloco'); D.dec136Place(x,y); D.dec136Place(x,y); D.dec136End(); return {id:S.ctrl,x,y,role:String(V.role),ped:p.bag.pedra}; }); await sleep(4000);
 const h1=await H.evaluate(g=>{ const V=window.__vila,S=V.S,D=V.d136,p=S.ents.find(e=>e.id===S.ctrl); const r=S.dec136[g.y*112+g.x]; p.x=g.x+1; p.y=g.y+2; const ok=D.dec136Put(p,g.x+1,g.y,'bloco',4); return {n:r&&r.s.length,by:r&&r.s[0][2],blocked:!V.walkable(g.x,g.y),hostPut:ok}; },g); await sleep(4000);
 const g2=await G.evaluate(g=>{ const V=window.__vila,S=V.S,D=V.d136; const r=S.dec136[g.y*112+g.x+1]; D.dec136Start('bloco'); D.dec136Remove(g.x+1,g.y); D.dec136End(); const r2=S.dec136[g.y*112+g.x+1]; return {seen:!!r,still:!!(r2&&r2.s.length)}; },g);
 console.log(JSON.stringify({g,h1,g2}),errs); const ok=g.role==='guest'&&g.ped===20&&h1.n===2&&h1.by===g.id&&h1.blocked&&h1.hostPut&&g2.seen&&g2.still&&!errs.length; console.log(ok?'OK decorar-mmo':'FALHOU decorar-mmo'); await b.close(); srv.kill(); process.exit(0); })();
