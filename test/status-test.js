'use strict';
// M03: /api/status, /status e /api/admin/saude (sem Redis; senha de teste)
const {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs'), WebSocket=require('ws');
const PORT=3335, dir=fs.mkdtempSync(path.join(os.tmpdir(),'st-'));
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,ADMIN_KEY:'segredo-teste',UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let fails=[];
const ck=(c,m)=>{ if(!c){ fails.push(m); console.log('FALHA',m); } };
(async()=>{ try{ await sleep(1200);
  let j=await (await fetch('http://localhost:'+PORT+'/api/status')).json();
  ck(j.ok===true&&j.jogadores===0&&typeof j.onlineHa==='number','status inicial'); ck(!('erros' in j),'status público não expõe erros');
  const h=await (await fetch('http://localhost:'+PORT+'/status')).text(); ck(/saúde do servidor/.test(h),'página /status');
  { const {chromium}=require('playwright'); const b=await chromium.launch(); const pg=await b.newPage(); const pe=[]; pg.on('pageerror',e=>pe.push(e.message));
    await pg.goto('http://localhost:'+PORT+'/status'); await pg.waitForFunction(()=>!/carregando/.test(document.getElementById('s').textContent),null,{timeout:5000}).catch(()=>{});
    const tx=await pg.textContent('#s'); ck(/Tudo certo/.test(tx),'/status renderiza no navegador: '+tx); ck(!pe.length,'/status sem erro de script: '+pe.join('|'));
    await pg.fill('#k','segredo-teste'); await pg.click('text=ver'); await pg.waitForFunction(()=>document.getElementById('e').textContent.length>0,null,{timeout:3000}).catch(()=>{}); ck(/Nenhum erro|há /.test(await pg.textContent('#e')),'erros com chave: '+await pg.textContent('#e')); await b.close(); }
  let r=await fetch('http://localhost:'+PORT+'/api/admin/saude'); ck(r.status===403,'saude sem chave = 403');
  r=await fetch('http://localhost:'+PORT+'/api/admin/saude',{headers:{'x-admin-key':'errada'}}); ck(r.status===403,'saude chave errada = 403');
  const ws=new WebSocket('ws://localhost:'+PORT+'/ws?sala=teste&id=aaa1&nick=x'); await new Promise(res=>{ ws.on('open',res); ws.on('error',res); ws.on('close',res); }); await sleep(500);
  j=await (await fetch('http://localhost:'+PORT+'/api/status')).json(); ck(j.jogadores===1&&j.salas.teste&&j.salas.teste.jogadores===1,'conta jogador na sala: '+JSON.stringify(j.salas)); ck(j.conexoes===1,'conexoes=1');
  ws.close(); await sleep(400); j=await (await fetch('http://localhost:'+PORT+'/api/status')).json(); ck(j.jogadores===0&&j.desconexoes===1,'desconexão contada');
  r=await fetch('http://localhost:'+PORT+'/api/admin/saude',{headers:{'x-admin-key':'segredo-teste'}}); const a=await r.json(); ck(r.status===200&&Array.isArray(a.erros),'saude com chave');
  console.log(fails.length?'FALHAS '+fails.length:'OK status68');
}catch(e){ console.log('ERRO',e.message); fails.push(e.message); } srv.kill(); process.exit(fails.length?1:0); })();
