// Parte 466: maestria de arma. Roda sem navegador. Uso: node test/maestria-466.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const grid=new Map(), fl=[];
const C=load(['458','466'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}}}, MON:{urso:{n:'Urso'}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null, PFIELDS:[], OWN:[], SV372:[],
  renderSheet(){}, loadFrom:()=>true, lvl63(){}, playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), MEL252:{t:0},
  monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); if(a.hp<=0) C.S.animals.splice(C.S.animals.indexOf(a),1); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){},
  animalGrid:{get:i=>grid.get(i)}, idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, VER214:'465' },process.argv[2]);
const U=C.window.__vila.u466, B=C.window.__vila.u458; C.S.animals=[]; C.S.ctrl=1;
ok('níveis',U.lv466(0)===1&&U.lv466(19)===1&&U.lv466(20)===2&&U.lv466(240)===5&&U.lv466(9999)===5);
ok('próximo nível',U.next466(25)===60&&U.next466(300)===null);
ok('+4% por nível',Math.abs(U.mul466(5)-1.16)<1e-9&&U.mul466(1)===1);
ok('limpa o save',JSON.stringify(U.clean466({espada:12.7,foo:3,lanca:-1}))==='{"espada":12}');
const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'espada'}}; const a={kind:'urso',x:6,y:5,hp:100}; C.S.animals.push(a);
C.monHit(p,a,{x:6,y:5}); ok('golpe dá 1 de maestria',p.ms466.espada===1);
const w={kind:'urso',x:6,y:5,hp:1}; C.S.animals.push(w); C.monHit(p,w,{x:6,y:5}); ok('vencer dá 3',p.ms466.espada===4);
p.ms466.espada=19; C.monHit(p,a,{x:6,y:5}); ok('subiu de nível avisa',C.__toasts.some(t=>/Maestria de Espada nível 2/.test(t)));
p.ms466.espada=240; const hp0=a.hp; C.monHit(p,a,{x:6,y:5}); ok('nível 5: 5×1,16 = 5,8 → 6',hp0-a.hp===6,hp0-a.hp);
// golpe da maestria
const b={kind:'urso',x:4,y:4,hp:50}, d={kind:'urso',x:5,y:6,hp:50}; [b,d].forEach(z=>{ C.S.animals.push(z); grid.set(C.idx(z.x,z.y),z); });
B.PRE458.push(c=>{ if(C.__fin) c.final460=true; }); C.__fin=true; C.monHit(p,a,{x:6,y:5}); C.__fin=false; ok('giro da espada acerta todos em volta',b.hp<50&&d.hp<50&&fl.includes('Giro da espada!'),[b.hp,d.hp]);
ok('Mochila mostra a maestria',U.msHTML466(p).includes('Espada · nível 5'));
ok('versão',C.VER214==='466');
report('maestria 466');
