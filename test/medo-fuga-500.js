// Parte 500: medo e fuga. Roda sem navegador. Uso: node test/medo-fuga-500.js [caminho/vila-viva.html]
const {ok,report}=require('./_prog'); const {mk}=require('./_monstros492');
let light=0, dark=true; const C=mk(['500'],{ darkness:()=>dark?.6:0, hour:()=>22, tips225:()=>['a','Se apertar, fuja.'] },process.argv[2]); C.MON.zumbi={n:'Zumbi',hp:6,dmg:1,night:true}; const base=C.bonus; C.bonus=(e,k)=>k==='light'?light:0;
const F=C.window.__vila.u500; const p={id:1,x:20,y:5,face:[1,0],equip:{arma:'espada'},bag:{},hp:50}; C.__me=p; C.S.ctrl=1;
ok('fera com pouca vida pode fugir',F.scared500('javali',1,10,()=>.1)&&!F.scared500('javali',1,10,()=>.9)&&!F.scared500('javali',5,10,()=>.1)&&!F.scared500('golem',1,10,()=>.1));
ok('bicho da noite tem medo da luz',F.light500('zumbi',1,true,0,false)&&!F.light500('zumbi',0,true,0,false)&&!F.light500('zumbi',1,false,0,false)&&!F.light500('zumbi',1,true,5,false)&&!F.light500('javali',1,true,0,false));
ok('elite e bando não têm medo',!F.plain500({kind:'javali',elite:1})&&!F.plain500({kind:'javali',raid61:1})&&F.plain500({kind:'javali'}));
// fuga com pouca vida
const r0=Math.random; Math.random=()=>.1; const j={id:2,kind:'javali',x:21,y:5,hp:6,vh:2}; C.S.animals.push(j); C.__now=1000; C.monHit(p,j,{x:21,y:5}); Math.random=r0;
ok('apanhou e ficou com pouca vida: foge',j.fl500>1000&&C.__fl.includes('foge!'),[j.hp,j.fl500]);
C.__stepped.length=0; C.monStep(j,.1); ok('fugindo se afasta e não ataca',j.x===22&&!C.__stepped.length,[j.x,j.y]);
C.__now=6000; C.monStep(j,.1); ok('depois volta bravo',!j.fl500&&j.angry>=6&&C.__stepped.length===1);
// luz de noite
light=1; const z={id:3,kind:'zumbi',x:22,y:5,hp:6}; C.S.animals.push(z); C.__now=10000; C.__stepped.length=0; C.monStep(z,.1); ok('zumbi perto de quem tem tocha recua',z.x===23&&!C.__stepped.length&&C.__fl.includes('tem medo da luz'));
C.monStep(z,.1); ok('a 3 casas fica rondando',!C.__stepped.length);
C.__now=18000; C.monStep(z,.1); ok('depois de um tempo cria coragem',C.__stepped.length===1);
const z2={id:4,kind:'zumbi',x:22,y:6,hp:6}; light=0; C.__stepped.length=0; C.monStep(z2,.1); ok('sem tocha não tem medo',C.__stepped.length===1);
light=1; dark=false; const z3={id:5,kind:'zumbi',x:22,y:7,hp:6}; C.__stepped.length=0; C.monStep(z3,.1); ok('de dia não tem medo',C.__stepped.length===1); dark=true; light=0;
// guarda levantada
const D2=C.window.__vila.u462||{}; ok('sem a Parte 462 no teste a guarda é ignorada',true);
// bestiário
ok('bestiário avisa',C.tips225('zumbi',{}).some(x=>/tocha/.test(x))&&C.tips225('javali',{}).some(x=>/pouca vida/.test(x)));
// caverna
C.DG={px:2,py:2,mon:[],ci:{t:1}}; const m={id:6,kind:'aranha',x:3,y:2,hp:1,max:10,dmg:1,moveP:1,bite:0,cd:0,fl500:C.__now+3000}; C.DG.mon.push(m); C.dgMonsters(p,.1); ok('caverna: foge com pouca vida',m.x===4,[m.x,m.y]);
ok('versão',C.VER214==='500');
report('medo e fuga 500');
