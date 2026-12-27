const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
const PORT=+(process.argv[2]||3951), SALA='q'+Date.now(), DD='/tmp/t216-'+Date.now(); let srv=null;
const start=()=>{ srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:DD}),stdio:'ignore'}); };
(async()=>{ start(); await sleep(1500); const b=await chromium.launch(); const P=[]; const errs=[];
 for(let i=0;i<3;i++){ const c=await b.newContext({viewport:{width:900,height:560}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(i+':'+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"snd":0}'); window.__T=[]; new MutationObserver(()=>{ const t=document.getElementById('toast'); if(t&&t.textContent&&window.__T[window.__T.length-1]!==t.textContent) window.__T.push(t.textContent); }).observe(document,{subtree:true,childList:true,characterData:true}); });
  await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(3000); for(let w=0;w<60;w++){ if(['guest','host'].includes(await pg.evaluate(()=>window.__vila.role))) break; await sleep(500); }
  await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),['Hana','Gil','Iara'][i]); await sleep(1500); P.push(pg); }
 const KEEP=setInterval(()=>{ for(const p of P) if(!p.isClosed()) p.keyboard.press('Shift').catch(()=>{}); },3000);
 chk((await P[0].evaluate(()=>window.__vila.role))==='host','primeiro é anfitrião');
 await P[0].close(); await sleep(9000);
 const roles=await Promise.all(P.slice(1).map(p=>p.evaluate(()=>window.__vila.role))); const nh=P[roles.indexOf('host')+1], gs=P[roles.indexOf('guest')+1];
 const T=gs?await gs.evaluate(()=>window.__T):[]; const T2=nh?await nh.evaluate(()=>window.__T):[];
 chk(roles.includes('host')&&roles.includes('guest'),'outro assumiu',roles);
 chk(T.some(t=>/(Hana|Gil|Iara) agora hospeda a vila/.test(t)),'convidado vê quem passou a hospedar',T.filter(t=>/hosped/.test(t)));
 chk(T2.some(t=>/seu computador hospeda/.test(t)),'novo anfitrião é avisado',T2.filter(t=>/hosped/.test(t)));
 // queda e volta da conexão
 srv.kill(); await sleep(4000); start(); await sleep(14000);
 const T3=await Promise.all([nh,gs].map(p=>p.evaluate(()=>window.__T)));
 chk(T3.every(L=>L.some(t=>/De volta à sala/.test(t))),'avisa ao voltar depois da queda',T3.map(L=>L.slice(-3)));
 const R2=await Promise.all([nh,gs].map(p=>p.evaluate(()=>window.__vila.role))); chk(R2.filter(r=>r==='host').length===1,'depois da queda continua 1 anfitrião só',R2); const B2=await Promise.all([nh,gs].map(p=>p.evaluate(()=>window.__vila.S.blds?Object.keys(window.__vila.S.blds).length:0))); chk(B2[0]===B2[1],'os dois veem os mesmos prédios',B2);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 clearInterval(KEEP); console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
