// Parte 474: duas armas e troca rápida. Roda sem navegador. Uso: node test/troca-474.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], L={}, PF=[], OW=[], SV=[]; let tick=null;
const C=load(['458','474'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}},martelo_troll:{n:'Martelo',slot:'arma',b:{dmg:4}},clava:{n:'Clava',slot:'arma',b:{dmg:1}},chapeu:{n:'Chapéu',slot:'chapeu'}}, MON:{urso:{n:'Urso',hp:10}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null,
  PFIELDS:PF, OWN:OW, SAVE379:SV, playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, monMax:a=>10,
  setInterval:f=>{ tick=tick||f; return 1; }, animalGrid:new Map(), idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){}}),body:{appendChild(){}},getElementById:()=>null},
  addEventListener:(t,f)=>{ L[t]=f; }, work:null, MG:null, renderSheet(){}, loadFrom:()=>true, help177:()=>'a<br>Na forja dá para b', updateHUD(){}, hbRender160(){}, VER214:'473' },process.argv[2]);
const U=C.window.__vila.u474; C.S.ctrl=1; C.S.animals=[];
ok('2ª arma vai para o save',PF.includes('arma2474')&&OW.includes('arma2474')&&SV.includes('arma2474'));
const p={id:1,x:5,y:5,face:[1,0],items:['espada','martelo_troll','chapeu'],equip:{arma:'espada'}}; C.__me=p;
C.__now=100; tick(); p.equip.arma='martelo_troll'; tick(); ok('a arma de antes vira a 2ª',p.arma2474==='espada',p.arma2474);
C.__now=1000; ok('Y troca na hora',U.swap474()&&p.equip.arma==='espada'&&p.arma2474==='martelo_troll');
ok('troca de novo só depois de 0,3 s',!U.swap474()); C.__now=1400; ok('e volta',U.swap474()&&p.equip.arma==='martelo_troll'&&p.arma2474==='espada');
tick(); ok('trocar pelo Y não bagunça a 2ª',p.arma2474==='espada');
const a={kind:'urso',x:6,y:5,hp:500,max:500}; C.S.animals.push(a); C.__now=1500; const h0=a.hp; C.monHit(p,a,{x:6,y:5}); const d1=h0-a.hp;
C.__now=3500; const h1=a.hp; C.monHit(p,a,{x:6,y:5}); const d2=h1-a.hp; ok('golpe de troca bate 20% mais',d1>d2&&fl.includes('golpe de troca!'),[d1,d2]);
p.arma2474='chapeu'; ok('chapéu não é arma',!U.second474(p)); p.arma2474='clava'; ok('arma que você não tem não vale',!U.second474(p));
p.arma2474=null; C.__now=5000; ok('sem 2ª arma avisa',!U.swap474()&&C.__toasts.some(t=>/Sem 2ª arma/.test(t)));
p.arma2474='espada'; p.equip.arma=null; C.__now=6000; ok('de mãos vazias pega a 2ª',U.swap474()&&p.equip.arma==='espada'&&p.arma2474===null);
p.arma2474='martelo_troll'; ok('Mochila mostra a escolha',/data-sw474/.test(U.html474(p))&&/Martelo/.test(U.html474(p)));
let pd=0; C.__now=7000; L.keydown({code:'KeyY',repeat:false,preventDefault(){ pd=1; }}); ok('tecla Y troca',pd===1&&p.equip.arma==='martelo_troll');
C.S.ents=[{id:2,items:['espada'],arma2474:'clava'},{id:3,items:['espada'],arma2474:'espada'}]; C.loadFrom('x'); ok('save limpa arma que não tem',C.S.ents[0].arma2474===null&&C.S.ents[1].arma2474==='espada');
ok('guia explica',C.help177().includes('<b>Y</b>'));
ok('versão',C.VER214==='474');
report('duas armas 474');
