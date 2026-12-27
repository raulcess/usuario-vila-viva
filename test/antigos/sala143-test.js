// Parte 143: lobby — criar vila, voltar ao lobby pelo jogo, configurações no lobby, só quem criou exclui (com dupla verificação), quem está dentro sai.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const fs=require('fs'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
process.on('exit',()=>{ try{ srvG&&srvG.kill(); }catch(e){} }); let srvG=null;
(async()=>{ const PORT=3830, DATA='/tmp/s143'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:DATA}),stdio:'ignore'}); srvG=srv; await sleep(1500);
 const b=await chromium.launch(); const errs=[]; const R={};
 const mk=async()=>{ const pg=await (await b.newContext({viewport:{width:1000,height:760}})).newPage();  pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs',JSON.stringify({ask134:0,snd:0})); }); await pg.goto(`http://localhost:${PORT}/`); await sleep(1500); return pg; };
 const A=await mk(); await A.click('text=Jogar sem conta'); await sleep(800);
 R.cfgLobby=await A.evaluate(()=>{ const bt=[...document.querySelectorAll('#vv button')].find(x=>/Configura/.test(x.textContent)); if(!bt) return 'sem botão'; bt.click(); const o=document.getElementById('cfg86'); return !!o&&+getComputedStyle(o).zIndex>99999; });
 await A.keyboard.press('Escape'); await sleep(300); R.cfgClosed=await A.evaluate(()=>!document.getElementById('cfg86')); await A.fill('#vv input','teste-dono'); await A.click('#vv button.pri:has-text("Criar vila")'); await sleep(5000);
 await A.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(6000);
 // volta ao lobby pelo botão das configurações do jogo
 await A.evaluate(()=>document.getElementById('cfgBtn').click()); await sleep(400); R.lobbyBtn=await A.evaluate(()=>!!document.querySelector('#cfg86 [data-lobby143]'));
 await A.evaluate(()=>document.querySelector('#cfg86 [data-lobby143]').click()); await sleep(4000);
 R.inLobby=await A.evaluate(()=>!!document.getElementById('vv')&&/Escolha uma vila/.test(document.getElementById('vv').textContent));
 await sleep(1500); R.mine=await A.evaluate(()=>{ const t=document.getElementById('vv').textContent; return /Suas vilas/.test(t)&&/criada por você/.test(t)&&!![...document.querySelectorAll('#vv button')].find(x=>x.textContent==='Excluir'); });
 // outra pessoa entra na vila e não vê "Excluir"
 const B=await mk(); await B.click('text=Jogar sem conta'); await sleep(2500); R.otherNoDel=await B.evaluate(()=>!/criada por você/.test(document.getElementById('vv').textContent)&&![...document.querySelectorAll('#vv button')].find(x=>x.textContent==='Excluir'));
 await B.click('#vv .room:not(.praca) button.pri'); await sleep(6000); await B.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 // B tenta excluir pela API com a chave dela: proibido
 R.otherApi=await B.evaluate(()=>fetch('/api/sala/excluir',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({sala:'teste-dono',confirma:'teste-dono',own:localStorage.getItem('vila-own')})}).then(r=>r.status));
 // A: excluir exige digitar o nome
 await A.evaluate(()=>[...document.querySelectorAll('#vv button')].find(x=>x.textContent==='Excluir').click()); await sleep(400);
 R.disabledFirst=await A.evaluate(()=>[...document.querySelectorAll('#vv button')].find(x=>/para sempre/.test(x.textContent)).disabled);
 await A.fill('#vv input','teste-errado'); R.stillDisabled=await A.evaluate(()=>[...document.querySelectorAll('#vv button')].find(x=>/para sempre/.test(x.textContent)).disabled);
 await A.fill('#vv input','teste-dono'); await A.evaluate(()=>[...document.querySelectorAll('#vv button')].find(x=>/para sempre/.test(x.textContent)).click()); await sleep(3000);
 R.deletedMsg=await A.evaluate(()=>/foi excluída/.test(document.getElementById('vv').textContent));
 R.gone=await A.evaluate(()=>fetch('/api/salas').then(r=>r.json()).then(d=>!d.salas.some(s=>s.sala==='teste-dono')));
 await sleep(2000); R.kickedB=await B.evaluate(()=>!!document.getElementById('vv')&&/excluída/.test(document.getElementById('vv').textContent));
 R.files=fs.readdirSync(DATA).filter(f=>f.startsWith('teste-dono__')).length;
 console.log(JSON.stringify(R),errs.slice(0,3));
 const ok=R.cfgLobby===true&&R.lobbyBtn&&R.inLobby&&R.mine&&R.otherNoDel&&R.otherApi===403&&R.disabledFirst&&R.stillDisabled&&R.deletedMsg&&R.gone&&R.kickedB&&R.files===0&&!errs.length;
 console.log(ok?'OK sala143':'FALHOU sala143'); await b.close(); srv.kill(); process.exit(0); })();
