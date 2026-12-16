// Partes 106–107: aba Sala com botões e conselho com votação, entre anfitrião e convidado.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const PORT=3781; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/tc'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>localStorage.setItem('vila-viva-tut','1'); const errs=[]; const out={};
 const H=await (await b.newContext()).newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); await H.addInitScript(init); await H.goto('http://localhost:'+PORT+'/?visitante=1&sala=t1070'); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext()).newPage(); G.on('pageerror',e=>errs.push('G '+e.message)); await G.addInitScript(init); await G.goto('http://localhost:'+PORT+'/?visitante=1&sala=t1070'); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3500);
 out.roles=[await H.evaluate(()=>String(window.__vila.role)),await G.evaluate(()=>String(window.__vila.role))];
 const gid=await G.evaluate(()=>window.__vila.S.ctrl);
 // Sala no anfitrião: vê o convidado e muda a permissão por botão
 await H.evaluate(()=>window.__vila.p106.openSheet('vila','sala')); await sleep(500);
 out.salaH=await H.evaluate(gid=>{ const t=document.getElementById('sheetBody').innerText; const bt=document.querySelector(`[data-p106="${gid}:0"]`); if(bt) bt.click(); return {beto:/Beto Lima/.test(t), botao:!!bt, perm:window.__vila.S.perm89&&window.__vila.S.perm89[gid]}; },gid);
 await sleep(2500);
 out.convidadoSoOlha=await G.evaluate(()=>{ const V=window.__vila; V.p106.openSheet('vila','conselho'); return /Quem só olha não propõe/.test(document.getElementById('sheetBody').innerText); });
 await H.evaluate(gid=>{ document.querySelector(`[data-p106="${gid}:1"]`).click(); },gid); await sleep(2500);
 // convidado propõe por botão
 await G.evaluate(()=>window.__vila.p106.renderSheet()); await sleep(300);
 out.propor=await G.evaluate(()=>{ const bt=document.querySelector('[data-cp107^="pol:"]'); if(!bt) return null; const v=bt.dataset.cp107; bt.click(); return v; });
 await sleep(3500);
 out.hostVe=await H.evaluate(()=>{ const c=window.__vila.S.cons107; return c?{k:c.k,v:c.v,bn:c.bn,vt:Object.keys(c.vt).length}:null; });
 out.toastH=await H.evaluate(()=>document.getElementById('toast').textContent);
 // anfitrião vota Sim pelo botão; com os dois votando, decide na hora (prefeito NPC também vota)
 await H.evaluate(()=>{ window.__vila.p106.openSheet('vila','conselho'); }); await sleep(400);
 out.votou=await H.evaluate(()=>{ const bt=document.querySelector('[data-cv107="1"]'); if(bt){ bt.click(); return true; } return false; }); await sleep(2500);
 out.result=await H.evaluate(pv=>{ const S=window.__vila.S, h=(S.consH107||[]).slice(-1)[0]; return {aberta:!!S.cons107, h, pol:S.policy, log:S.log.slice(0,6).map(l=>l.txt).find(t=>/conselho (aprovou|recusou)/.test(t))||null}; });
 await sleep(2500);
 out.guestHist=await G.evaluate(()=>{ const S=window.__vila.S; return {h:(S.consH107||[]).length, pol:S.policy, aberta:!!S.cons107}; });
 out.cdGuest=await G.evaluate(()=>{ window.__vila.p106.renderSheet(); return /já propôs hoje/.test(document.getElementById('sheetBody').innerText); });
 // ficha do convidado no anfitrião mostra bloco de jogador
 out.ficha=await H.evaluate(gid=>{ const V=window.__vila; const t=V.p106.salaHTML106(V.S.ents.find(e=>e.id===V.S.ctrl)); return /Silenciar no chat/.test(t); },gid);
 console.log(JSON.stringify(out,null,1)); console.log('erros',errs);
 const r=out.result, ok=out.roles[0]==='host'&&out.roles[1]==='guest'&&out.salaH.beto&&out.salaH.botao&&out.salaH.perm===0&&out.convidadoSoOlha&&out.propor&&out.hostVe&&out.hostVe.vt===1&&/Votação no conselho/.test(out.toastH)&&out.votou&&!r.aberta&&r.h&&r.h.y>=2&&r.log&&out.guestHist.h===1&&out.guestHist.pol===r.pol&&out.cdGuest&&out.ficha&&!errs.length&&(r.h.ok?r.pol===out.propor.slice(4):true);
 console.log(ok?'OK conselho107':'FALHOU conselho107'); await b.close(); srv.kill(); process.exit(0); })();
