// Parte 127: peça recusada pelo anfitrião (pilha cheia) volta para o convidado; pedido de convidado parado (modo automático) não se perde.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const PORT=3806; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/trc'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>localStorage.setItem('vila-viva-tut','1'); const errs=[];
 const H=await (await b.newContext()).newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); await H.addInitScript(init); await H.goto(`http://localhost:${PORT}/?visitante=1&sala=rec`); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext()).newPage(); G.on('pageerror',e=>errs.push('G '+e.message)); await G.addInitScript(init); await G.goto(`http://localhost:${PORT}/?visitante=1&sala=rec`); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 const g=await G.evaluate(()=>{ const V=window.__vila,S=V.S,D=V.d136,p=S.ents.find(e=>e.id===S.ctrl); let x=-1,y=-1; for(let dy=-4;dy<=4&&x<0;dy++) for(let dx=-4;dx<=4;dx++) if(!D.dec136Can(p,p.x+dx,p.y+dy,'bloco')){ x=p.x+dx; y=p.y+dy; break; } return {x,y,id:S.ctrl}; });
 await H.evaluate(g=>{ const V=window.__vila,S=V.S,D=V.d136,p=S.ents.find(e=>e.id===S.ctrl); const px=p.x,py=p.y; p.x=g.x; p.y=g.y+1; for(let k=0;k<3;k++) D.dec136Put(p,g.x,g.y,'bloco',2); p.x=px; p.y=py; },g);
 const a=await G.evaluate(g=>{ const V=window.__vila,S=V.S,D=V.d136,p=S.ents.find(e=>e.id===S.ctrl); p.dc137={bloco:3}; D.dec136Start('bloco'); D.dec136Place(g.x,g.y); D.dec136Place(g.x,g.y); D.dec136End(); return p.dc137.bloco; },g); await sleep(12000);
 const b2=await G.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return p.dc137.bloco; });
 const h=await H.evaluate(g=>{ const r=window.__vila.S.dec136[g.y*112+g.x]; return r&&r.s.length; },g);
 console.log(JSON.stringify({g,a,b2,h}),errs); const ok=a===1&&h===4&&b2===2&&!errs.length; console.log(ok?'OK recusa-mmo':'FALHOU recusa-mmo'); await b.close(); srv.kill(); process.exit(0); })();
