// Parte 137: peças custam — fabricar na oficina, raras só achadas, colocar gasta a peça, tirar devolve, espelhar e copiar.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,D=V.d136,E=V.d137,p=S.ents.find(e=>e.id===S.ctrl); p.dc137={}; Object.assign(p.bag,{tabuas:10,pedra:10});
  D.dec136Start('banco_praca'); const blockedNo=!D.DM();
  const bs={id:9997,type:'serraria',done:true,lvl:1,x:S.center.x,y:S.center.y,w:2,h:2}; V.p106.openSheet('bld','main',bs); const rows=document.querySelectorAll('#sheetBody [data-b^="dc137:"]').length;
  document.querySelector('#sheetBody [data-b="dc137:caixote"]').click(); const cx=E.dc137Have(p,'caixote'), tb=p.bag.tabuas;
  const R=Math.random; Math.random=()=>0; const rk=E.rare137Give(p,1,'teste'); Math.random=R; const rare=E.dc137Have(p,rk);
  const noCraftRare=!Object.values(E.wk137()).some(L=>L.some(x=>E.RARE137.includes(x[0])));
  let x=-1,y=-1; for(let dy=-5;dy<=5&&x<0;dy++) for(let dx=-5;dx<=5;dx++) if(!D.dec136Can(p,p.x+dx,p.y+dy,'caixote')){ x=p.x+dx; y=p.y+dy; break; }
  document.getElementById('sheet')&&V.p106&&0; D.dec136Start('caixote'); const dm=D.DM(); dm.fl=true; D.dec136Place(x,y); const after=E.dc137Have(p,'caixote'), fl=S.dec136[y*112+x].s[0][3]===1;
  D.dec136Place(x,y); D.dec136Place(x,y); const none=E.dc137Have(p,'caixote'), stack=S.dec136[y*112+x].s.length;
  D.dec136Remove(x,y); const back=E.dc137Have(p,'caixote');
  dm.k='bloco'; p.face=[x-p.x,y-p.y]; window.__vila.d137.dc137Pick&&0; D.dec136End();
  V.p106.openSheet('build','decorar'); const txt=document.getElementById('sheetBody').textContent; const ui=/Raras/.test(txt)&&/Rara: ache por aí/.test(txt)&&/Faça:/.test(txt);
  return {blockedNo,rows,cx,tb,rk,rare,noCraftRare,after,fl,none,stack,back,ui}; });
 console.log(JSON.stringify(r),errs);
 const ok=r.blockedNo&&r.rows>=10&&r.cx===2&&r.tb===7&&r.rare===1&&r.noCraftRare&&r.after===1&&r.fl&&r.none===0&&r.stack===2&&r.back===1&&r.ui&&!errs.length;
 console.log(ok?'OK decorar137':'FALHOU decorar137'); await b.close(); })();
