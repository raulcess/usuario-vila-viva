// Parte 453: pesca com boia viva. Roda sem navegador. Uso: node test/pesca-453.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[];
const C=load(['453'],{ drawParts63(){}, fxOn63:()=>true, burst63(){}, entPos:e=>[e.x,e.y], work:null, MG:null, floatText:(t)=>fl.push(t),
  fishBite:(p,w)=>{ if(C.__out==='mg') C.MG={}; if(C.__out==='land') p.bag.peixe=(p.bag.peixe||0)+1; }, fishLand:(p,k)=>{ p.bag[k]=(p.bag[k]||0)+1; }, VER214:'452' },process.argv[2]);
const U=C.window.__vila.u453;
const a=U.leap453(0,2,3,6,3), b=U.leap453(1,2,3,6,3), m=U.leap453(.5,2,3,6,3);
ok('pulo começa na água',a[0]===2&&a[1]===3); ok('pulo termina em quem pescou',b[0]===6&&Math.abs(b[1]-3)<1e-9); ok('no meio está bem alto',m[1]<1.5);
ok('ondinha cresce',U.ring453(0,1)<U.ring453(1,1)&&U.ring453(1,1)===1);
ok('todo peixe do jogo tem cor',['peixe','carpa','truta','salmao','atum','peixe_dourado','enguia','lagosta','coral','alga'].every(k=>U.FC453[k]));
C.S.ctrl=1; const me={id:1,x:5,y:5,bag:{}};
C.__out='escapou'; C.fishBite(me,{x:6,y:5}); ok('escapou: respingo pequeno',U.RING453.length===1&&U.RING453[0].r<1);
C.__out='mg'; C.fishBite(me,{x:6,y:5}); ok('fisgou: respingo grande e aviso',U.RING453.length===3&&fl.includes('!'));
C.MG=null; C.fishLand(me,'peixe_dourado',3,4); ok('peixe pula da boia até você',U.FJ453.length===1&&U.FJ453[0].x0===6&&U.FJ453[0].gold,U.FJ453);
ok('peixe continua na mochila',me.bag.peixe_dourado===1);
U.RING453.length=0; U.FJ453.length=0; const other={id:2,x:1,y:1,bag:{}}; C.fishBite(other,{x:2,y:1}); C.fishLand(other,'peixe',2,0); ok('pesca de outro não mexe na minha tela',U.RING453.length===0&&U.FJ453.length===0);
ok('versão',C.VER214==='453');
report('pesca 453');
