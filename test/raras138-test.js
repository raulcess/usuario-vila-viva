// Parte 138: raridades no mercado (2 por dia, caras, 1 de cada por jogador por dia).
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,G=V.g138,p=S.ents.find(e=>e.id===S.ctrl); p.bag.moedas=5000; p.dc137={};
  const L=G.rarToday138(); const L2=G.rarToday138(); const same=L.join()===L2.join(); const d0=S.day; S.day=d0+1; const L3=G.rarToday138(); S.day=d0;
  V.p106.openSheet('bld','main',{id:9991,type:'mercado',done:true,lvl:1,x:S.center.x,y:S.center.y,w:3,h:2}); document.querySelector('#sheetBody [data-b="p42:tab:raridades"]').click(); const btns=document.querySelectorAll('#sheetBody [data-b^="rb138:"]').length;
  document.querySelector(`#sheetBody [data-b="rb138:${L[0]}"]`).click(); const m1=p.bag.moedas, have=p.dc137[L[0]]; G.rar138Buy(p,L[0]); const m2=p.bag.moedas; G.rar138Buy(p,'nada'); 
  return {L,same,diff:L3.join()!==L.join(),btns,paid:5000-m1,have,again:m2===m1}; });
 console.log(JSON.stringify(r),errs); const ok=r.L.length===2&&r.same&&r.btns===2&&r.paid>=300&&r.have===1&&r.again&&!errs.length; console.log(ok?'OK raras138':'FALHOU raras138'); await b.close(); })();
