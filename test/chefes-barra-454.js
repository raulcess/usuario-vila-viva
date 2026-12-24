// Parte 454: todos os chefes com barra, entrada e queda. Roda sem navegador. Uso: node test/chefes-barra-454.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const els={}; const mk=()=>{ const e={style:{},classList:{add(){ e.on=1; },remove(){ e.on=0; }},setAttribute(){},remove(){ delete els[e.id]; },firstChild:{style:{}},offsetWidth:1}; return e; };
const doc={ getElementById:id=>els[id]||null, createElement:()=>mk(), body:{appendChild:e=>{ els[e.id]=e; }}, head:{appendChild(){}}, querySelector:()=>null };
let iv=null; const slows=[];
const C=load(['454'],{ document:doc, setInterval:f=>{ iv=f; }, setTimeout(){}, requestAnimationFrame(){}, esc:x=>String(x), BOSS:{aranha:{n:'Mãe-aranha'},golem:{n:'Golem ancestral'}}, MON:{serpente:{n:'Serpente do mar'},lobo:{n:'Lobo'},grifo:{n:'Grifo'}},
  isBoss188:a=>a.kind==='ls_rei', dgLit:()=>true, shake63(){}, fxOn63:()=>true, $:id=>C.__fl, __fl:mk(), floatText(){}, SND:{}, monDie:(a)=>{ const i=C.S.animals.indexOf(a); if(i>=0) C.S.animals.splice(i,1); }, dgKill:(m)=>{ C.DG.mon.splice(C.DG.mon.indexOf(m),1); }, VER214:'453' },process.argv[2]);
C.window.__vila.u450={slow450:(ms,k)=>slows.push([ms,k])};
const U=C.window.__vila.u454;
ok('chefe da caverna conta',U.isBig454({boss:1,kind:'aranha'},false)); ok('serpente do mar conta',U.isBig454({kind:'serpente'},false)); ok('lobo comum não',!U.isBig454({kind:'lobo'},false)); ok('chefe da Lua fica com a barra dele',!U.isBig454({boss:1,kind:'ls_rei'},true));
ok('nome e título',JSON.stringify(U.name454('grifo',C.BOSS,C.MON))==='{"n":"Grifo","t":"Senhor dos picos"}'); ok('chefe sem título ganha "Chefe"',U.name454('xyz',{xyz:{n:'X'}},{}).t==='Chefe');
ok('rastro desce devagar',U.trail454(1,.5,.5)>.5&&U.trail454(1,.5,.5)<1&&U.trail454(.6,.5,5)===.5&&U.trail454(.3,.5,.1)===.5);
// mundo: grifo perto aparece na barra com entrada
C.S.animals=[{id:7,kind:'grifo',x:6,y:5,hp:30,max:40,angry:1}]; C.S.ctrl=1; C.S.day=4; C.__me={id:1,x:4,y:5}; C.lobby=false; C.S.inside=false;
iv(); ok('barra aparece',!!els.bb454&&/Grifo/.test(els.bb454.innerHTML)&&/75\.0%/.test(els.bb454.innerHTML),els.bb454&&els.bb454.innerHTML); ok('entrada aparece uma vez',!!els.in454&&U.SEEN454.size===1);
delete els.in454; iv(); ok('não repete a entrada',!els.in454);
C.S.animals[0].x=30; iv(); ok('longe some a barra',!els.bb454);
C.S.animals[0].x=6; iv(); ok('volta sem nova entrada',!!els.bb454&&!els.in454);
C.monDie(C.S.animals[0],C.__me); ok('ao cair: câmera lenta e clarão',slows.length===1&&C.__fl.on===1&&U.BB454.dead===1);
iv(); ok('barra mostra derrotado por um instante',!!els.bb454&&/Derrotado/.test(els.bb454.innerHTML));
// caverna
U.BB454.dead=0; C.DG={px:2,py:2,mon:[{id:3,kind:'aranha',boss:1,x:4,y:2,hp:10,max:20}]}; iv(); ok('caverna: barra do chefe',/Mãe-aranha/.test(els.bb454.innerHTML)&&/Rainha da teia/.test(els.bb454.innerHTML));
C.DG.mon[0].fu455=1; iv(); ok('mostra fúria',/Fúria/.test(els.bb454.innerHTML));
C.dgKill(C.DG.mon[0],C.__me); ok('caverna: queda com câmera lenta',slows.length===2);
C.DG=null; C.S.animals=[{id:9,kind:'ls_rei',boss:1,x:5,y:5,hp:5}]; U.BB454.dead=0; U.BB454.deadT=0; iv(); ok('chefe da Lua não ganha barra dupla',!els.bb454);
ok('versão',C.VER214==='454');
report('barra dos chefes 454');
