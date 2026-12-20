const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(2500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(1500);
 // 1) quem prometeu estava fora
 const r1=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const O=S.ents.filter(e=>e.id!==p.id&&e.age>=18); const ausente=O[0], quem=O[1]; quem.mm=[]; S.reqs=[{id:7001,eid:quem.id,k:'traz',res:'pedra',n:3,why:'x',m:5,until:(S.day|0)-1,pm:{by:ausente.id,d:(S.day|0)-3}}]; V.u224.reqDaily(); const r=S.reqs.find(x=>x.id===7001); const a={kept:!!r,ext:r&&r.pm&&r.pm.x===1,until:r&&r.until,day:S.day,mem:(quem.mm||[]).filter(m=>m.k==='h').length};
   r.until=(S.day|0)-1; V.u224.reqDaily(); const r2=S.reqs.find(x=>x.id===7001); a.second=r2?'ficou':'sumiu'; a.mem2=(quem.mm||[]).filter(m=>m.k==='h').length; return a; });
 chk(r1.kept&&r1.ext&&r1.until===r1.day+2&&r1.mem===0,'estava fora: promessa espera +2 dias, sem mágoa',r1);
 chk(r1.second==='sumiu'&&r1.mem2===0,'fora de novo: some sem lembrança negativa',r1);
 // 2) estava na vila e não cumpriu: quebra como antes
 await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); const quem=S.ents.filter(e=>e.id!==p.id&&e.age>=18)[2]; quem.mm=[]; window.__q=quem.id; S.reqs.push({id:7002,eid:quem.id,k:'traz',res:'pedra',n:3,why:'y',m:5,until:S.day|0,pm:{by:p.id,d:S.day|0}}); });
 await sleep(5600);
 const r2=await pg.evaluate(()=>{ const V=window.__vila,S=V.S; const r=S.reqs.find(x=>x.id===7002); const s=r.pm.s; S.day=(S.day|0)+1; V.u224.reqDaily(); const q=S.ents.find(e=>e.id===window.__q); return {s,still:!!S.reqs.find(x=>x.id===7002),mem:(q.mm||[]).filter(m=>m.k==='h').length}; });
 chk(r2.s!=null&&!r2.still&&r2.mem===1,'estava na vila e deixou vencer: quebra como antes',r2);
 // 3) filtros
 const f=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const O=S.ents.filter(e=>e.id!==p.id&&e.age>=18); S.reqs=[{id:7101,eid:O[0].id,k:'traz',res:'pedra',n:1,why:'a',m:5,until:(S.day|0)+3},{id:7102,eid:O[1].id,k:'traz',res:'ouro',n:9,why:'b',m:5,until:(S.day|0)+3}]; p.bag.pedra=5; p.bag.ouro=0; const strip=h=>h.replace(/<[^>]+>/g,' ');
   const all=strip(V.u224.missionsHTML(p)); const btn=document.createElement('div'); btn.innerHTML='<button data-rf224="posso" id="rf"></button>'; document.body.appendChild(btn); document.getElementById('rf').click(); const posso=strip(V.u224.missionsHTML(p)); return {bar:/Perto de mim/.test(all)&&/Posso entregar agora \(1\)/.test(all), all2:/pedra/.test(all)&&/ouro/.test(all), posso:/pedra/.test(posso)&&!/quer 9 ouro/.test(posso)}; });
 chk(f.bar,'filtros Todos / Perto de mim / Posso entregar agora com contagem',f); chk(f.all2&&f.posso,'Posso entregar agora mostra só o que dá para entregar',f);
 const pm=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); return V.u224.promHTML82(p); }); chk(/Ver no Caderno/.test(pm)&&!/prazo: dia/.test(pm),'Família mostra só o resumo (sem lista duplicada)');
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
