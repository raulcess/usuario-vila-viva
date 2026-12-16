// Parte 110: anfitrião pelo melhor desempenho. Fica com quem está bem; troca quando o anfitrião fica fraco e há alguém melhor.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const fs=require('fs');
(async()=>{ const PORT=3783, DD='/tmp/tap'+Date.now(); fs.mkdirSync(DD+'/pub',{recursive:true});
 const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:DD,GAME_FILE:process.env.GAME_FILE||'/home/claude/usuario-vila-viva/public/vila-viva.html'}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>localStorage.setItem('vila-viva-tut','1'); const errs=[]; const P=[]; const out={};
 for(const [i,n] of [['Ana','Reis'],['Beto','Lima'],['Caio','Prado']].entries()){ const pg=await (await b.newContext({viewport:{width:800,height:500}})).newPage(); pg.on('pageerror',e=>errs.push(n[0]+' '+e.message)); await pg.addInitScript(init); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=tap`); await sleep(i?5000:3500);
  await pg.evaluate(n=>window.__vila.born({name:n[0],sn:n[1],fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'}),n); await sleep(2500); P.push(pg); }
 const roles=async()=>Promise.all(P.map(p=>p.evaluate(()=>String(window.__vila.role))));
 out.inicio=await roles();
 const all=async f=>{ for(const p of P) await p.evaluate(f); };
 await all(()=>{ window.__vila.q109.ten(1000); window.__vila.q109.set(1); }); await sleep(3000);
 // 1) convidado bom não toma o lugar de anfitrião ok
 await P[2].evaluate(()=>window.__vila.q109.set(0)); await sleep(6000); out.fica=await roles();
 // 2) anfitrião fraco e convidado bom: troca para o bom
 const dayA=await P[0].evaluate(()=>window.__vila.S.day+window.__vila.S.t);
 await P[0].evaluate(()=>window.__vila.q109.set(2)); await sleep(8000); out.troca=await roles();
 out.mundoSegue=await P[2].evaluate(d=>window.__vila.S.day+window.__vila.S.t>d,dayA);
 // 3) não volta: antigo anfitrião melhora, novo fica ok
 await P[0].evaluate(()=>window.__vila.q109.set(0)); await P[2].evaluate(()=>window.__vila.q109.set(1)); await sleep(6000); out.estavel=await roles();
 // 4) tempo mínimo: com 3 min exigidos, anfitrião fraco recente não é trocado
 await all(()=>window.__vila.q109.ten(180000)); await P[2].evaluate(()=>window.__vila.q109.set(2)); await sleep(8000); out.tempoMin=await roles();
 console.log(JSON.stringify(out)); console.log('erros',errs);
 const ok=out.inicio.join()==='host,guest,guest'&&out.fica.join()==='host,guest,guest'&&out.troca[0]==='guest'&&out.troca.filter(r=>r==='host').length===1&&out.troca[2]==='host'&&out.mundoSegue&&out.estavel.join()===out.troca.join()&&out.tempoMin.join()===out.troca.join()&&!errs.length;
 console.log(ok?'OK anfitriao pc':'FALHOU anfitriao pc'); await b.close(); srv.kill(); process.exit(0); })();
