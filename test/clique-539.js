// Parte 539: clique guardado no ritmo. Roda sem navegador. Uso: node test/clique-539.js [caminho/vila-viva.html]
const path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const timers=[]; const hits=[]; const dg=[]; const a={id:5,kind:'lobo',x:4,y:3};
const CB={n:2,broke:false,early:0};
const C=load(['539'],{RANGED59:null,MEL252:{t:0},animalGrid:new Map([[3*100+4,a]]),idx:(x,y)=>y*100+x,faceTo(){},floatText(){},lastActAt:0,
  setTimeout:(f,ms)=>timers.push([f,ms]),
  huntHit59(p,t){ hits.push(C.__now); C.MEL252.t=C.__now+600; }, dgTarget:()=>({k:'mon'}), dgAction(p){ dg.push(C.__now); C.window.__vila.u458.DGCD458.t=C.__now+600; }, doAction(){ C.dgAction(C.__me); },
  window:{__vila:{u458:{hostile458:()=>true,DGCD458:{t:0}},u460:{CB460:CB}}}},FILE);
const U=C.window.__vila.u539; ok('carregou',!!U);
ok('pura: guarda só o primeiro aperto até 0,35 s antes',U.keep539(1000,1300,0,350)&&!U.keep539(1000,1400,0,350)&&!U.keep539(1000,1300,1,350)&&!U.keep539(1000,900,0,350));
const p={id:1,x:3,y:3,hp:10}; C.__me=p; C.S.ctrl=1;
C.__now=0; C.huntHit59(p,{x:4,y:3}); ok('pronto: bate na hora',hits.length===1);
C.__now=400; C.huntHit59(p,{x:4,y:3}); ok('0,2 s antes: guarda e não bate ainda',hits.length===1&&timers.length===1&&CB.broke===false);
C.__now=450; C.huntHit59(p,{x:4,y:3}); ok('apertar de novo antes da hora quebra o ritmo',CB.broke===true&&CB.n===0&&hits.length===1);
C.__now=612; timers.shift()[0](); ok('golpe guardado sai na hora certa',hits.length===2&&hits[1]===612);
C.__now=700; C.huntHit59(p,{x:4,y:3}); ok('muito cedo (mais de 0,35 s) passa adiante como antes',hits.length===3&&timers.length===0);
// caverna
C.DG={px:1,py:1}; C.__now=10000; C.dgAction(p); ok('caverna: pronto bate',dg.length===1);
C.__now=10300; C.dgAction(p); ok('caverna: 0,3 s antes guarda',dg.length===1&&timers.length===1);
C.__now=10612; timers.shift()[0](); ok('caverna: sai na hora',dg.length===2);
ok('versão',C.VER214==='539');
report('clique guardado 539');
