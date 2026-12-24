// Parte 452: árvore que tomba e pedra que racha. Roda sem navegador. Uso: node test/coleta-452.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const O={TREE:1,PINE:2,OAK:3,ROCK:4,ORE:5,GOLD:6,CRYSTAL:7,COPPER:8,TIN:9,COAL:10,MARBLE:11,MITHRIL:12,CLAY:13};
const bursts=[];
const C=load(['452'],{ O, WOODN:new Set([1,2,3]), STONEN:new Set([4,5,6,7,8,9,10,11,12,13]), W:112, drawParts63(){}, fxOn63:()=>true, burst63:(...a)=>bursts.push(a), shakeNear63(){}, hitsFor:()=>4,
  chip63(){}, dgAction:p=>{ const o=C.__o; if(!o) return; o.h=(o.h==null?3:o.h)-1; if(o.h<=0) C.DG.obj.delete(C.dgI(C.__x,C.__y)); }, dgTarget:()=>C.__o?{k:'ore',o:C.__o,x:C.__x,y:C.__y}:null, dgI:(x,y)=>y*20+x, VER214:'451' },process.argv[2]);
const U=C.window.__vila.u452;
ok('cai para longe de quem cortou',U.side452(5,4)===1&&U.side452(5,6)===-1); ok('em cima ou embaixo, segue para onde olha',U.side452(5,5,[-1,0])===-1&&U.side452(5,5,[0,1])===1);
ok('queda acelera',U.ang452(.5,1)<Math.PI/4&&Math.abs(U.ang452(1,1)-Math.PI/2)<1e-9&&U.ang452(1,-1)<0);
ok('rachaduras crescem com os golpes',U.cracks452(0,4)===0&&U.cracks452(1,4)===2&&U.cracks452(2,4)===3&&U.cracks452(4,4)===6);
ok('rachaduras são sempre as mesmas na mesma pedra',JSON.stringify(U.lines452(3,9))===JSON.stringify(U.lines452(3,9))&&JSON.stringify(U.lines452(3,9))!==JSON.stringify(U.lines452(4,9)));
ok('rachaduras ficam dentro da casa',U.lines452(7,2).every(l=>l.every(v=>v>=0&&v<=1)));
C.__me={x:4,y:5,face:[1,0]}; C.chip63(O.TREE,{x:5,y:5},false); ok('golpe na árvore solta folhas e não derruba',U.FALL452.length===0&&bursts.length===1);
C.chip63(O.OAK,{x:5,y:5},true); ok('último golpe derruba a árvore para a direita',U.FALL452.length===1&&U.FALL452[0].dir===1&&U.FALL452[0].o===O.OAK);
bursts.length=0; C.chip63(O.GOLD,{x:2,y:2},true); ok('pedra quebrada solta pedaços',bursts.length===2&&bursts[0][2][0]==='#e8c040',bursts[0]);
bursts.length=0; C.chip63(O.CLAY,{x:2,y:2},true); ok('argila não vira pedaços de pedra',bursts.length===0);
C.DG={obj:new Map()}; C.__x=3; C.__y=4; C.__o={k:'ore',o:O.ORE}; C.DG.obj.set(C.dgI(3,4),C.__o);
C.dgAction({}); ok('caverna: primeira batida guarda quantas faltam e começa a rachar',C.__o.h0===3&&U.CR452.length===1,C.__o);
C.dgAction({}); ok('caverna: segue rachando',C.__o.h===1&&U.CR452.length===1);
bursts.length=0; C.dgAction({}); ok('caverna: minério quebra em pedaços',bursts.length===2&&!C.DG.obj.has(C.dgI(3,4)));
ok('versão',C.VER214==='452');
report('coleta 452');
