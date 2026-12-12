const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:900,height:600}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{localStorage.setItem('vila-viva-tut','1');}); await p.goto('http://localhost:3111/?visitante=1&sala=ui'+Date.now()); await sleep(4500);
 await p.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#f1c9a0',prof:'lenhador'})); await sleep(2500);
 const html=await p.evaluate(()=>{ window.__vila.openSheet('vila','mundo'); return document.getElementById('sheet')?document.getElementById('sheet').innerText:document.body.innerText; });
 const r={link:/Link da sala/.test(html),copy:/Copiar link/.test(html),mundo:/Mundo compartilhado/.test(html),errs};
 console.log(JSON.stringify(r)); console.log(r.link&&r.copy&&!errs.length?'OK ui64':'FALHOU ui64'); await b.close(); process.exit(0); })();
