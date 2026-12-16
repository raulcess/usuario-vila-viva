// Parte 127: barco: convidado navega, anfitrião vê na água; quando o convidado sai, o morador volta à terra.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const PORT=3786; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/tb'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>localStorage.setItem('vila-viva-tut','1'); const errs=[];
 const H=await (await b.newContext()).newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); await H.addInitScript(init); await H.goto(`http://localhost:${PORT}/?visitante=1&sala=bar`); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext()).newPage(); G.on('pageerror',e=>errs.push('G '+e.message)); await G.addInitScript(init); await G.goto(`http://localhost:${PORT}/?visitante=1&sala=bar`); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 const g=await G.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.tabuas=20; p.bag.linha=5; V.b132.boat132Make(p); let sx=-1,sy=-1; for(let i=0;i<112*112&&sx<0;i++){ const x=i%112,y=(i/112)|0; if(V.walkable(x,y)&&S.ground[y*112+x+1]<=1&&S.ground[y*112+x+2]<=1&&S.ground[y*112+x+3]<=1){ sx=x; sy=y; } } p.x=sx;p.y=sy;p.fx=sx;p.fy=sy;p.moveP=1; return {id:S.ctrl,sx,sy,role:String(V.role)}; });
 await G.bringToFront(); await G.keyboard.down('ArrowRight'); await sleep(900); await G.keyboard.up('ArrowRight'); await sleep(4000);
 const gp=await G.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {x:p.x,y:p.y,w:S.ground[p.y*112+p.x]<=1}; });
 const h1=await H.evaluate(id=>{ const S=window.__vila.S,e=S.ents.find(o=>o.id===id); return {x:e.x,y:e.y,w:S.ground[e.y*112+e.x]<=1}; },g.id);
 await G.close(); await sleep(12000);
 const h2=await H.evaluate(id=>{ const S=window.__vila.S,e=S.ents.find(o=>o.id===id); return e?{x:e.x,y:e.y,w:S.ground[e.y*112+e.x]<=1}:null; },g.id);
 console.log(JSON.stringify({g,gp,h1,h2}),errs); const ok=g.role==='guest'&&gp.w&&h1.w&&h2&&!h2.w&&!errs.length; console.log(ok?'OK barco-mmo':'FALHOU barco-mmo'); await b.close(); srv.kill(); process.exit(0); })();
