// Parte 117: boneco guardado sai igual pixel a pixel ao calculado na hora.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,C=V.sc117; const mk=()=>{ const c=document.createElement('canvas'); c.width=48; c.height=48; const x=c.getContext('2d'); x.translate(16,20); return [c,x]; };
  const px=c=>c.getContext('2d').getImageData(0,0,48,48).data; let diff=0, tested=0;
  const ents=S.ents.slice(0,30), anims=(S.animals||[]).filter(a=>a.kind).slice(0,20);
  for(const pose of [1,.4,.6]){ for(const e of ents){ const mp=e.moveP; e.moveP=pose;
    C.on(false); const [a,ax]=mk(); C.dp(ax,e,1); C.on(true); const [b1,bx]=mk(); C.dp(bx,e,1); const [b2,b2x]=mk(); C.dp(b2x,e,1);
    const A=px(a), B=px(b1), B2=px(b2); for(let i=0;i<A.length;i++){ if(A[i]!==B[i]||A[i]!==B2[i]){ diff++; break; } } tested++; e.moveP=mp; } }
  for(const an of anims){ C.on(false); const [a,ax]=mk(); C.da(ax,an); C.on(true); const [b1,bx]=mk(); C.da(bx,an); const [b2,b2x]=mk(); C.da(b2x,an); const A=px(a),B=px(b1),B2=px(b2); for(let i=0;i<A.length;i++){ if(A[i]!==B[i]||A[i]!==B2[i]){ diff++; break; } } tested++; }
  return {tested,diff,st:C.st()}; });
 console.log(JSON.stringify(r),errs); const ok=r.tested>=30&&r.diff===0&&r.st.hit>0&&!errs.length; console.log(ok?'OK cache sprite':'FALHOU cache sprite'); await b.close(); })();
