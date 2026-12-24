// Fluxo no navegador: login -> lobby -> sala -> nascer -> sair -> voltar e continuar o personagem.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3556, DIR='/tmp/vlogin'+Date.now(), B='http://localhost:'+PORT;
(async()=>{ const srv=spawn('node',['server.js'],{env:Object.assign({},process.env,{PORT,DATA_DIR:DIR}),stdio:'ignore'}); await sleep(1200);
  const b=await chromium.launch(); const errs=[]; const out={}; let ok=true; const chk=(k,v)=>{ out[k]=v; if(!v) ok=false; };
  const ctx=await b.newContext({viewport:{width:900,height:640}}); const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.addInitScript(()=>{localStorage.setItem('vila-viva-tut','1');});
  await p.goto(B); await p.waitForSelector('#vv #vvn',{timeout:8000}); chk('loginVisivel',true);
  await p.click('#vv .tab:nth-child(2)'); await p.fill('#vvn','Raul_Teste'); await p.fill('#vvp','senhaforte1'); await p.click('#vv .pri'); await p.click('#ok377',{timeout:8000});
  await p.waitForSelector('#vv .room, #vv .sec',{timeout:8000}); chk('lobbyVisivel',(await p.textContent('#vv')).includes('Escolha uma vila'));
  await p.fill('#vv input[placeholder="ex.: vila-dos-amigos"]','amigos'); await p.click('#vv button.pri:has-text("Criar vila")'); await sleep(5000);
  chk('lobbyFechou',(await p.$('#vv'))===null); chk('urlSala',p.url().includes('sala=amigos'));
  await p.evaluate(()=>window.__vila.born({name:'Raulzinho',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2500);
  const st=await p.evaluate(()=>({role:window.__vila.role,lobby:window.__vila.lobby,ctrl:window.__vila.S.ctrl}));
  chk('hostJogando',st.role==='host'&&st.lobby===false);
  await p.evaluate(()=>window.__vila.openSheet('vila','mundo')); const txt=await p.evaluate(()=>document.getElementById('sheet').innerText); chk('contaNasConfig',/Conta: Raul_Teste/.test(txt)&&/Trocar de sala/.test(txt)&&/Sair da conta/.test(txt));
  await sleep(18000); // salva o mundo
  const tok=await p.evaluate(()=>localStorage.getItem('vila-tok')); await ctx.close(); await sleep(1500);
  // volta com a mesma conta em outro "aparelho"
  const ctx2=await b.newContext({viewport:{width:900,height:640}}); const q=await ctx2.newPage(); q.on('pageerror',e=>errs.push(e.message)); await q.addInitScript(([t])=>{localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-tok',t); localStorage.setItem('vila-nick','Raul_Teste');},[tok]);
  await q.goto(B+'/?sala=amigos'); await sleep(7000); chk('entraDireto',(await q.$('#vv'))===null);
  const ent=await q.evaluate(()=>document.getElementById('ecard')?document.getElementById('ecard').innerText:'');
  chk('continuar',/Continuar como\s+Raulzinho/.test(ent)); chk('semErros',errs.length===0);
  // login com senha errada
  const ctx3=await b.newContext(); const r=await ctx3.newPage(); await r.goto(B); await r.waitForSelector('#vvn'); await r.fill('#vvn','Raul_Teste'); await r.fill('#vvp','errada!!'); await r.click('#vv .pri'); await r.waitForFunction(()=>/incorretos/.test((document.querySelector('#vv')||{}).textContent||''),null,{timeout:10000}).catch(()=>0); chk('erroSenha',/incorretos/.test(await r.textContent('#vv')));
  out.errs=errs; console.log(JSON.stringify(out)); console.log(ok?'OK login65':'FALHOU login65'); await b.close(); srv.kill(); process.exit(0); })();
