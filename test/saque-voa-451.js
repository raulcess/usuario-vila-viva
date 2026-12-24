// Parte 451: saque que voa até você. Roda sem navegador. Uso: node test/saque-voa-451.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const C=load(['451'],{ VALUE:{madeira:.4,couro:3,gema:12,cristal:20,mithril:25}, ITEMS:{presa_rei:{boss:true},anel:{rare:1},espada:{}}, ICONS:{}, itIcon111:()=>null,
  drawParts63(){}, fxOn63:()=>true, burst63(){}, lerp:(a,b,t)=>a+(b-a)*t, entPos:e=>[e.x,e.y],
  monDie:(a,k)=>{ k.bag.couro=(k.bag.couro||0)+2; k.bag.gema=(k.bag.gema||0)+1; }, dgKill:(m,p)=>{ p.bag.cristal=(p.bag.cristal||0)+1; p.items.push('presa_rei'); }, bossChest152:(p)=>{ p.bag.moedas=(p.bag.moedas||0)+30; }, VER214:'450' },process.argv[2]);
const U=C.window.__vila.u451;
ok('madeira é comum',U.rar451('madeira',false,C.VALUE)===0); ok('couro verde',U.rar451('couro',false,C.VALUE)===1); ok('gema azul',U.rar451('gema',false,C.VALUE)===2); ok('cristal roxo',U.rar451('cristal',false,C.VALUE)===3);
ok('item de chefe laranja',U.rar451('presa_rei',true,C.VALUE,C.ITEMS)===4); ok('item raro roxo',U.rar451('anel',true,C.VALUE,C.ITEMS)===3);
const d=U.diff451({madeira:2,couro:1},{madeira:2,couro:4,gema:1},['a'],['a','presa_rei'],{},{estatua:1});
ok('acha o que entrou',d.length===4&&d.find(q=>q.k==='couro').n===3&&d.find(q=>q.k==='presa_rei').item&&d.find(q=>q.k==='estatua').deco,d);
ok('nada entrou, nada voa',U.diff451({a:1},{a:1},[],[],{},{}).length===0);
const p0=U.pos451(0,5,5,9,5,.5), p1=U.pos451(1,5,5,9,5,.5), pm=U.pos451(.2,5,5,9,5,.5);
ok('voo começa no bicho',Math.abs(p0[0]-5)<1e-9&&Math.abs(p0[1]-5)<1e-9); ok('voo termina em quem pegou',Math.abs(p1[0]-9)<1e-9&&Math.abs(p1[1]-5)<1e-9); ok('sobe antes de ir',pm[1]<5);
C.S.ctrl=1; const me={id:1,bag:{},items:[]}; C.monDie({x:3,y:4},me);
ok('mundo: ícones saem do bicho',U.FLY451.length===2&&U.FLY451[0].x===3&&U.FLY451[0].k==='gema',U.FLY451); ok('o mais raro sai primeiro',U.FLY451[0].r>=U.FLY451[1].r);
ok('saque continua na mochila na hora',me.bag.couro===2&&me.bag.gema===1);
const other={id:2,bag:{},items:[]}; U.FLY451.length=0; C.monDie({x:3,y:4},other); ok('saque de outro jogador não voa na minha tela',U.FLY451.length===0);
C.DG={}; C.dgKill({x:7,y:8},me); ok('caverna: cristal e item do chefe voam',U.FLY451.length===2&&U.FLY451.every(q=>q.sp==='dg'),U.FLY451); ok('raro ganha feixe de luz',U.BEAM451.length===2);
U.FLY451.length=0; C.bossChest152(me,{x:2,y:2}); ok('baú do chefe também',U.FLY451.length===1&&U.FLY451[0].k==='moedas');
ok('versão',C.VER214==='451');
report('saque que voa 451');
