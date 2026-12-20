const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(2500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(1500);
 const strip=h=>h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
 const h0=await pg.evaluate(()=>{ const V=window.__vila; V.u225.CAD().bs={}; return V.u225.bestHTML225(V.S.ents.find(e=>e.id===V.S.ctrl)); });
 chk(/0\/\d+ avistadas/.test(strip(h0))&&/Ainda não avistada/.test(h0),'começa vazio, sem revelar nomes',strip(h0).slice(0,120));
 // aparece perto: avistar
 await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const a=V.mkAnimal('sapo',p.x+2,p.y); a.id=99001; S.animals.push(a); });
 await sleep(2600);
 let h=strip(await pg.evaluate(()=>{ const V=window.__vila; return V.u225.bestHTML225(V.S.ents.find(e=>e.id===V.S.ctrl)); }));
 chk(/Sapo-boi venenoso avistada|Sapo-boi venenoso avistado/.test(h)&&/Onde: grama perto da água/.test(h),'avistar revela onde e quando',h.slice(0,300));
 chk(/Materiais: desconhecidos/.test(h)&&/Como enfrentar: desconhecido \(0\/3/.test(h),'materiais e como enfrentar começam desconhecidos');
 // derrotar 3x
 for(let i=0;i<3;i++){ await pg.evaluate(i=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const a=V.mkAnimal('sapo',p.x+1,p.y); a.id=99100+i; S.animals.push(a); a.hp=.1; V.u197.hit(a.id); },i); await sleep(300); }
 h=strip(await pg.evaluate(()=>{ const V=window.__vila; return V.u225.bestHTML225(V.S.ents.find(e=>e.id===V.S.ctrl)); }));
 const n=await pg.evaluate(()=>window.__vila.u225.bsOf225('sapo').n);
 chk(n>=3,'derrotas contadas',n); chk(/Materiais: veneno \(usado em/.test(h),'conhecida mostra materiais e uso',h.match(/Materiais: [^·]*·?[^C]*/)&&h.match(/Materiais: [^C]*/)[0]);
 chk(/Como enfrentar: Envenena: leve antídoto/.test(h)&&/fuja/.test(h),'estudada mostra como enfrentar e que fugir vale',h.match(/Como enfrentar: [^C]*/)&&h.match(/Como enfrentar: .{0,160}/)[0]);
 // aba existe
 await pg.keyboard.press('KeyC'); await sleep(300); const tabs=await pg.evaluate(()=>[...document.querySelectorAll('#tabs .tab, #tabs button')].map(b=>b.textContent));
 chk(tabs.includes('Bestiário'),'aba Bestiário no Caderno',tabs);
 chk(!(await pg.evaluate(()=>JSON.stringify(window.__vila.S).includes('"bs"'))),'bestiário não entra no save da sala');
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
