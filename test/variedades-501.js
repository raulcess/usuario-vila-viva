// Parte 501: variedades com jeito próprio. Roda sem navegador. Uso: node test/variedades-501.js [caminho/vila-viva.html]
const {ok,report}=require('./_prog'); const {mk}=require('./_monstros492');
const C=mk(['501'],{ VAR:{slime:[['dourado','Slime dourado',3,{}],['roxo','Slime roxo',14,{}],['amarelo','Slime amarelo',14,{}]],esqueleto:[['guerreiro','Esqueleto guerreiro',30,{}],['sombrio','Esqueleto sombrio',18,{}]]}, MON:{javali:{n:'Javali',hp:4,dmg:1},esqueleto:{n:'Esqueleto',hp:5,dmg:1.5},slime:{n:'Slime',hp:3,dmg:1},golem:{n:'Golem',hp:14,dmg:2.5},aranha:{n:'Aranha',hp:5,dmg:1},zumbi:{n:'Zumbi',hp:6,dmg:1},escorpiao:{n:'Escorpião',hp:5,dmg:1},ogro:{n:'Ogro',hp:20,dmg:2.5},lobo_neve:{n:'Lobo',hp:6,dmg:1}}, darkness:()=>.6, tips225:()=>['a','Se apertar, fuja.'] },process.argv[2]);
const V=C.window.__vila.u501, B=C.window.__vila.u492; const p={id:1,x:20,y:5,face:[1,0],equip:{arma:'espada'},bag:{},hp:50}; C.__me=p; C.S.ctrl=1;
ok('jeito das variedades',V.jeito501('slime','dourado')==='foge espalhando moedas'&&V.jeito501('golem','magma')&&!V.jeito501('slime','azul'));
ok('some no escuro, perto aparece',V.camo501('esqueleto','sombrio',true,false,4,0)&&!V.camo501('esqueleto','sombrio',false,false,4,0)&&!V.camo501('esqueleto','sombrio',true,false,1,0)&&!V.camo501('esqueleto','sombrio',true,false,4,5));
ok('lobo branco some na neve',V.camo501('lobo_neve','branco',false,true,3,0)&&!V.camo501('lobo_neve','branco',true,false,3,0));
// variedades novas: só valem se o jogo ainda não tinha (aqui o mundo de teste não tem VAR deles)
ok('variedades novas registradas',C.VAR.escorpiao&&C.VAR.escorpiao.length===2&&C.VAR.ogro[0][0]==='pedra'&&C.VAR.lobo_neve[1][0]==='branco'&&C.VAR.zumbi[1][0]==='corredor');
// dourado
const d={id:2,kind:'slime',v:'dourado',x:21,y:5,hp:30,vh:10}; C.S.animals.push(d); C.__now=1000; C.monHit(p,d,{x:21,y:5}); ok('slime dourado solta moedas e foge',p.bag.moedas>=1&&d.fl500>1000);
// guerreiro defende dos lados
const g={id:3,kind:'esqueleto',v:'guerreiro',x:20,y:6,hp:40,vh:8,face:1}; C.S.animals.push(g); C.monHit(p,g,{x:20,y:6}); ok('guerreiro defende do lado (4×0,75×0,6 → 2)',40-g.hp===2,40-g.hp);
// ogro de pedra
const o={id:4,kind:'ogro',v:'pedra',x:21,y:4,hp:40,vh:2}; C.S.animals.push(o); C.monHit(p,o,{x:21,y:4}); ok('ogro de pedra: corte entra pouco (4×1,25×0,75 → 4, sem a pedra seria 5)',40-o.hp===4,40-o.hp);
// choque
p.slowT=0; C.varBite({kind:'slime',v:'amarelo',x:21,y:5},p); ok('slime amarelo dá choque',p.slowT>C.__now&&C.__fl.includes('choque!'));
// poça do roxo
const r={id:5,kind:'slime',v:'roxo',x:20,y:5,hp:1}; C.S.animals.push(r); C.monDie(r,p); ok('slime roxo deixa poça ao cair',V.HZ501.some(h=>h.k==='veneno'&&h.x===20));
// rastro do golem
const m={id:6,kind:'golem',v:'magma',x:30,y:5,hp:20,vh:1}; C.__now=5000; C.monStep(m,.1); m.x=31; C.__now=6500; C.monStep(m,.1); ok('golem de magma deixa chão quente onde passou',V.HZ501.some(h=>h.k==='fogo'&&h.x===30));
// bestiário
ok('bestiário lista o jeito das variedades',C.tips225('slime',{}).some(x=>/Variedades: Slime dourado: foge/.test(x)));
ok('versão',C.VER214==='501');
report('variedades 501');
