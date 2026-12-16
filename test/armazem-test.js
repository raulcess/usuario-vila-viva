// Parte 114: armazém em blocos com ícone, só o que tem; oficinas e pedidos com ícone.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S; V.p106.openSheet('vila','armazem'); const B=document.getElementById('sheetBody'); const tiles=[...B.querySelectorAll('.tile111')]; const n=Object.values(S.stock).filter(v=>v>0).length;
  const zero=tiles.some(t=>/^0\b/.test(t.querySelector('b').textContent)); const wishIc=B.querySelectorAll('[data-wish] img').length;
  const fog=Object.values(S.blds).find(b=>b.type==='fogueira'); V.p106.openSheet('bld','main',fog); const craftIc=document.querySelectorAll('#sheetBody .row img.ic111').length; return {tiles:tiles.length,n,zero,wishIc,craftIc}; });
 console.log(JSON.stringify(r),errs); const ok=r.tiles>=2&&!r.zero&&r.wishIc>=5&&r.craftIc>=3&&!errs.length; console.log(ok?'OK armazem':'FALHOU armazem'); await b.close(); })();
