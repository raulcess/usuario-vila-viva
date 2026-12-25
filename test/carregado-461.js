// Parte 461: golpe carregado. Roda sem navegador. Uso: node test/carregado-461.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const grid=new Map(), fl=[], toasts=[]; let acts=0;
const C=load(['458','461'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}}}, MON:{urso:{n:'Urso'}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null,
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), MEL252:{t:0}, STA160:{v:100,tired:false,last:0}, input:{act:false},
  monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); }, huntHit59(){}, playerTarget:p=>({kind:'hunt',x:6,y:5}), dgTarget:()=>null, dgAction(){}, drawMon(){},
  doAction:()=>{ acts++; const p=C.__me; const a=grid.get(C.idx(6,5)); if(a) C.monHit(p,a,{x:6,y:5}); }, stepFrame(){}, drawParts63(){}, lerp:(a,b,t)=>b,
  animalGrid:{get:i=>grid.get(i)}, idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  lastActAt:0, setTimeout:()=>0, tilePx:()=>32, SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, VER214:'460' },process.argv[2]);
const U=C.window.__vila.u461; C.S.animals=[]; C.S.ctrl=1; C.S.inside=false;
ok('anel enche em 0,7 s',U.frac461(1350,1000)===.5&&U.frac461(2000,1000)===1);
ok('precisa de fôlego',U.canFire461(1700,1000,25,false)&&!U.canFire461(1700,1000,10,false)&&!U.canFire461(1500,1000,80,false));
const p={id:1,x:5,y:5,fx:5,fy:5,moveP:1,face:[1,0],equip:{arma:'espada'}}; C.__me=p; const a={kind:'urso',x:6,y:5,hp:100}; grid.set(C.idx(6,5),a); C.S.animals.push(a);
// segura
C.input.act=true; C.__now=1000; C.stepFrame(1000); ok('começou a carregar perto do urso',U.CH461.on);
C.__now=1050; C.doAction(); const n1=acts; C.__now=1300; C.doAction(); ok('segurando não repete o golpe',acts===n1,[acts,n1]);
C.__now=1750; C.stepFrame(1750); ok('anel cheio',U.CH461.ready);
const hp0=a.hp; C.input.act=false; C.__now=1800; C.stepFrame(1800); ok('soltar dá 2,5× o dano e deixa tonto',hp0-a.hp===12.5&&fl.includes('Golpe carregado!')&&a.st458>1800,hp0-a.hp);
ok('gastou 20 de fôlego',C.STA160.v===80);
// solta cedo: não sai nada
C.input.act=true; C.__now=3000; C.stepFrame(3000); const hp1=a.hp; C.input.act=false; C.__now=3300; C.stepFrame(3300); ok('soltar antes de encher não sai golpe carregado',a.hp===hp1&&!U.CH461.on);
// sem fôlego
C.STA160.v=5; C.input.act=true; C.__now=4000; C.stepFrame(4000); C.__now=4800; C.stepFrame(4800); C.input.act=false; C.__now=4850; const hp2=a.hp; C.stepFrame(4850); ok('sem fôlego avisa e sai um golpe normal (Parte 509), sem o carregado',a.hp<hp2&&hp2-a.hp<12.5&&C.__toasts.some(t=>/fôlego/.test(t)),[hp2,a.hp]);
// sem inimigo à frente não carrega
C.playerTarget=()=>({kind:'gather',x:6,y:5}); C.STA160.v=100; C.input.act=true; C.__now=6000; C.stepFrame(6000); ok('longe de inimigo segurar não carrega',!U.CH461.on); C.input.act=false; C.stepFrame(6100);
ok('versão',C.VER214==='461');
report('golpe carregado 461');
