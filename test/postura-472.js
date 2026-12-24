// Parte 472: postura e queda. Roda sem navegador. Uso: node test/postura-472.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[]; let tick=null;
const C=load(['458','472'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}},clava:{n:'Clava',slot:'arma',b:{dmg:1}}}, MON:{urso:{n:'Urso',hp:10},slime:{n:'Slime',hp:3}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null,
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, monMax:a=>C.MON[a.kind].hp,
  setInterval:f=>{ tick=f; return 1; }, animalGrid:new Map(), idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, VER214:'471' },process.argv[2]);
const U=C.window.__vila.u472; C.S.ctrl=1; C.S.animals=[];
ok('quem tem postura',U.has472({},10)&&U.has472({boss:1},3)&&!U.has472({},3));
ok('quanto enche',U.gain472({cat:'espada',a:{}})===10&&U.gain472({cat:'martelo',a:{}})===20&&U.gain472({cat:'espada',final460:1,a:{}})===35&&Math.abs(U.gain472({cat:'espada',a:{boss:1}})-6)<1e-9);
ok('esvazia depois de 2 s',U.decay472(50,1000,1)===50&&U.decay472(50,2500,1)===35);
const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'clava'}}; const a={kind:'urso',x:6,y:5,hp:500,max:500}; C.S.animals.push(a);
for(let i=0;i<4;i++){ C.__now=1000+i*100; C.monHit(p,a,{x:6,y:5}); } ok('4 marteladas: 80 de postura',a.po472===80,a.po472);
C.__now=1500; C.monHit(p,a,{x:6,y:5}); ok('cheia: caiu, não morde e leva +50%',a.po472===0&&a.down472===3500&&a.bite>=2&&fl.includes('Caiu!'));
const hp0=a.hp; C.__now=1600; C.monHit(p,a,{x:6,y:5}); ok('caído leva 50% a mais (4×1,6×1,5 = 9,6 → 9,5)',hp0-a.hp===9.5,hp0-a.hp);
ok('caído não enche de novo',!a.po472);
const s={kind:'slime',x:6,y:5,hp:30}; C.S.animals.push(s); C.monHit(p,s,{x:6,y:5}); ok('bicho fraco não tem postura',!s.po472);
C.__now=10000; a.po472=40; a.pt472=7000; tick(); ok('esvazia sozinha',a.po472<40);
ok('versão',C.VER214==='472');
report('postura e queda 472');
