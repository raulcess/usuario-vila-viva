// Parte 136: decoração livre — colocar, empilhar, piso, tirar com devolução, bloqueio de passagem, salvar, interior.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,D=V.d136,p=S.ents.find(e=>e.id===S.ctrl); Object.assign(p.bag,{pedra:60,tabuas:30,madeira:30,minerio:10,frutas:20,argila:20,vidro:5,ouro:5}); p.dc137={bloco:10,lampiao:2,piso_xadrez:2};
  // achar área livre 3x1 a leste
  let x=-1,y=-1; for(let dy=-6;dy<=6&&x<0;dy++) for(let dx=2;dx<=6;dx++){ const a=p.x+dx,bq=p.y+dy; if(!D.dec136Can(p,a,bq,'bloco')&&!D.dec136Can(p,a+1,bq,'bloco')&&!D.dec136Can(p,a+2,bq,'bloco')){ x=a;y=bq; break; } }
  D.dec136Start('bloco'); const st=!!D.DM(); const ped0=p.bag.pedra;
  D.dec136Place(x,y); D.dec136Place(x,y); D.dec136Place(x,y); D.dec136Place(x,y); const err5=D.dec136Can(p,x,y,'bloco'); const stack=S.dec136[y*112+x].s.length;
  window.__vila.d136.DM().k='lampiao'; D.dec136Place(x+1,y); window.__vila.d136.DM().k='piso_xadrez'; D.dec136Place(x+2,y); const pis=!!S.dec136[y*112+x+2].f;
  const blocked=!V.walkable(x,y), floorWalk=V.walkable(x+2,y); const ped1=0;
  D.dec136Remove(x,y); const ref=p.dc137.bloco-6, stack2=S.dec136[y*112+x].s.length;
  const snap=JSON.parse(JSON.stringify(V.snapshot())); const saved=!!snap.dec136&&Object.keys(snap.dec136).length===3;
  const clean=D.cleanDec136({'5':{f:['bloco',1,1],s:[['xx',1,1],['bloco',99,2]]},'abc':{s:[['bloco',0,1]]}});
  V.p106.openSheet('build','decorar'); const ui=document.querySelectorAll('#sheetBody [data-dec136]').length;
  D.dec136End(); return {x,y,st,ped0,stack,err5,pis,blocked,floorWalk,ref,stack2,saved,clean,ui,cnt:D.dec136Count(p.id)}; });
 // vida longa: interior
 const r2=await pg.evaluate(()=>{ const c=document.createElement('canvas'); c.width=64; c.height=64; const x=c.getContext('2d'); let ok=true; try{ window.__vila.d136.piece136(x,'estatua_heroi',0,8,30,0,0); }catch(e){ ok=false; } return ok; });
 console.log(JSON.stringify({r,r2}),errs);
 const ok=r.x>=0&&r.st&&r.stack===4&&/4/.test(r.err5)&&r.pis&&r.blocked&&r.floorWalk&&r.ref===1&&r.stack2===3&&r.saved&&r.clean['5']&&!r.clean['5'].f&&r.clean['5'].s.length===1&&r.clean['5'].s[0][1]===9&&!r.clean.abc&&r.ui>=35&&r2&&!errs.length;
 console.log(ok?'OK decorar136':'FALHOU decorar136'); await b.close(); })();
