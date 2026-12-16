// Parte 131: grande obra coletiva — começa, recebe doação, moradores ajudam, termina, grava nomes, dá felicidade e recompensa.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,G=V.g131,p=S.ents.find(e=>e.id===S.ctrl);
  G.go131Start(); const st=!!S.go131, ks=Object.keys(S.go131.need); const k=ks[0];
  p.bag[k]=5; V.p106.openSheet('vila','metas'); const btn=document.querySelector(`#sheetBody [data-b="go131:${k}"]`); btn.click(); const got=S.go131.got[k], bag=p.bag[k];
  for(const kk of ks) S.stock[kk]=99999; G.go131Day(); const npc=S.go131&&S.go131.by[0]&&S.go131.by[0].v>0;
  const m0=p.bag.moedas||0; for(const kk of ks){ const rem=S.go131.need[kk]-(S.go131.got[kk]||0); G.go131Add(p,kk,rem); } const done=!S.go131&&S.goH131.length===1&&S.goH131[0].ids.includes(p.id);
  G.go131Claim(); const m1=p.bag.moedas||0; G.go131Claim(); const m2=p.bag.moedas||0;
  V.p106.openSheet('vila','metas'); const shown=/Obras feitas juntos/.test(document.getElementById('sheetBody').textContent)&&document.getElementById('sheetBody').textContent.includes('Ana Reis');
  const snap=JSON.parse(JSON.stringify(V.snapshot())); const saved=snap.goH131&&snap.goH131.length===1;
  const clean=G.cleanGo131({k:'ponte',need:{pedra:10,'<x>':5},got:{pedra:99},by:{'5':{n:'<b>X</b>',v:3},'abc':{n:'y',v:1}}});
  return {st,ks,got,bag,npc,done,m0,m1,m2,shown,saved,clean}; });
 console.log(JSON.stringify(r),errs);
 const ok=r.st&&r.got===5&&r.bag===0&&r.npc&&r.done&&r.m1-r.m0===25&&r.m2===r.m1&&r.shown&&r.saved&&r.clean.got.pedra===10&&!r.clean.need['<x>']&&!r.clean.by.abc&&!JSON.stringify(r.clean).includes('<')&&!errs.length;
 console.log(ok?'OK obra131':'FALHOU obra131'); await b.close(); })();
