// Parte 111: Mochila (o que você carrega) separada do Personagem (quem você é).
const {chromium,devices}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const SP=process.argv[2]||'/tmp';
(async()=>{ const b=await chromium.launch(); const out={}; const errs=[];
 for(const [nm,opt] of [['pc',{viewport:{width:1280,height:800}}],['cel',devices['iPhone 12']]]){
  const pg=await (await b.newContext(opt)).newPage(); pg.on('pageerror',e=>errs.push(nm+' '+e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
  await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(1500);
  const st=()=>pg.evaluate(()=>({t:document.getElementById('sheetTitle').textContent, tabs:[...document.querySelectorAll('#tabs [data-tab]')].map(x=>x.dataset.tab).join(','), on:document.querySelector('#tabs [aria-selected="true"]')?.dataset.tab, body:document.getElementById('sheetBody').innerText.slice(0,400)}));
  const o={};
  if(nm==='pc'){ await pg.keyboard.press('KeyI'); await sleep(300); o.teclaI=await st(); await pg.keyboard.press('KeyI'); await sleep(200);
   await pg.keyboard.press('KeyK'); await sleep(300); o.teclaK=await st(); await pg.screenshot({path:SP+'/perso-pc.png'}); await pg.keyboard.press('KeyK'); await sleep(200);
   await pg.click('#bagBtn'); await sleep(300); o.botao=await st(); await pg.screenshot({path:SP+'/mochila-pc.png'}); await pg.keyboard.press('Escape'); }
  await pg.click('#meChip'); await sleep(400); o.cartao=await st(); if(nm==='cel') await pg.screenshot({path:SP+'/perso-cel.png'});
  await pg.click('[data-go111="mochila"]'); await sleep(300); o.link=await st(); if(nm==='cel') await pg.screenshot({path:SP+'/mochila-cel.png'});
  await pg.click('#tabs [data-tab="bichos"]'); await sleep(200); o.bichos=await st();
  await pg.evaluate(()=>window.__vila.p106.openSheet('perso','familia')); await sleep(200); o.familia=await st();
  await pg.evaluate(()=>window.__vila.p106.openSheet('mochila','prof')); await sleep(200); o.antigoProf=await st();
  out[nm]=o; }
 const P=out.pc, C=out.cel; console.log(JSON.stringify({pc:Object.fromEntries(Object.entries(P).map(([k,v])=>[k,v.t+' | '+v.tabs+' | '+v.on])),cel:Object.fromEntries(Object.entries(C).map(([k,v])=>[k,v.t+' | '+v.tabs+' | '+v.on]))},null,1)); console.log('erros',errs);
 const mo='itens,equip,bichos', pe='ficha,prof,familia';
 const ok=P.teclaI.tabs===mo&&P.teclaI.on==='itens'&&/Moedas/i.test(P.teclaI.body)&&P.teclaK.tabs===pe&&/Ana Reis/.test(P.teclaK.t)&&/Fama/.test(P.teclaK.body)&&P.botao.on==='itens'&&C.cartao.tabs===pe&&C.link.tabs===mo&&/bichos|domar/i.test(C.bichos.body)&&C.familia.on==='familia'&&/Se eu morrer hoje/i.test(C.familia.body)&&C.antigoProf.tabs===pe&&C.antigoProf.on==='prof'&&/Carga/.test(P.teclaI.body)&&!errs.length;
 console.log(ok?'OK mochila perso':'FALHOU mochila perso'); await b.close(); })();
