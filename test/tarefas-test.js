// Parte 127-128: tarefas do dia, dia de feira e Arraial de Verão.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,E=V.e127,p=S.ents.find(e=>e.id===S.ctrl);
  const T=E.dt127Get(); const ks=T.ks.map(x=>x.k); const m0=p.bag.moedas||0;
  const T2=E.dt127Get(); const same=T===T2;
  E.cnt(T.ks[0].k,T.ks[0].n); const one=T.ks[0].ok, m1=p.bag.moedas||0;
  T.ks.slice(1).forEach(x=>E.cnt(x.k,x.n)); const all=T.all, m2=p.bag.moedas||0;
  V.p106.openSheet('caderno','pedidos'); const shown=/Tarefas do dia · 3\/3/.test(document.getElementById('sheetBody').textContent);
  const d0=S.day; S.day=14; const fe=E.feira127(), pr=V.e126.price126({sold:{d:14}},'trigo'); S.day=15; const nf=E.feira127(), pr2=V.e126.price126({sold:{d:15}},'trigo'); S.day=d0;
  return {ks,same,one,m0,m1,m2,all,shown,fe,nf,pr,pr2}; });
 console.log(JSON.stringify(r),errs);
 const ok=r.ks.length===3&&new Set(r.ks).size===3&&r.same&&r.one&&r.m1-r.m0===10&&r.m2-r.m0===50&&r.all&&r.shown&&r.fe&&!r.nf&&r.pr>r.pr2&&!errs.length;
 console.log(ok?'OK tarefas':'FALHOU tarefas'); await b.close(); })();
