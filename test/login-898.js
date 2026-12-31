'use strict';
// Parte 898: limite de login pelo endereço real, bloqueio por lugar, cadastro duplo e chave de admin só pelo cabeçalho. Precisa do pacote ws. Uso: node test/login-898.js
const {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs'), http=require('http'), WebSocket=require('ws');
const PORT=3498, dir=fs.mkdtempSync(path.join(os.tmpdir(),'l898-'));
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,ADMIN_KEY:'chave-de-teste-898',UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:'ignore'});
const post=(p,body,xff)=>new Promise(res=>{ const b=JSON.stringify(body); const rq=http.request({host:'localhost',port:PORT,path:p,method:'POST',headers:{'content-type':'application/json','content-length':Buffer.byteLength(b),...(xff?{'x-forwarded-for':xff}:{})}},r=>{ let d=''; r.on('data',x=>d+=x); r.on('end',()=>res(r.statusCode)); }); rq.on('error',()=>res(0)); rq.end(b); });
function conn(q,proto){ return new Promise(res=>{ const ws=proto?new WebSocket('ws://localhost:'+PORT+'/ws?'+q,proto):new WebSocket('ws://localhost:'+PORT+'/ws?'+q); const P={ws,got:[]}; ws.on('message',d=>{ try{ P.got.push(JSON.parse(d)); }catch(e){} }); ws.on('open',()=>setTimeout(()=>res(P),400)); ws.on('error',()=>setTimeout(()=>res(P),300)); }); }
const wel=P=>P.got.find(m=>m.t==='welcome')||{};
(async()=>{ try{ await sleep(1500);
  const r1=await Promise.all([post('/api/registrar',{nick:'gemeo898',senha:'senha111'}),post('/api/registrar',{nick:'gemeo898',senha:'senha222'})]);
  ok('dois cadastros do mesmo apelido ao mesmo tempo: só um passa',r1.filter(c=>c===200).length===1&&r1.includes(409),r1);
  ok('cadastro do dono',await post('/api/registrar',{nick:'dono898',senha:'certa123'},'x, 7.7.7.7')===200);
  const errs=[]; for(let i=0;i<9;i++) errs.push(await post('/api/entrar',{nick:'dono898',senha:'errada'+i},'inventado'+i+', 5.5.5.5'));
  ok('mudar o começo do cabeçalho não escapa do limite: o lugar de quem tenta errar fica bloqueado',errs[8]===429,errs);
  ok('o dono, de outro lugar, ainda entra',await post('/api/entrar',{nick:'dono898',senha:'certa123'},'qualquer, 6.6.6.6')===200);
  const A=await conn('sala=adm898&id=uadm1&admin=chave-de-teste-898'); ok('chave de admin no endereço não vale mais',!!wel(A).self&&wel(A).admin===false,wel(A));
  const hex=Buffer.from('chave-de-teste-898').toString('hex'); const B=await conn('sala=adm898&id=uadm2',['vv-adm-'+hex]); ok('chave de admin pelo cabeçalho continua valendo',wel(B).admin===true,{admin:wel(B).admin,got:B.got.map(m=>m.t).slice(0,5),rs:B.ws.readyState});
  const C=await conn('sala=adm898&id=uadm3',['vv-adm-'+Buffer.from('chave-errada').toString('hex')]); ok('chave errada pelo cabeçalho não vale',!!wel(C).self&&wel(C).admin===false,wel(C));
}catch(e){ ok('sem exceção',false,String(e&&e.stack||e)); }
  console.log(`login 898: ${n}/${t}`); try{ srv.kill(); }catch(e){} process.exit(n===t?0:1); })();
