// Parte 459: golpe próprio de cada categoria. Roda sem navegador. Uso: node test/golpes-459.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const grid=new Map(), fl=[], hits=[];
const C=load(['458','459'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}},lanca:{n:'Lança',slot:'arma',b:{dmg:2}},clava:{n:'Clava',slot:'arma',b:{dmg:1}}},
  MON:{urso:{n:'Urso'},slime:{n:'Slime'}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null, playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2),
  monHit:(p,a,t)=>{ const d=C.r155(C.playerDmg0(p)); a.hp-=d; hits.push([a.id,d]); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){},
  animalGrid:{get:i=>grid.get(i)}, idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, tick63(){}, drawParts63(){}, fxOn63:()=>true, SND:{}, sndVol:()=>0, fxVol108:()=>1, document:{hidden:false}, VER214:'458' },process.argv[2]);
const U=C.window.__vila.u459; C.S.animals=[]; C.S.ctrl=1;
ok('direção reta',JSON.stringify(U.dir459(5,5,7,5))==='[1,0]'&&JSON.stringify(U.dir459(5,5,5,3))==='[0,-1]');
ok('espada: os dois lados do alvo',JSON.stringify(U.extra459('espada',5,5,6,5))==='[[6,6],[6,4]]');
ok('lança: a casa atrás do alvo',JSON.stringify(U.extra459('lanca',5,5,7,5))==='[[8,5]]');
ok('martelo não pega casas extras',U.extra459('martelo',5,5,6,5).length===0);
ok('cada categoria tem efeito',U.fxOf459('espada')==='arco'&&U.fxOf459('martelo')==='onda'&&U.fxOf459('adaga')==='xis'&&U.fxOf459(null)==='pow');
const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'espada'}};
const a={id:1,kind:'urso',x:6,y:5,hp:50}, b={id:2,kind:'urso',x:6,y:6,hp:50}, d={id:3,kind:'slime',x:6,y:4,hp:50}; [a,b,d].forEach(m=>{ grid.set(C.idx(m.x,m.y),m); C.S.animals.push(m); });
C.monHit(p,a,{x:6,y:5}); ok('espada: alvo leva dano cheio e os dois do lado metade',50-a.hp===5&&50-b.hp===2.5&&50-d.hp===2.5,[a.hp,b.hp,d.hp]); ok('aviso do corte duplo',fl.includes('corte duplo!'));
ok('desenha o arco',U.PT459.some(q=>q.k==='arco'));
const e={id:4,kind:'urso',x:7,y:5,hp:50}, f={id:5,kind:'urso',x:8,y:5,hp:50}; [e,f].forEach(m=>{ grid.set(C.idx(m.x,m.y),m); C.S.animals.push(m); }); p.equip.arma='lanca';
C.monHit(p,e,{x:7,y:5}); ok('lança atravessa: o de trás leva metade',50-e.hp===4.5&&50-f.hp===2,[e.hp,f.hp]);
const g={id:6,kind:'urso',x:6,y:5,hp:50}; grid.clear(); grid.set(C.idx(6,5),g); const h={id:7,kind:'urso',x:6,y:6,hp:50}; grid.set(C.idx(6,6),h); p.equip.arma='clava';
C.monHit(p,g,{x:6,y:5}); ok('martelo não acerta o do lado',h.hp===50&&U.PT459.some(q=>q.k==='onda'));
ok('versão',C.VER214==='459');
report('golpes por categoria 459');
