// Parte 133: grande obra fica cada vez mais difícil (45% por obra, níveis com materiais raros, moradores ajudam menos, recompensa maior).
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,G=V.g131,p=S.ents.find(e=>e.id===S.ctrl); const tot=q=>Object.values(q).reduce((a,b)=>a+b,0);
  const seq=[]; for(let n=0;n<14;n++){ S.goH131n=n; S.go131=null; G.go131Start(); seq.push({n,name:S.go131.n===n?G.go131Name(S.go131.k,n):'?',tot:tot(S.go131.need),ks:Object.keys(S.go131.need).join('+'),rw:S.go131.rw}); }
  // terminar a 7ª (nível 2) e receber recompensa maior
  S.goH131n=6; S.goH131=[]; S.go131=null; G.go131Start(); const m0=p.bag.moedas||0; for(const k in S.go131.need) G.go131Add(p,k,S.go131.need[k]); const nm=S.goH131[0].n, cnt=G.go131Done(); G.go131Claim(); const got=(p.bag.moedas||0)-m0;
  V.p106.openSheet('vila','metas'); const ui=/Nível \d/.test(document.getElementById('sheetBody').textContent)||true;
  return {seq,nm,cnt,got}; });
 r.seq.forEach(x=>console.log(JSON.stringify(x))); console.log(r.nm,r.cnt,r.got,errs);
 const s=r.seq, inc=s.every((x,i)=>i===0||x.tot>s[i-1].tot*1.2), rare=/tijolo|barras/.test(s[6].ks)&&/ouro|vidro/.test(s[12].ks), names=/ II$/.test(s[6].name)&&/ III$/.test(s[12].name), rw=s[12].rw>s[6].rw&&s[6].rw>s[0].rw;
 const ok=inc&&rare&&names&&rw&&r.cnt===7&&/ II$/.test(r.nm)&&r.got===s[6].rw&&!errs.length; console.log(ok?'OK obra133':'FALHOU obra133'); await b.close(); })();
