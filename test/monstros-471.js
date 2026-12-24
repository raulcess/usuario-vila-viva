// Parte 471: monstros com jeito de lutar. Roda sem navegador. Uso: node test/monstros-471.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const grid=new Map(), fl=[], hits=[]; let stepped=0;
const C=load(['458','471'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}},clava:{n:'Clava',slot:'arma',b:{dmg:1}}}, MON:{javali:{n:'Javali',dmg:1,aggro:0},esqueleto:{n:'Esqueleto',dmg:1.5},aranha:{n:'Aranha',dmg:1},lobo_neve:{n:'Lobo',dmg:1}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null, role:'solo', lobby:false,
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, drawParts63(){},
  monStep:(a,dt)=>{ stepped++; }, biteEnt:(a,t)=>hits.push(['mordida',C.MON[a.kind].dmg]), monDmg:a=>C.MON[a.kind].dmg, applyHit:(d,s)=>hits.push(['golpe',d]), moveAnimal:(a,x,y)=>{ a.x=x; a.y=y; }, pushSpot245:(a,p,k)=>({x:a.x+(a.x-p.x)*k,y:a.y+(a.y-p.y)*k}), bfs:()=>({path:[[9,9]]}),
  animalGrid:{get:i=>grid.get(i),set:(i,a)=>grid.set(i,a),delete:i=>grid.delete(i)}, idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, VER214:'470' },process.argv[2]);
const U=C.window.__vila.u471; C.S.ctrl=1; C.S.animals=[]; C.S.center={x:100,y:100};
ok('linha da investida',U.chargeLine471(2,5,6,5,()=>true).c.length===4&&U.chargeLine471(2,5,3,5,()=>true)===null&&U.chargeLine471(2,5,6,6,()=>true)===null&&U.chargeLine471(2,5,6,5,(x)=>x!==4)===null);
ok('frente do esqueleto',U.front471(5,5,1,7,5)&&!U.front471(5,5,1,3,5)&&!U.front471(5,5,1,5,7));
ok('casa do cerco',JSON.stringify(U.flank471(5,5,6,5))==='[4,5]');
ok('pelas costas',U.behind471(5,5,1,0,4,5)&&!U.behind471(5,5,1,0,6,5));
const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'espada'}}; C.__me=p;
// javali
const j={kind:'javali',x:2,y:5,hp:9,angry:3,face:1,bite:0}; C.S.animals.push(j); C.__now=1000; C.monStep(j,.1); ok('javali avisa a investida',j.ch471&&U.TEL471.length===1&&fl.includes('!'));
C.__now=1500; const s0=stepped; C.monStep(j,.1); ok('durante o aviso ele não anda',stepped===s0);
C.__now=1800; C.monStep(j,.1); ok('na hora: investida acerta quem ficou na faixa (1,5× o dano)',hits.some(h=>h[0]==='golpe'&&h[1]===1.5)&&j.x===4,j.x);
grid.clear(); j.x=1; j.cd471=0; C.__now=9000; C.monStep(j,.1); p.y=6; C.__now=9800; C.monStep(j,.1); ok('quem sai da faixa faz o javali tropeçar',fl.includes('tropeçou!')&&j.st458>9800); p.y=5;
// esqueleto
const e={kind:'esqueleto',x:6,y:5,hp:50,face:-1}; C.S.animals.push(e); C.monHit(p,e,{x:6,y:5}); ok('esqueleto de frente: metade do dano (4×0,75×0,5)',50-e.hp===1.5&&fl.includes('defendeu!'),50-e.hp);
p.equip.arma='clava'; const hp0=e.hp; C.monHit(p,e,{x:6,y:5}); ok('martelo passa pela defesa',hp0-e.hp===9.5,hp0-e.hp); p.equip.arma='espada';
e.face=1; const hp1=e.hp; C.monHit(p,e,{x:6,y:5}); ok('pelas costas leva tudo (4×0,75)',hp1-e.hp===3,hp1-e.hp);
// aranha
const r={kind:'aranha',x:6,y:5,hp:9}; C.S.animals.push(r); const rnd=Math.random; C.Math=Object.create(Math); C.Math.random=()=>0; Math.random=()=>0; C.__now=20000; C.monStep(r,.1); Math.random=rnd; ok('aranha recua e marca a teia onde você está',r.web471&&r.web471.x===5&&r.x===8,r);
C.__now=20800; C.monStep(r,.1); ok('ficou na teia: lento',p.slowT>20800&&fl.includes('presa na teia!'));
// lobos
grid.clear(); const w1={kind:'lobo_neve',x:6,y:5,hp:9}, w2={kind:'lobo_neve',x:8,y:8,hp:9,repath:0}; C.S.animals.push(w1,w2); C.monStep(w2,.1); ok('segundo lobo vai para trás de você',JSON.stringify(w2.fl471)==='[4,5]');
w2.x=4; w2.y=5; hits.length=0; C.biteEnt(w2,p); ok('mordida pelas costas com bando: 1,5×',hits[0][1]===1.5,hits); ok('dano do lobo volta ao normal',C.MON.lobo_neve.dmg===1);
w2.angry=0; C.monHit(p,w1,{x:6,y:5}); ok('bater num lobo chama o bando',w2.angry>=6);
ok('versão',C.VER214==='471');
report('monstros com jeito 471');
