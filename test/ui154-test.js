const {chromium,devices}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const errs=[];const o={};
const p=await (await b.newContext({viewport:{width:837,height:687}})).newPage(); p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('vila-viva-tut','1');localStorage.setItem('vila-tips144','{"dt":1,"obra":1,"oficina":1,"troca":1,"cais":1,"noite":1}');}); await p.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')+''); await sleep(1500); await p.evaluate(()=>window.__vila.born({name:'Gael',fem:false,hair:'#222',skin:'#c68642',prof:'coletor'})); await sleep(1500);
await p.screenshot({path:'/tmp/s154auto.png'});
await p.click('#cfgBtn'); await sleep(400); o.opts=await p.evaluate(()=>[...document.querySelectorAll('[data-ui154]')].map(b=>b.textContent+(b.getAttribute('aria-selected')==='true'?'*':'')));
await p.screenshot({path:'/tmp/s154cfg.png'});
await p.click('[data-ui154="72"]'); await sleep(300); o.z=await p.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--ui154')); o.saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('vila-viva-prefs')||'{}').ui154);
await p.keyboard.press('Escape'); await p.evaluate(()=>{ const c=document.getElementById('cfg86'); if(c) c.remove(); }); await sleep(300); await p.screenshot({path:'/tmp/s154peq.png'});
// botões ainda clicáveis
await p.click('#villageBtn'); await sleep(400); o.vilaAbriu=await p.evaluate(()=>!!document.querySelector('.sheet.open, #sheet:not([hidden]), .sheet:not([hidden])')); 
const m=await (await b.newContext({...devices['iPhone 13']})).newPage(); m.on('pageerror',e=>errs.push(e.message)); await m.addInitScript(()=>{localStorage.setItem('vila-viva-tut','1');}); await m.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')+''); await sleep(1500); await m.evaluate(()=>window.__vila.born({name:'Gael',fem:false,hair:'#222',skin:'#c68642',prof:'coletor'})); await sleep(800);
o.mobZ=await m.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--ui154'));
console.log(JSON.stringify(o),'ERROS',JSON.stringify(errs)); await b.close(); })();
