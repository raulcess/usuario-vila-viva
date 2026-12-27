const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const D='/tmp/claude-0/-home-claude/4eb15357-253f-5a1e-9286-fdd904f1ac26/scratchpad/';
(async()=>{ const PORT=3810; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/t'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const reg=async n=>(await (await fetch(`http://localhost:${PORT}/api/registrar`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nick:n,senha:'senha12345'})})).json());
 const ra=await reg('anaN'), rb=await reg('betoS'); const b=await chromium.launch(); const errs=[];
 const open=async(acc,sala)=>{ const pg=await (await b.newContext({viewport:{width:1366,height:800}})).newPage(); pg.on('pageerror',e=>errs.push(sala+' '+e.message)); await pg.addInitScript(t=>{ localStorage.setItem('vila-viva-tut','1'); if(t){ localStorage.setItem('vila-tok',t.tok); localStorage.setItem('vila-nick',t.nick); } },acc); await pg.goto(`http://localhost:${PORT}/?sala=${sala}`+(acc?'':'&visitante=1')); await sleep(6000); await pg.evaluate(n=>window.__vila.born({name:n,sn:'Teste',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'}),sala); await sleep(3000); return pg; };
 const A=await open(ra,'norte'), B=await open(rb,'sul'); const out={};
 // A convida pela interface
 await A.keyboard.press('v'); await sleep(300); await A.click('#tabs [data-grp="economia"]'); await sleep(200); await A.click('#tabs [data-tab="comercio"]'); await sleep(2500);
 out.opts=await A.evaluate(()=>[...document.querySelectorAll('#lkSel102 option')].map(o=>o.value)); await A.selectOption('#lkSel102','sul'); await A.click('[data-lk="inv"]'); await sleep(1500);
 out.aEnv=await A.evaluate(()=>JSON.stringify(window.__vila.lk102().env)); out.bConv=await B.evaluate(()=>JSON.stringify(window.__vila.lk102()&&window.__vila.lk102().conv));
 out.bToast=await B.evaluate(()=>document.getElementById('toast').textContent);
 await B.keyboard.press('v'); await sleep(300); await B.click('#tabs [data-grp="economia"]'); await sleep(200); await B.click('#tabs [data-tab="comercio"]'); await sleep(1500); await B.screenshot({path:D+'p102_convite.png',clip:{x:880,y:0,width:486,height:800}});
 await B.click('[data-lk="ok:norte"]'); await sleep(1500);
 out.pares=[await A.evaluate(()=>JSON.stringify(window.__vila.lk102().pares)),await B.evaluate(()=>JSON.stringify(window.__vila.lk102().pares))];
 // caravana de A para B
 const a0=await A.evaluate(()=>{ const S=window.__vila.S; S.stock.madeira=10000; S.stock.pedra=10000; return S.stock.madeira; });
 const b0=await B.evaluate(()=>{ const S=window.__vila.S; return {m:S.stock.madeira,p:S.stock.pedra}; });
 await A.evaluate(()=>window.__vila.lkDaily102()); await sleep(2500);
 out.aLog=await A.evaluate(()=>window.__vila.S.log.slice(0,5).map(l=>l.txt).find(t=>t.includes('partiu'))||null);
 out.bLog=await B.evaluate(()=>window.__vila.S.log.slice(0,6).map(l=>l.txt).find(t=>t.includes('Chegou uma caravana'))||null);
 out.bStock=await B.evaluate(b0=>{ const S=window.__vila.S; return {dm:S.stock.madeira-b0.m,dp:S.stock.pedra-b0.p}; },b0);
 const a1=await A.evaluate(()=>window.__vila.S.stock.madeira); await A.evaluate(()=>window.__vila.lkDaily102()); await sleep(1500); out.rate=(await A.evaluate(()=>window.__vila.S.stock.madeira))===a1;
 // visitante não convida
 const V=await open(null,'leste'); await V.evaluate(()=>window.__vila.netEmit('lk',{k:'inv',to:'norte'})); await sleep(1200); out.visitor=await V.evaluate(()=>document.getElementById('toast').textContent);
 console.log(JSON.stringify(out,null,1)); console.log('erros',JSON.stringify(errs)); await b.close(); srv.kill(); process.exit(0); })();
