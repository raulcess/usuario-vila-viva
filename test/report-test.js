'use strict';
// Sentry: o navegador só reporta em *.onrender.com e o envelope sai com o formato certo (rede interceptada)
const {chromium}=require('playwright'), {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs');
const PORT=3337, dir=fs.mkdtempSync(path.join(os.tmpdir(),'rp-')); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let fails=[]; const ck=(c,m)=>{ if(!c){ fails.push(m); console.log('FALHA',m); } };
(async()=>{ const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:'ignore'}); await sleep(1200);
 const b=await chromium.launch({args:['--host-resolver-rules=MAP teste.onrender.com 127.0.0.1']});
 async function run(host){ const p=await (await b.newContext()).newPage(); const got=[]; await p.route('**/*ingest.us.sentry.io/**',r=>{ got.push(r.request().postData()); r.fulfill({status:200,body:'{}'}); });
   await p.addInitScript(()=>{localStorage.setItem('vila-viva-tut','1');}); await p.goto('http://'+host+':'+PORT+'/?visitante=1&sala=rp'); await sleep(2500);
   await p.evaluate(()=>{ setTimeout(()=>{ throw new Error('boom-teste'); },10); }); await sleep(600); await p.evaluate(()=>{ if(window.__vvTestErr) window.__vvTestErr(); }); await sleep(600); return got; }
 const local=await run('localhost'); ck(local.length===0,'localhost não envia: '+local.length);
 const prod=await run('teste.onrender.com'); ck(prod.length>=2,'onrender envia eventos: '+prod.length);
 const txt=prod.join('\n'); ck(/boom-teste/.test(txt),'captura erro de janela'); ck(/TesteSentry/.test(txt),'evento de teste'); ck(/"sala":"rp"/.test(txt),'tag da sala');
 const ev=JSON.parse(prod[0].split('\n')[2]); ck(ev.exception&&ev.exception.values[0].value&&ev.platform==='javascript','formato do evento');
 console.log(fails.length?'FALHAS '+fails.length:'OK report69'); await b.close(); srv.kill(); process.exit(fails.length?1:0); })();
