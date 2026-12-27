const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(3000);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'pescador'})); await sleep(1500);
 await pg.click('button:has-text("Personagem")'); await sleep(600);
 const sv=await pg.$('[data-go248]'); chk(!!sv,'Ficha do Personagem tem botão "Save e conta"'); await sv.click(); await sleep(600);
 const t=await pg.evaluate(()=>{ const a=[...document.querySelectorAll('.tab[aria-selected="true"],[role=tab][aria-selected="true"]')].map(x=>x.textContent.trim()); return {a,body:document.getElementById('sheetBody').textContent.slice(0,400)}; });
 chk(t.a.some(x=>/Personagem e save/.test(x)),'leva à aba Personagem e save',t.a);
 await pg.keyboard.press('Escape'); await sleep(300); await pg.click('button:has-text("Caderno")'); await sleep(800);
 const c=await pg.evaluate(()=>{ const leg=document.getElementById('rqleg248'); const secs=[...document.getElementById('sheetBody').querySelectorAll('.sec')].map(x=>x.textContent.trim()); return {leg:leg&&leg.textContent,secs}; });
 chk(c.leg&&c.secs.some(x=>/^📅 Tarefas do dia/.test(x)),'Caderno: legenda dos tipos e ícone na tarefa do dia',c);
 chk(c.secs.some(x=>/Novidades para descobrir/.test(x))||!c.secs.some(x=>/Para descobrir/.test(x)),'lista de novidades com nome claro',c.secs);
 await pg.screenshot({path:'/home/claude/work/t248.png'});
 // reabrir não duplica ícones
 await pg.keyboard.press('Escape'); await sleep(200); await pg.click('button:has-text("Caderno")'); await sleep(800); await pg.click('button:has-text("Conquistas")').catch(()=>{}); await sleep(300); await pg.click('button:has-text("Missões")').catch(()=>{}); await sleep(600);
 const d=await pg.evaluate(()=>[...document.getElementById('sheetBody').querySelectorAll('.sec')].map(x=>x.textContent.trim()).filter(x=>/📅/.test(x))); chk(d.length===1&&!/📅 📅/.test(d[0]),'sem ícone duplicado ao reabrir',d);
 // Vila → Economia: comércio e caravanas ganham ícone
 await pg.keyboard.press('Escape'); await sleep(200); await pg.click('button:has-text("Vila")'); await sleep(600); await pg.click('button:has-text("Economia")').catch(()=>{}); await sleep(400);
 const e=await pg.evaluate(()=>{ const out=[]; for(const t of [...document.querySelectorAll('.tab')].filter(b=>b.offsetParent)){ out.push(t.textContent.trim()); } return out; }); 
 await pg.click('.tab:has-text("Comércio")').catch(()=>{}); await sleep(500); const e2=await pg.evaluate(()=>[...document.getElementById('sheetBody').querySelectorAll('.sec')].map(x=>x.textContent.trim()).filter(x=>/🐪|📦/.test(x))); chk(e2.length>=1,'Economia → Comércio: caravanas/encomendas com ícone',e2);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
