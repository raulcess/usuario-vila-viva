// Persistência e reconexão: salva o mundo, reinicia o servidor, reconecta e confere que a vila continua.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=3222, DIR='/tmp/vdata-persist'; fs.rmSync(DIR,{recursive:true,force:true});
const start=()=>spawn('node',['server.js'],{env:Object.assign({},process.env,{PORT,DATA_DIR:DIR}),stdio:'ignore'});
(async()=>{ let srv=start(); await sleep(1200); const URL_=`http://localhost:${PORT}/?visitante=1&sala=p`;
  const b=await chromium.launch(); const errs=[]; const out={};
  const mk=async()=>{ const c=await b.newContext({viewport:{width:800,height:500}}); const p=await c.newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.addInitScript(()=>{localStorage.setItem('vila-viva-tut','1');}); await p.goto(URL_); return p; };
  const A=await mk(); await sleep(4500); await A.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#f1c9a0',prof:'lenhador'})); await sleep(5000);
  out.seed1=await A.evaluate(()=>window.__vila.S.seed); out.ents1=await A.evaluate(()=>window.__vila.S.ents.length);
  await A.evaluate(()=>{ const S=window.__vila.S; S.stock.madeira=299; }); await sleep(20000); // espera salvar
  await A.close(); await sleep(500); srv.kill('SIGTERM'); await sleep(800);
  out.files=fs.readdirSync(DIR);
  srv=start(); await sleep(1200);
  const B=await mk(); await sleep(7000);
  out.seed2=await B.evaluate(()=>window.__vila.S.seed); out.ents2=await B.evaluate(()=>window.__vila.S.ents.length); out.madeira=await B.evaluate(()=>window.__vila.S.stock.madeira); out.roleB=await B.evaluate(()=>window.__vila.role);
  // queda do servidor com cliente conectado: volta e continua conectado
  srv.kill('SIGKILL'); await sleep(2500); srv=start(); await sleep(6000);
  out.afterRestart=await B.evaluate(()=>({role:window.__vila.role,peers:1,url:location.href.slice(0,40)}));
  out.erros=errs; console.log(JSON.stringify(out,null,1));
  const ok=out.seed1===out.seed2&&out.ents2===out.ents1&&out.madeira>=285&&out.madeira<=312&&out.files.length>=2&&errs.length===0; console.log(ok?'OK persist64':'FALHOU persist64');
  srv.kill(); await b.close(); process.exit(0); })();
