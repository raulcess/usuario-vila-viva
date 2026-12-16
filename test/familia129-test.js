// Parte 129: livro da família (registro, aba, save/load) e jeito herdado.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,E=V.e129,p=S.ents.find(e=>e.id===S.ctrl);
  const ev=V.ev70(`${p.name} foi eleita prefeita da vila.`,true); const L=(S.fam129||{})[p.sn]||[]; const rec=L.some(x=>/prefeita/.test(x.x)), first0=L[0].x;
  for(let i=0;i<30;i++) E.fam129Rec({k:'obra',d:i+2,n:[p.id],i:2,x:'Obra número '+i}); const L2=S.fam129[p.sn]; const cap=L2.length<=16, keepFirst=L2[0].x===first0;
  V.p106.openSheet('perso','familia'); const txt=document.getElementById('sheetBody').textContent; const shown=/Livro da família Reis/.test(txt)&&/gerações?|geração/.test(txt)&&/Obra número 29/.test(txt);
  const btn=document.querySelector('#sheetBody [data-act="tree74"]'); let tree=false; if(btn){ btn.click(); tree=!!document.getElementById('tr74'); const t=document.getElementById('tr74'); if(t) t.remove(); }
  const snap=JSON.parse(JSON.stringify(V.snapshot())); const inSave=!!(snap.fam129&&snap.fam129.Reis&&snap.fam129.Reis.length===L2.length);
  const a={trait:4,fem:true,id:1}, bb={trait:5,fem:false,id:2}; let inh=0, msg=''; const R=Math.random; Math.random=()=>0.1; const c={trait:0}; msg=E.inherit129(c,a,bb); Math.random=R; inh=c.trait;
  const clean=E.cleanFam129({'<x>':[{d:1,x:'<b>oi</b>',i:9}],Reis:'nada'}); 
  return {rec,cap,keepFirst,shown,tree,inSave,inh,msg,clean}; });
 console.log(JSON.stringify(r),errs);
 const ok=r.rec&&r.cap&&r.keepFirst&&r.shown&&r.tree&&r.inSave&&r.inh===4&&/Puxou o jeito alegre da mãe/.test(r.msg)&&!JSON.stringify(r.clean).includes('<')&&!errs.length;
 console.log(ok?'OK familia129':'FALHOU familia129'); await b.close(); })();
