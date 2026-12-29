'use strict';
// Parte 834: do armazém só vale o que quem hospeda tirou de verdade; da mochila há teto por pessoa e por dia. Precisa do pacote ws. Uso: node test/armazem-834.js
const {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs'), WebSocket=require('ws');
const PORT=3434, dir=fs.mkdtempSync(path.join(os.tmpdir(),'a834-'));
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:'',TIRA_MS:'1200',BAG_DAY:'100'},stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function peer(q){ return new Promise(res=>{ const ws=new WebSocket('ws://localhost:'+PORT+'/ws?sala=a834&'+q); const P={ws,got:[],send:o=>ws.send(JSON.stringify(o)),auto:null}; ws.on('message',d=>{ let m; try{ m=JSON.parse(d); }catch(e){ return; } P.got.push(m); if(P.auto&&m.t==='m'&&m.topic==='lk'&&m.data&&m.data.k==='enctira'&&m.data.tk){ const k=P.auto(m.data); if(k!=null) P.send({t:'e',topic:'lk',data:{k:'tirou',tk:m.data.tk,n:k}}); } }); ws.on('open',()=>setTimeout(()=>res(P),400)); ws.on('error',()=>res(P)); }); }
const lk=(P,data)=>P.send({t:'e',topic:'lk',data});
const last=(P,k)=>{ const L=P.got.filter(m=>m.t==='m'&&m.topic==='lk'&&m.data&&m.data.k===k); return L.length?L[L.length-1].data:null; };
async function lgs(P){ lk(P,{k:'lgs'}); await sleep(400); return last(P,'lgs'); }
(async()=>{ try{ await sleep(1200);
  const A=await peer('id=udono0001&own=chave-do-dono-1234567890'), B=await peer('id=uvis00002'); await sleep(300);
  A.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(900);
  let s=await lgs(A); const item=Object.keys(s.p.need)[0];
  // armazém: quem hospeda só tinha 30
  A.auto=d=>Math.min(30,d.n); lk(A,{k:'lgdoa',item,n:100,de:'arm'}); await sleep(700);
  ok('o pedido ao armazém vai a quem hospeda com um bilhete',A.got.some(m=>m.t==='m'&&m.data&&m.data.k==='enctira'&&m.data.tk&&m.data.n===100));
  s=await lgs(A); ok('do armazém conta só o que saiu de verdade',s.eu.t===30,s.eu);
  // quem hospeda não responde: nada conta
  A.auto=()=>null; lk(A,{k:'lgdoa',item,n:50,de:'arm'}); await sleep(1800); s=await lgs(A); ok('sem resposta de quem hospeda nada conta',s.eu.t===30,s.eu);
  // um visitante não responde no lugar de quem hospeda
  lk(A,{k:'lgdoa',item,n:50,de:'arm'}); await sleep(300); const tk=(A.got.filter(m=>m.t==='m'&&m.data&&m.data.k==='enctira').pop()||{}).data.tk; lk(B,{k:'tirou',tk,n:50}); await sleep(1600); s=await lgs(A); ok('visitante não confirma pelo anfitrião',s.eu.t===30,s.eu);
  // mochila: teto por pessoa
  B.got=[]; lk(B,{k:'lgdoa',item,n:150,de:'bag'}); await sleep(600); s=await lgs(B); const v=last(B,'lgvolta');
  ok('da mochila tem teto por dia',s.eu.t===130&&v&&v.n===50,{eu:s.eu,v});
  lk(B,{k:'lgdoa',item,n:20,de:'bag'}); await sleep(500); ok('passado o teto tudo volta',(last(B,'lgvolta')||{}).n===20);
  // visitante não doa do armazém
  B.got=[]; lk(B,{k:'lgdoa',item,n:20,de:'arm'}); await sleep(400); ok('visitante não manda do armazém',!!last(B,'erro'));
  // encomenda: só publica o que saiu
  A.auto=d=>Math.min(12,d.n); lk(A,{k:'encnova',want:{k:'tabuas',n:20},offer:{k:'ouro',n:50}}); await sleep(800); lk(A,{k:'encs'}); await sleep(400);
  const e=(last(A,'encs')||{lista:[]}).lista.find(x=>x.meu); ok('encomenda publicada com o que saiu do armazém',e&&e.offer.n===12,e);
  A.auto=()=>0; lk(A,{k:'encnova',want:{k:'pedra',n:20},offer:{k:'aco',n:50}}); await sleep(800); lk(A,{k:'encs'}); await sleep(400);
  ok('sem nada no armazém a encomenda não sai',!(last(A,'encs')||{lista:[]}).lista.some(x=>x.offer.k==='aco')&&!!last(A,'erro'));
  lk(A,{k:'encx',id:e.id}); await sleep(600); lk(A,{k:'pega'}); await sleep(500); const ch=last(A,'chegou'); const vol=ch&&ch.lista.find(x=>x.bens&&x.bens.ouro);
  ok('cancelar devolve só o que saiu',vol&&vol.bens.ouro===12,ch);
  [A,B].forEach(P=>{ try{ P.ws.close(); }catch(e){} });
}catch(e){ ok('sem erro',false,String(e&&e.stack||e)); }
srv.kill(); console.log('armazém 834: '+n+'/'+t); process.exit(n===t?0:1); })();
