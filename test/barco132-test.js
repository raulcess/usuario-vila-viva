// Parte 132: barco no cais, navegar pela água, ilhas criadas, morador que fica na água volta à terra.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const a=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,B=V.b132,p=S.ents.find(e=>e.id===S.ctrl); const W=112;
  V.p106.openSheet('bld','main',{id:9995,type:'cais',done:true,lvl:1,x:S.center.x,y:S.center.y,w:2,h:2}); const html=document.getElementById('sheetBody').innerHTML; const hasBtn=/data-b="bt132"/.test(html);
  p.bag.tabuas=20; p.bag.linha=5; B.boat132Make(p); const made=p.bt132===1&&p.bag.tabuas===5;
  B.isle132Seed(); const isles=(S.isle132||[]).length; const isleOk=(S.isle132||[]).every(o=>!!B.inIsle132(o.x,o.y));
  // margem: terra andável com água a leste
  let sx=-1,sy=-1; for(let i=0;i<W*W&&sx<0;i++){ const x=i%W,y=(i/W)|0; if(V.walkable(x,y)&&S.ground[y*W+x+1]<=1&&S.ground[y*W+x+2]<=1&&Math.hypot(x-S.center.x,y-S.center.y)<40){ sx=x; sy=y; } }
  p.x=sx; p.y=sy; p.fx=sx; p.fy=sy; p.moveP=1; p.path=[]; return {hasBtn,made,isles,isleOk,sx,sy}; });
 await pg.keyboard.press('Escape'); await sleep(200); await pg.keyboard.down('ArrowRight'); await sleep(1200); await pg.keyboard.up('ArrowRight'); await sleep(400);
 const b2=await pg.evaluate(o=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const onW=S.ground[p.y*112+p.x]<=1;
  const n=S.ents.find(e=>e.id!==S.ctrl&&e.age>=18); n.x=p.x; n.y=p.y; n.fx=p.x; n.fy=p.y; S.ents.forEach(e=>{}); window.__vila.b132.isle132Tick(p); window.__vila.b132.isle132Tick(p); const npcLand=S.ground[n.y*112+n.x]>1;
  const q=S.ents.find(e=>e.id!==S.ctrl&&e.id!==n.id); const before=window.__vila.b132.sail132(q,p.x,p.y);
  const snap=JSON.parse(JSON.stringify(window.__vila.snapshot())); const saved=snap.ents.find(e=>e.id===S.ctrl).bt132===1&&Array.isArray(snap.isle132);
  return {x:p.x,y:p.y,onW,npcLand,npcSail:before,saved}; },a);
 await pg.screenshot({path:process.env.SHOT||'/tmp/barco132.png'});
 console.log(JSON.stringify({a,b2}),errs);
 const ok=a.hasBtn&&a.made&&a.isleOk&&a.sx>=0&&b2.onW&&b2.x>a.sx&&b2.npcLand&&!b2.npcSail&&b2.saved&&!errs.length;
 console.log(ok?'OK barco132':'FALHOU barco132'); await b.close(); })();
