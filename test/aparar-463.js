// Parte 463: aparar no tempo certo. Roda sem navegador. Uso: node test/aparar-463.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], hits=[];
const C=load(['458','462','463'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}}}, MON:{urso:{n:'Urso'}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null,
  SLOTS:[['arma','Arma']], SLOTPIX111:{}, MAT111:[], KBA159:[['ShiftLeft','Correr']],
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), MEL252:{t:0}, STA160:{v:100,tired:false,last:0}, input:{act:false},
  monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, doAction(){}, drawParts63(){}, stepFrame(){}, lerp:(a,b)=>b,
  varBite(){}, applyHit:(d,s)=>hits.push(d), threat240:()=>null, typing:()=>false, MG:false, $:()=>null, document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){}}),body:{appendChild(){}},getElementById:()=>null,querySelector:()=>null},
  addEventListener(){}, setInterval:()=>0, animalGrid:new Map(), idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  lastActAt:0, setTimeout:()=>0, tilePx:()=>32, SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, hiss(){}, VER214:'462' },process.argv[2]);
const U=C.window.__vila.u463, D=C.window.__vila.u462; C.S.ctrl=1; C.S.inside=false; C.S.animals=[];
ok('janela de 0,3 s',U.parry463(1250,1000,0,0)&&!U.parry463(1400,1000,0,0)&&!U.parry463(1100,1000,800,0)&&!U.parry463(1100,1000,0,1000));
const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'espada'},bag:{}}; C.__me=p; const a={kind:'urso',x:6,y:5,hp:50}; C.S.animals.push(a);
C.__now=1000; D.start462('tab'); C.__now=1200; const n0=hits.length; C.applyHit(2,a); ok('aparou: golpe não entra e não gasta fôlego',hits.length===n0&&C.STA160.v===100&&fl.includes('Aparou!'));
ok('bicho tonto e marcado para contra-ataque',a.st458>1200&&a.rip463===3200);
C.__now=1250; C.applyHit(2,a); ok('segundo golpe na mesma guarda só bloqueia',hits.length===n0+1);
D.stop462('tab'); C.__now=1300; const hp0=a.hp; a.rip463=3200; C.monHit(p,a,{x:6,y:5}); ok('contra-ataque +50%',hp0-a.hp===7.5&&fl.includes('contra-ataque!'),hp0-a.hp);
const hp1=a.hp; C.monHit(p,a,{x:6,y:5}); ok('só o primeiro golpe tem o bônus',hp1-a.hp===5);
// anti-pisca
C.__now=1500; D.start462('tab'); D.stop462('tab'); C.__now=1700; D.start462('tab'); C.__now=1800; const n1=hits.length; C.applyHit(2,a); ok('levantar e baixar sem parar não apara',hits.length===n1+1);
D.stop462('tab'); C.__now=5000; const boss={kind:'urso',boss:1,x:6,y:5,hp:80}; D.start462('tab'); C.__now=5100; const n2=hits.length; C.applyHit(3,boss); ok('chefe: apara mas não fica tonto',hits.length===n2&&!boss.st458&&boss.rip463>5100);
ok('versão',C.VER214==='463');
report('aparar 463');
