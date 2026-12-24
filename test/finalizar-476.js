// Parte 476: finalizar. Roda sem navegador. Uso: node test/finalizar-476.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], draws=[];
const C=load(['458','476'],{ ITEMS:{clava:{n:'Clava',slot:'arma',b:{dmg:1}}}, MON:{urso:{n:'Urso',hp:20,loot:{carne:6,couro:3}},slime:{n:'Slime',hp:3}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null, LABEL:{carne:'Carne',couro:'Couro'}, PREF:{},
  playerDmg0:p=>1, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); if(a.hp<=0) C.S.animals=C.S.animals.filter(x=>x!==a); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, monMax:a=>C.MON[a.kind].hp,
  setInterval:()=>1, animalGrid:new Map(), idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, savePref(){}, updateHUD(){}, help177:()=>'a<br>Na forja dá para b', VER214:'475' },process.argv[2]);
const U=C.window.__vila.u476; C.S.ctrl=1; C.S.animals=[];
ok('só com tonto e pouca vida',U.can476({hp:5,st458:2000},1000,20)&&!U.can476({hp:7,st458:2000},1000,20)&&!U.can476({hp:5},1000,20));
ok('caído também vale',U.can476({hp:3,down472:2000},1000,20)&&U.can476({hp:3,st273:2000},1000,20));
ok('chefe e elite não',!U.can476({hp:1,st458:2000,boss:1},1000,20)&&!U.can476({hp:1,st458:2000,elite:1},1000,20)&&!U.can476({hp:1,st458:2000,big279:1},1000,20));
const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'clava'},bag:{}}; C.__me=p;
const a={kind:'urso',x:6,y:5,hp:5,max:20,st458:5000}; C.S.animals.push(a); C.__now=1000;
let mark=false; const ctx={save(){},restore(){},translate(){},scale(){},strokeText(){},fillText(t){ if(t==='Finalizar') mark=true; },beginPath(){},moveTo(){},lineTo(){},closePath(){},fill(){}};
C.drawMon(ctx,a,0,0,{},1); ok('mostra Finalizar em cima',mark&&C.__toasts.some(t=>/finalizar/.test(t)));
C.monHit(p,a,{x:6,y:5}); ok('um golpe fraco acaba com ele',!C.S.animals.includes(a)&&fl.includes('FINALIZADO!'));
ok('saque a mais',(p.bag.carne===3)||(p.bag.couro===2),p.bag);
const b={kind:'urso',x:6,y:5,hp:5,max:20}; C.S.animals.push(b); C.monHit(p,b,{x:6,y:5}); ok('sem tonto é golpe normal',b.hp>=3&&b.hp<5&&C.S.animals.includes(b),b.hp);
mark=false; b.st458=0; C.drawMon(ctx,b,0,0,{},1); ok('sem tonto não mostra',!mark);
const m={kind:'slime',x:2,y:2,hp:1,max:5,st273:5000}; const c=C.window.__vila.u458.begin458(p,m,true); C.window.__vila.u458.end458(c,1); 
ok('na caverna também (e dá moedas)',c.fin476===1&&p.bag.moedas===3,[c.fin476,p.bag]);
ok('guia explica',C.help177().includes('Finalizar'));
ok('versão',C.VER214==='476');
report('finalizar 476');
