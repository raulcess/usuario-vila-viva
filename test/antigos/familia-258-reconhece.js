const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=process.env.PORT||3118;
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=r`+Date.now()); await sleep(5000);
 const need=await pg.evaluate(()=>{ const V=window.__vila; const cards=[...document.querySelectorAll('.fam254')].map(c=>[c.querySelector('b').textContent,/A vila precisa/.test(c.textContent)]); const exp=['lenhador','construtor','forjador','cacador','guardiao','curandeiro','cozinheiro','contador','fazendeiro','desbravador','sentinela'].map(k=>V.u258.famCount258(k)===0); return {cards,exp}; });
 chk(need.cards.length===11&&need.cards.every((c,i)=>c[1]===need.exp[i]),'cartões marcam "A vila precisa" onde não há ninguém no ofício',need.cards.filter(c=>c[1]).map(c=>c[0]));
 const missing=await pg.evaluate(()=>{ const V=window.__vila; return ['lenhador','construtor','forjador','cacador','guardiao','curandeiro','cozinheiro','contador','fazendeiro','desbravador','sentinela'].find(k=>V.u258.famCount258(k)===0)||null; });
 const prof=missing?await pg.evaluate(k=>window.__vila.u254.FAM254[k].ps[0],missing):'lenhador';
 await pg.evaluate(p=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:p,sn:'Lima'}),prof); await sleep(2500);
 const lg=await pg.evaluate(()=>window.__vila.S.log.slice(0,6).map(l=>l.txt).find(t=>/não tinha ninguém no ofício/.test(t))||null);
 chk(missing?!!lg:!lg,'chegar no ofício que falta: a vila agradece no diário',{missing,lg});
 // fala de reconhecimento: morador perto, força a checagem
 const sp=await pg.evaluate(async()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const e=S.ents.find(o=>o.id!==p.id&&o.age>=10&&!o.inHome); e.x=p.x+1; e.y=p.y; e.fx=e.x; e.fy=e.y; e.state='idle'; let n=0; const R=V.u258.RC258; for(let i=0;i<40;i++){ R.t=-1e9; V.u258.rcTick258(); if(R.day[e.id]!=null){ n=1; break; } } const again=(R.t=performance.now(),V.u258.rcTick258(),Object.keys(R.day).length); return {said:n,eid:e.id,keys:again}; });
 chk(sp.said===1,'morador perto chama você pelo ofício',sp);
 const sp2=await pg.evaluate(()=>{ const V=window.__vila,R=V.u258.RC258; const before=Object.keys(R.day).length; for(let i=0;i<30;i++) V.u258.rcTick258(); return Object.keys(R.day).length-before; }); chk(sp2===0,'sem spam: no máximo uma fala a cada 3 minutos',sp2);
 const line=await pg.evaluate(()=>{ const V=window.__vila; return Object.values(V.u258.RCL258).flat().filter(t=>/\{/.test(t.replace(/\{(o|O|N|um|a)\}/g,''))).length; }); chk(line===0,'falas sem marcador quebrado',line);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
