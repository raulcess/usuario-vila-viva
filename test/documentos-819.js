'use strict';
// Parte 819: lista fechada de documentos, correio só para quem hospeda, recados grandes e falas de narrador só de quem hospeda. Precisa do pacote ws. Uso: node test/documentos-819.js
const {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs'), WebSocket=require('ws');
const PORT=3419, dir=fs.mkdtempSync(path.join(os.tmpdir(),'d819-'));
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function peer(q){ return new Promise(res=>{ const ws=new WebSocket('ws://localhost:'+PORT+'/ws?sala=d819&'+q); const P={ws,got:[],send:o=>ws.send(JSON.stringify(o))}; ws.on('message',d=>{ try{ P.got.push(JSON.parse(d)); }catch(e){} }); ws.on('open',()=>setTimeout(()=>res(P),400)); ws.on('error',()=>res(P)); }); }
let q=0; function read(P,pth){ const id=++q; P.send({t:'dg',path:pth,id}); return sleep(500).then(()=>{ const r=P.got.find(m=>m.t==='dr'&&m.id===id); return r?(r.exists?r.data:null):'sem resposta'; }); }
(async()=>{ try{ await sleep(1200);
  const A=await peer('id=uhost0001'), B=await peer('id=uvis00002'); await sleep(300);
  A.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(900);
  A.send({t:'ds',path:'world/state',data:{v:4,seed:1,ents:[{id:1}],name:'Vila'}}); await sleep(250);
  ok('quem hospeda grava e todos leem o mundo',((await read(B,'world/state'))||{}).name==='Vila');
  B.send({t:'ds',path:'mail/caravanas',data:[{bens:{moedas:99999},enc:1}]}); await sleep(250);
  ok('ninguém forja o correio',(await read(A,'mail/caravanas'))==null);
  A.send({t:'ds',path:'mail/caravanas',data:[{bens:{moedas:99999},enc:1}]}); await sleep(250);
  ok('nem quem hospeda grava o correio direto',(await read(A,'mail/caravanas'))==null);
  ok('registro de moderação não se lê',(await read(B,'modlog'))==null);
  B.send({t:'ds',path:'modlog',data:[]}); B.send({t:'ds',path:'lixo/1',data:{x:'y'.repeat(1000)}}); await sleep(250);
  ok('pastas fora da lista não gravam',(await read(A,'lixo/1'))==null&&!fs.readdirSync(dir).some(f=>/lixo/.test(f)));
  B.send({t:'ds',path:'ckpt/state',data:{rev:1,ckw:'antes da festa'}}); await sleep(250);
  ok('visitante não forja o ponto de volta',(await read(A,'ckpt/state'))==null);
  for(let i=0;i<10;i++) A.send({t:'ds',path:'world/n'+i,data:{i}}); await sleep(400);
  ok('mundo com no máximo 8 documentos',(await read(A,'world/n0'))!=null&&(await read(A,'world/n9'))==null);
  ok('visitante não lê o correio',(await read(B,'mail/caravanas'))==null&&(await read(A,'mail/caravanas'))==null);
  // correio: só quem hospeda tira
  B.send({t:'e',topic:'lk',data:{k:'pega'}}); await sleep(300); ok('visitante não tira o correio',!B.got.some(m=>m.t==='m'&&m.data&&m.data.k==='chegou'));
  // narrador e tamanho
  B.send({t:'e',topic:'ch',data:{e:1,t:'Sou o narrador',n:1}}); await sleep(250); ok('fala de narrador do visitante não passa',!A.got.some(m=>m.t==='m'&&m.topic==='ch'&&m.data&&m.data.n));
  A.send({t:'e',topic:'ch',data:{e:1,t:'Bom dia',n:1}}); await sleep(250); ok('fala de narrador de quem hospeda passa',B.got.some(m=>m.t==='m'&&m.topic==='ch'&&m.data&&m.data.n));
  B.send({t:'e',topic:'gd',data:{x:'z'.repeat(70000)}}); await sleep(300); ok('recado grande do visitante não passa',!A.got.some(m=>m.t==='m'&&m.topic==='gd'));
  B.send({t:'e',topic:'gd',data:{x:'z'.repeat(1000)}}); await sleep(300); ok('recado normal passa',A.got.some(m=>m.t==='m'&&m.topic==='gd'));
  A.send({t:'e',topic:'st',data:{x:'z'.repeat(70000)}}); await sleep(300); ok('recado grande de quem hospeda passa',B.got.some(m=>m.t==='m'&&m.topic==='st'));
  [A,B].forEach(P=>{ try{ P.ws.close(); }catch(e){} });
}catch(e){ ok('sem erro',false,String(e&&e.stack||e)); }
srv.kill(); console.log('documentos 819: '+n+'/'+t); process.exit(n===t?0:1); })();
