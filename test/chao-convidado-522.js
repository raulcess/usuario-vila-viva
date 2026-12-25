// Parte 522: chão perigoso e avisos para o convidado. Roda sem navegador. Uso: node test/chao-convidado-522.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const TEL=[], TQ=[], HZ=[], sent=[], hits=[]; let tick=null;
const C=load(['522'],{role:'host',online:()=>true,DG:null,NET:{hostPeer:'H'},inb:()=>true,
  window:{__vila:{u519:{TQ519:TQ},u471:{TEL471:TEL},u501:{HZ501:HZ}}},
  sendSt(){ C.netEmit('st',{t:1}); }, netEmit:(t,m)=>sent.push([t,m]), onSt(){}, applyHit:d=>hits.push(d), floatText(){}, Date:{now:()=>C.__dn}, __dn:0,
  setInterval:f=>{ tick=f; }},FILE);
const U=C.window.__vila.u522; ok('carregou',!!U&&typeof tick==='function');
C.__now=1000; TEL.push({k:'faixa',c:[[1,1],[2,1]],at:1700}); TEL.push({k:'teia',x:5,y:6,at:1750}); TEL.push({k:'outro'});
ok('investida e teia viram aviso para o convidado',TQ.length===2&&TQ[0].ms===700&&TQ[0].ti.length===2&&TQ[1].ti[0][0]===5&&TEL.length===3);
HZ.push({k:'fogo',x:3,y:4,dg:false,until:5000,t:0}); HZ.push({k:'gelo',x:9,y:9,dg:true,until:5000,t:0});
C.sendSt(); ok('rastro do golem vai no pacote (só fora da caverna)',sent[0][1].hz522&&sent[0][1].hz522.length===1&&sent[0][1].hz522[0][3]===4000);
// convidado
C.role='guest'; HZ.length=0; C.__now=2000; C.onSt({peer:'H',data:{hz522:[['fogo',3,4,3000],['x',1,1,10],['veneno',7,7,99999],['fogo',3,4,3000]]}});
ok('convidado recebe o chão (sem repetir, com limite)',HZ.length===2&&HZ[0].until===5000&&HZ[1].until===8000&&HZ[0].r522===1,HZ);
C.onSt({peer:'Z',data:{hz522:[['fogo',1,1,100]]}}); ok('de outro não vale',HZ.length===2);
ok('pura: chão embaixo',U.under522([{x:1,y:2,e:10,k:'teia'}],1,2,5).k==='teia'&&U.under522([{x:1,y:2,e:4}],1,2,5)===null);
const p={id:7,x:4,y:4}; C.me=()=>p; C.S.inside=null; C.S.hz481=[{x:4,y:4,k:'veneno',e:9999}]; C.__dn=100; tick(); ok('veneno do chefe pega no convidado',hits.length===1&&hits[0]===.4);
C.S.hz481=[{x:4,y:4,k:'teia',e:9999}]; tick(); ok('teia prende o convidado',p.slowT===C.__now+1500);
C.role='host'; p.slowT=0; tick(); ok('quem hospeda segue com a conferência de antes',hits.length===1&&!p.slowT);
ok('versão',C.VER214==='522');
report('chão do convidado 522');
