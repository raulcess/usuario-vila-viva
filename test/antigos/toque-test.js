// Parte 108: toque curto dado durante um passo não se perde (sozinho e como convidado).
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function prep(pg){ await pg.evaluate(()=>{ const S=window.__vila.S, p=S.ents.find(e=>e.id===S.ctrl); const W=S.w||S.W||100;
  // procura um ponto com 6x6 livre para andar
  for(let r=0;r<40;r++) for(let y=S.center.y-r;y<=S.center.y+r;y++) for(let x=S.center.x-r;x<=S.center.x+r;x++){ let ok=true; for(let a=0;a<4&&ok;a++) for(let b=0;b<4&&ok;b++) if(!window.__vila.walkable||!window.__vila.walkable(x+a,y+b)) ok=false; if(ok){ p.x=x;p.y=y;p.fx=x;p.fy=y;p.moveP=1; return; } } }); }
async function run(pg){ const r=[]; for(let i=0;i<6;i++){ await prep(pg); await sleep(300);
  const a=await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return [p.x,p.y]; });
  await pg.keyboard.down('ArrowRight'); await sleep(90); await pg.keyboard.up('ArrowRight'); await sleep(60);
  await pg.keyboard.down('ArrowDown'); await sleep(50); await pg.keyboard.up('ArrowDown'); await sleep(700);
  const b=await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return [p.x,p.y]; }); r.push(b[1]>a[1]); } return r; }
(async()=>{ const b=await chromium.launch(); const out={}; const init=()=>localStorage.setItem('vila-viva-tut','1');
 for(const [nm,url] of [['antigo','file:///tmp/v106.html'],['novo','file:///home/claude/vila/vila-viva.html']]){
  const pg=await (await b.newContext({viewport:{width:1100,height:700}})).newPage(); await pg.addInitScript(init); await pg.goto(url); await sleep(1500);
  await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(1500); await pg.mouse.click(300,350); await pg.keyboard.press('Escape');
  out[nm]=await run(pg); }
 const sala='toq'+Date.now(), H=await (await b.newContext()).newPage(); await H.addInitScript(init); await H.goto('http://localhost:3111/?visitante=1&sala='+sala); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext({viewport:{width:1100,height:700}})).newPage(); await G.addInitScript(init); await G.goto('http://localhost:3111/?visitante=1&sala='+sala); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000); await G.mouse.click(300,350); await G.keyboard.press('Escape');
 out.convidado=await run(G); out.papel=await G.evaluate(()=>String(window.__vila.role));
 console.log(JSON.stringify(out)); const n=k=>out[k].filter(Boolean).length;
 console.log(n('novo')===6&&n('convidado')===6&&out.papel==='guest'?'OK toque':'FALHOU toque'); await b.close(); })();
