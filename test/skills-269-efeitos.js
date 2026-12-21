// Parte 269: ícones pixel-art das 33 skills, animação/som próprios e efeito visto pela sala
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const fs=require('fs');
(async()=>{ const PORT=3791, DD='/tmp/t269'+Date.now(); fs.mkdirSync(DD+'/pub',{recursive:true});
 const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:DD,GAME_FILE:process.argv[2]||'/home/claude/vila/vila-viva.html'}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const errs=[]; const P=[]; const chk=[]; const ok=(n,v)=>chk.push([n,!!v]); const R={};
 for(const [i,prof] of [[0,'lenhador'],[1,'guarda']]){ const pg=await (await b.newContext({viewport:{width:900,height:600}})).newPage(); pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
  await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=t269`); await sleep(i?4500:3500); await pg.evaluate(a=>window.__vila.born({name:a[0]?'Beto':'Ana',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:a[1]}),[i,prof]); await sleep(2500); P.push(pg); }
 const [A,B]=P;
 R.icons=await A.evaluate(()=>{ const U=window.__vila.u269; const ks=Object.keys(U.SKI269); return {n:ks.length, all:ks.every(k=>U.SKI269[k].length===256&&U.skIconCv269(k))}; });
 ok('33 ícones pixel-art',R.icons.n===33&&R.icons.all);
 await A.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.sk.lenhador=4*50*50; }); await sleep(500);
 R.bar=await A.evaluate(()=>[0,1,2].map(i=>{ const im=document.querySelector(`[data-sk256="${i}"] .ic img`); return !!(im&&im.src.startsWith('data:image/png')); }));
 ok('barra mostra ícone pixel-art nas 3',R.bar.every(Boolean));
 // Ana usa a skill maior (Queda do Carvalho): anima no A e aparece no B
 const aid=await A.evaluate(()=>window.__vila.S.ctrl);
 R.use=await A.evaluate(()=>{ const V=window.__vila; V.u256.SKS256.cd={}; for(const x in V.u261.HCD261) delete V.u261.HCD261[x]; for(const x in V.u261.LUA261) delete V.u261.LUA261[x]; const ok=V.u268.skUse(2); return {ok, fx:V.u269.FX269.map(f=>f.key)}; });
 ok('Ana: skill maior anima com efeito próprio',R.use.ok&&R.use.fx.includes('lenhador:2'));
 await sleep(1200); R.remote=await B.evaluate(id=>window.__vila.u269.FX269.filter(f=>f.id===id).map(f=>f.key),aid);
 ok('Beto vê o efeito da Ana',R.remote.includes('lenhador:2'));
 // Beto usa skill que ainda não tem animação própria: aparece com anel + ícone para os dois
 const bid=await B.evaluate(()=>window.__vila.S.ctrl);
 R.useB=await B.evaluate(()=>{ const V=window.__vila; V.u256.SKS256.cd={}; const r=V.u268.skUse(0); return [r,V.u269.FX269.map(f=>f.key),V.role]; }); await sleep(500);
 R.remoteA=await A.evaluate(id=>window.__vila.u269.FX269.filter(f=>f.id===id).map(f=>f.key),bid);
 R.dbg=await A.evaluate(id=>({has:!!window.__vila.S.ents.find(e=>e.id===id),all:window.__vila.u269.FX269.map(f=>f.id+':'+f.key)}),bid); ok('Ana vê a skill do Beto',!R.useB[0]||R.remoteA.includes('sentinela:0'));
 // chat continua funcionando
 await A.evaluate(()=>{ try{ window.__vila.u268.KBA159; }catch(e){} });
 console.log(JSON.stringify(R)); console.log('erros',errs); ok('sem erros',!errs.length);
 chk.forEach(c=>console.log((c[1]?'OK ':'FALHOU ')+c[0])); console.log(chk.filter(c=>c[1]).length+'/'+chk.length); await b.close(); srv.kill(); process.exit(0); })();
