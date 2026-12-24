// Parte 470: arma na mão de verdade. Roda sem navegador. Uso: node test/arma-mao-470.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const calls=[]; let lastSwing=null, heldSeen=null;
const C=load(['458','462','470'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}},lanca:{n:'Lança',slot:'arma',b:{dmg:2}},clava:{n:'Clava',slot:'arma',b:{dmg:1}},punhos_colosso:{n:'Punhos',slot:'arma',b:{dmg:7}}}, MON:{}, BOSS:{}, BONUS_TXT:{}, RANGED59:null,
  SLOTS:[['arma','Arma']], SLOTPIX111:{}, MAT111:[], KBA159:[['ShiftLeft','Correr']], STA160:{v:100}, input:{},
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>x, monHit(){}, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, doAction(){}, drawParts63(){}, lerp:(a,b)=>b, varBite(){}, applyHit(){}, threat240:()=>null, typing:()=>false, $:()=>null,
  document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){}}),body:{appendChild(){}},getElementById:()=>null,querySelector:()=>null}, addEventListener(){}, setInterval:()=>0,
  animalGrid:new Map(), idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText(){}, burst63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind, lastActAt:0, setTimeout:()=>0, tilePx:()=>32, SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, hiss(){},
  held122:(e,eq)=>eq.arma||null, mat122:()=>'#aaaaaa', shade111:(c)=>c, pkey117:e=>'p|x', hd125:(c,e)=>{ lastSwing=e.swing; heldSeen=C.held122(e,e.equip); }, VER214:'469' },process.argv[2]);
const U=C.window.__vila.u470;
const ctx={save(){},restore(){},translate(){},scale(){},set fillStyle(v){},get fillStyle(){return ''},fillRect:(x,y,w,h)=>calls.push([x,y,w,h]),globalAlpha:1};
ok('progresso do golpe',U.prog470(.25)===0&&U.prog470(0)===1&&U.prog470(.125)===.5);
ok('martelo desce de cima para frente',U.ang470('martelo',0)<0&&U.ang470('martelo',1)>90);
ok('direção: frente para a direita no fim',JSON.stringify(U.vec470(1,0,90).map(v=>Math.round(v)))==='[1,0]'&&JSON.stringify(U.vec470(1,0,0).map(v=>Math.round(v)))==='[0,-1]');
ok('lança avança na estocada',U.reach470('lanca',1)[1]>U.reach470('lanca',0)[1]);
const e={id:1,face:[0,1],moveP:1,equip:{arma:'lanca'},swing:0};
calls.length=0; C.hd125(ctx,e,0); ok('lança parada: o original não desenha a arma e a lança comprida aparece',heldSeen===null&&calls.some(c=>c[3]>=20),calls.length);
e.equip.arma='espada'; C.hd125(ctx,e,0); ok('espada parada: fica o desenho de antes',heldSeen==='espada');
e.swing=.12; e.equip.arma='clava'; calls.length=0; C.hd125(ctx,e,0); ok('no golpe o desenho genérico some e o martelo é desenhado',lastSwing===0&&e.swing===.12&&calls.length>8);
e.swing=0; e.equip={arma:'espada',escudo:'escudo_madeira'}; C.ITEMS.escudo_madeira={n:'Escudo',slot:'escudo',b:{},col:'#a8743c'}; calls.length=0; C.hd125(ctx,e,0); ok('escudo aparece no braço',calls.length>=3);
ok('escudo entra na chave do desenho guardado',C.pkey117(e).endsWith('|eescudo_madeira'));
ok('versão',C.VER214==='470');
report('arma na mão 470');
