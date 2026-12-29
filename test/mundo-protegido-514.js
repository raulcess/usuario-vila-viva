'use strict';
// Parte 514: só quem hospeda grava o mundo; Sentry com avisos de Parte e linhas certas; aviso quando o save falha. Precisa do pacote ws. Uso: node test/mundo-protegido-514.js
const {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs'), vm=require('vm'), WebSocket=require('ws');
const PORT=3358, dir=fs.mkdtempSync(path.join(os.tmpdir(),'mp-'));
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
// 1) Sentry (report.js) sem navegador
{ const src=fs.readFileSync(path.join(__dirname,'..','report.js'),'utf8').replace('__SHIFT__','100'); const sent=[]; const C={location:{hostname:'vila.fly.dev',search:'',href:'http://vila.fly.dev/'},URLSearchParams,JSON,Math,Date,String,console:{warn(){},error(){}},fetch:(u,o)=>{ sent.push(o.body); return Promise.resolve(); },addEventListener(){},setTimeout(){},window:{}}; C.window=C; vm.createContext(C); vm.runInContext(src,C);
  const e=new Error('falhou'); e.stack='Error: falhou\n    at f (http://vila.fly.dev/:150:7)\n    at g (http://vila.fly.dev/x.js:5:1)'; C.console.warn('Parte 999',e);
  ok('aviso de Parte vai ao Sentry',sent.length===1&&/Parte 999: falhou/.test(sent[0])&&/parte-999/.test(sent[0]));
  const ev=JSON.parse(sent[0].split('\n')[2]); const fr=ev.exception.values[0].stacktrace.frames; ok('linha do jogo descontada',fr.some(f=>f.lineno===50&&f.function==='f')&&fr.some(f=>f.lineno===5&&f.function==='g'),fr);
  C.console.warn('Parte sem número',e); ok('outros avisos não vão',sent.length===1); }
// 2) servidor
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function peer(id){ return new Promise(res=>{ const ws=new WebSocket('ws://localhost:'+PORT+'/ws?sala=mp514&id='+id+'&nick=j'+id); const P={ws,got:[],send:o=>ws.send(JSON.stringify(o))}; ws.on('message',d=>{ try{ P.got.push(JSON.parse(d)); }catch(e){} }); ws.on('open',()=>res(P)); ws.on('error',()=>res(P)); }); }
function read(P,pth){ const id=Math.floor(Math.random()*1e6); P.send({t:'dg',path:pth,id}); return sleep(600).then(()=>{ const r=P.got.find(m=>m.t==='dr'&&m.id===id); return r&&r.exists?r.data:null; }); }
(async()=>{ try{ await sleep(1200);
  const A=await peer('aaaa1111'), B=await peer('bbbb2222'); await sleep(1000);
  A.send({t:'ds',path:'world/state',data:{v:4,seed:1,dono:'sem anfitrião'}}); await sleep(200); ok('ninguém hospeda: grava',(await read(A,'world/state')||{}).dono==='sem anfitrião');
  A.send({t:'pres',p:{h:1,ha:1000,r:1,hc:1}}); B.send({t:'pres',p:{h:0,r:1,hc:1}}); await sleep(250);
  B.send({t:'ds',path:'world/state',data:{v:4,seed:1,dono:'convidado'}}); await sleep(200); ok('convidado não grava o mundo',(await read(A,'world/state')||{}).dono==='sem anfitrião');
  A.send({t:'ds',path:'world/state',data:{v:4,seed:1,dono:'anfitrião'}}); await sleep(200); ok('anfitrião grava',(await read(B,'world/state')||{}).dono==='anfitrião');
  B.send({t:'ds',path:'player/bbbb2222',data:{x:1}}); await sleep(200); ok('outras pastas são recusadas (Parte 819)',(await read(A,'player/bbbb2222'))==null);
  B.send({t:'pres',p:{h:1,ha:5000,r:1,hc:1}}); await sleep(250); B.send({t:'ds',path:'world/state',data:{v:4,seed:1,dono:'segundo anfitrião'}}); await sleep(200); ok('dois anfitriões: vale o mais antigo',(await read(A,'world/state')||{}).dono==='anfitrião');
  A.ws.close(); await sleep(400); B.send({t:'ds',path:'world/state',data:{v:4,seed:1,dono:'novo anfitrião'}}); await sleep(200); ok('quem hospedava saiu: o novo grava',(await read(B,'world/state')||{}).dono==='novo anfitrião');
  B.ws.close();
}catch(e){ ok('sem erro',false,String(e&&e.stack||e)); }
// 3) cliente: aviso de save (fonte)
const h=fs.readFileSync(path.join(__dirname,'..','public','vila-viva.html'),'utf8'); ok('save libera espaço e avisa',/Parte 514/.test(h)&&/memória do navegador está cheia/.test(h)&&/VER214='514'/.test(h));
srv.kill(); console.log('mundo protegido 514: '+n+'/'+t); process.exit(n===t?0:1); })();
