'use strict';
// Parte 818: o servidor decide quem hospeda e o id de visitante não imita conta. Precisa do pacote ws. Uso: node test/anfitriao-818.js
const {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs'), crypto=require('crypto'), WebSocket=require('ws');
const PORT=3418, dir=fs.mkdtempSync(path.join(os.tmpdir(),'h818-'));
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function peer(q){ return new Promise(res=>{ const ws=new WebSocket('ws://localhost:'+PORT+'/ws?sala=h818&'+q); const P={ws,got:[],closed:null,send:o=>ws.send(JSON.stringify(o))}; ws.on('message',d=>{ try{ P.got.push(JSON.parse(d)); }catch(e){} }); ws.on('close',c=>{ P.closed=c; }); ws.on('open',()=>setTimeout(()=>res(P),300)); ws.on('error',()=>res(P)); }); }
const wel=P=>P.got.find(m=>m.t==='welcome')||{};
function read(P,pth){ const id=Math.floor(Math.random()*1e6); P.send({t:'dg',path:pth,id}); return sleep(500).then(()=>{ const r=P.got.find(m=>m.t==='dr'&&m.id===id); return r&&r.exists?r.data:null; }); }
const lastPres=(P,peer)=>{ const L=P.got.filter(m=>m.t==='pres'&&m.peer===peer); return L.length?L[L.length-1].p:null; };
(async()=>{ try{ await sleep(1200);
  const A=await peer('id=uaaaa1111'), B=await peer('id=ubbbb2222'); const ia=wel(A).self, ib=wel(B).self;
  ok('welcome traz a hora de entrada e a chave do visitante',wel(A).since>0&&typeof wel(A).gk==='string'&&wel(A).gk.length>=16,wel(A));
  A.send({t:'pres',p:{h:1,ha:1,s:1,r:1,hc:1}}); await sleep(250);
  await sleep(900);ok('quem pede primeiro hospeda',(A.got.find(m=>m.t==='hs')||{}).h===1);
  const pa=lastPres(B,ia); ok('a hora de entrada é a do servidor, não a do cliente',pa&&pa.s===wel(A).since&&pa.h===1&&pa.ha>1,pa);
  A.send({t:'ds',path:'world/state',data:{v:4,seed:1,ents:[{id:1}],name:'Vila do A'}}); await sleep(200);
  // ataque: B mente na presença
  B.send({t:'pres',p:{h:1,ha:1,s:1,r:1,hc:1}}); await sleep(250);
  const pb=lastPres(A,ib); ok('visitante que mente não vira anfitrião para os outros',pb&&pb.h===0&&pb.ha===0&&pb.s===wel(B).since,pb);
  ok('quem pediu e não levou recebe o aviso',B.got.some(m=>m.t==='hs'&&m.h===0&&m.host===ia));
  B.send({t:'ds',path:'world/state',data:{v:4,seed:1,ents:[],name:'VILA TOMADA'}}); await sleep(250);
  ok('visitante não grava o mundo',((await read(A,'world/state'))||{}).name==='Vila do A');
  // troca: o anfitrião larga e o outro assume
  A.send({t:'pres',p:{h:0,r:1,hc:1}}); await sleep(200); B.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(250);
  ok('o anfitrião larga e o próximo assume',(lastPres(A,ib)||{}).h===1);
  B.send({t:'ds',path:'world/state',data:{v:4,seed:1,ents:[{id:1}],name:'Vila do B'}}); await sleep(200); ok('o novo anfitrião grava',((await read(A,'world/state'))||{}).name==='Vila do B');
  // id de conta usado por visitante
  const accId='a'+crypto.createHash('sha1').update('donovila').digest('hex').slice(0,12);
  const C=await peer('id='+accId); ok('visitante com id de conta recebe outro id',wel(C).self&&wel(C).self!==accId&&/^u/.test(wel(C).self),wel(C).self);
  // derrubar outro visitante pelo id
  const D=await peer('id='+ib); ok('id de outro visitante sem a chave vira id novo',wel(D).self!==ib&&!B.closed,{d:wel(D).self,b:B.closed});
  // voltar com a chave certa
  const gkB=wel(B).gk; const B2=await peer('id='+ib+'&gk='+gkB); await sleep(300); ok('com a chave certa o mesmo visitante volta',wel(B2).self===ib&&!!B.closed,{b2:wel(B2).self});
  B2.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(250); ok('quem hospedava e voltou continua hospedando',(B2.got.filter(m=>m.t==='hs').pop()||{}).h===1&&(lastPres(A,ib)||{}).h===1);
  B2.ws.close(); await sleep(400); A.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(250); ok('anfitrião saiu: outro assume',(A.got.filter(m=>m.t==='hs').pop()||{}).h===1);
  // presença grande demais é cortada
  const big='x'.repeat(9000); C.send({t:'pres',p:{r:1,hc:1,c:5,lixo:big}}); await sleep(250); const pc=lastPres(A,wel(C).self); ok('presença grande é cortada',pc&&!pc.lixo&&pc.c===5,pc&&Object.keys(pc));
  [A,C,D].forEach(P=>{ try{ P.ws.close(); }catch(e){} });
}catch(e){ ok('sem erro',false,String(e&&e.stack||e)); }
srv.kill(); console.log('anfitrião 818: '+n+'/'+t); process.exit(n===t?0:1); })();
