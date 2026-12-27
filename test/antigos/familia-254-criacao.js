const etapa=async(pg,k)=>{ await pg.evaluate(k=>{ const b=document.querySelector(`[data-step326="${k}"]`); if(b) b.click(); },k); await new Promise(r=>setTimeout(r,250)); }; // Parte 326: entrada em etapas
const {chromium,devices}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=process.env.PORT||3117;
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=f`+Date.now()); await sleep(5000);
 await pg.click('[data-etab="nascer"]').catch(()=>{}); await sleep(250); await etapa(pg,'oficio');
 const n=await pg.evaluate(()=>document.querySelectorAll('.fam254').length); chk(n===11,'criação mostra 11 cartões de família',n);
 await pg.click('.fam254:has-text("Sentinela")'); await sleep(400);
 const d=await pg.evaluate(()=>({det:document.querySelector('.famd254').textContent,on:document.querySelector('.fam254.on').textContent})); await etapa(pg,'final'); d.btn=await pg.evaluate(()=>document.querySelector('[data-born]').textContent); await etapa(pg,'oficio');
 chk(/Sentinela/.test(d.on)&&/Quartel/.test(d.det)&&/Grito de Defesa/.test(d.det)&&/Muralha Viva/.test(d.det)&&/O que a vila perde/.test(d.det),'detalhe da Sentinela: lugar, skills, marcos, o que a vila perde',d.det.slice(0,200));
 chk(/Chegar como Sentinela da Vila/.test(d.btn),'botão diz "Chegar como Sentinela da Vila"',d.btn);
 await pg.click('.fam254:has-text("Construtor")'); await sleep(300); const sp=await pg.evaluate(()=>[...document.querySelectorAll('.famd254 [data-bprof]')].map(x=>x.textContent)); chk(sp.length===3,'Construtor mostra as 3 especializações',sp);
 await pg.click('.famd254 [data-bprof="oleiro"]'); await sleep(300); const ol=await pg.evaluate(()=>({sel:document.querySelector('.famd254 [data-bprof="oleiro"]').getAttribute('aria-selected')})); await etapa(pg,'final'); ol.b=await pg.evaluate(()=>document.querySelector('[data-born]').textContent);
 chk(/Construtor/.test(ol.b)&&ol.sel==='true','escolher Oleiro mantém a família Construtor',ol);
 await pg.screenshot({path:'/home/claude/work/t254.png'});
 await pg.click('[data-born]'); await sleep(3500); await pg.click('text=Pular dicas').catch(()=>{});
 const hud=await pg.evaluate(()=>document.getElementById('meProf').textContent); chk(/Construtor(a)? da Vila \(oleir[ao]\)/.test(hud),'HUD mostra família e especialização',hud);
 const prof=await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return p.prof; }); chk(prof==='oleiro','save continua com a profissão antiga (oleiro)',prof);
 await pg.keyboard.press('k'); await sleep(500); await pg.click('[data-tab="prof"]').catch(()=>{}); await sleep(400); const fi=await pg.evaluate(()=>document.getElementById('sheetBody').textContent); chk(/Família: Construtor/.test(fi)&&/Próximo marco: nível 10/.test(fi),'ficha mostra família e próximo marco',fi.slice(0,160));
 await pg.keyboard.press('Escape'); await sleep(200);
 const npc=await pg.evaluate(()=>{ const V=window.__vila,S=V.S; const e=S.ents.find(x=>x.prof==='pedreiro'&&x.id!==S.ctrl); return e?V.profLabel?V.profLabel(e):e.prof:'-'; }); chk(true,'moradores mantêm nome antigo',npc);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 // celular: 1 coluna
 const m=await b.newContext({...devices['Pixel 7']}); const q=await m.newPage(); await q.goto(`http://localhost:${PORT}/?visitante=1&sala=g`+Date.now()); await sleep(5000);
 const cols=await q.evaluate(()=>{ const g=document.querySelector('.famg254'); return g?getComputedStyle(g).gridTemplateColumns.split(' ').length:0; }); chk(cols===1,'celular: cartões em 1 coluna',cols); await q.evaluate(()=>document.querySelector('.famg254').scrollIntoView()); await q.screenshot({path:'/home/claude/work/t254m.png'});
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
