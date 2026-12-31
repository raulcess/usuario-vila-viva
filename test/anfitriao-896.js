'use strict';
// Parte 896: anfitrião calado (aba congelada) perde a vez para quem pede. Precisa do pacote ws. Uso: node test/anfitriao-896.js
const {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs'), WebSocket=require('ws');
const PORT=3496, dir=fs.mkdtempSync(path.join(os.tmpdir(),'h896-'));
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,HOST_IDLE:'1500',UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function peer(q){ return new Promise(res=>{ const ws=new WebSocket('ws://localhost:'+PORT+'/ws?sala=h896&'+q); const P={ws,got:[],send:o=>ws.send(JSON.stringify(o))}; ws.on('message',d=>{ try{ P.got.push(JSON.parse(d)); }catch(e){} }); ws.on('open',()=>setTimeout(()=>res(P),300)); ws.on('error',()=>res(P)); }); }
const wel=P=>P.got.find(m=>m.t==='welcome')||{};
const lastPres=(P,peer)=>{ const L=P.got.filter(m=>m.t==='pres'&&m.peer===peer); return L.length?L[L.length-1].p:null; };
const lastHs=P=>{ const L=P.got.filter(m=>m.t==='hs'); return L.length?L[L.length-1]:{}; };
(async()=>{ try{ await sleep(1200);
  const A=await peer('id=uaaaa1111'), B=await peer('id=ubbbb2222'), C=await peer('id=ucccc3333'); const ia=wel(A).self, ib=wel(B).self;
  A.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(900); ok('A hospeda',lastHs(A).h===1);
  const keep=setInterval(()=>A.send({t:'e',topic:'st',data:{t:1}}),300);
  B.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(900); ok('com A mandando a vila, B não toma a vez',lastHs(B).h===0&&lastHs(B).host===ia,lastHs(B));
  clearInterval(keep); await sleep(2200); // A fica calado, como uma aba congelada
  B.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(900);
  ok('com A calado, B passa a hospedar',lastHs(B).h===1,lastHs(B));
  ok('A fica sabendo que não hospeda mais',lastHs(A).h===0&&lastHs(A).host===ib,lastHs(A));
  const pa=lastPres(C,ia), pb=lastPres(C,ib); ok('os outros veem A sem hospedar e B hospedando',pa&&pa.h===0&&pb&&pb.h===1,{pa,pb});
  A.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(900); ok('A volta do congelamento e não retoma a vez de B',lastHs(A).h===0&&lastHs(A).host===ib,lastHs(A));
  const n0=C.got.filter(m=>m.t==='m'&&m.topic==='flood').length; for(let i=0;i<600;i++) A.send({t:'e',topic:'flood',data:{i}}); await sleep(800);
  const nf=C.got.filter(m=>m.t==='m'&&m.topic==='flood').length-n0; ok('o limite de mensagens por jogador continua valendo',nf>0&&nf<400,nf);
}catch(e){ ok('sem exceção',false,String(e&&e.stack||e)); }
  console.log(`resultado: ${n}/${t}`); try{ srv.kill(); }catch(e){} process.exit(n===t?0:1); })();
