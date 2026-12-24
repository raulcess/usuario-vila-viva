// Parte 460: sequência de golpes no ritmo. Roda sem navegador. Uso: node test/sequencia-460.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const grid=new Map(), fl=[];
const C=load(['458','460'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}},punhos_colosso:{n:'Punhos',slot:'arma',b:{dmg:7}}}, MON:{urso:{n:'Urso'}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null,
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), MEL252:{t:0},
  monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){},
  animalGrid:new Map(), idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, occupied:()=>false, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  pushSpot245:(a,p,k)=>({x:a.x+k,y:a.y}), movMon245:(a,x,y)=>{ a.x=x; a.y=y; }, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, VER214:'459' },process.argv[2]);
const U=C.window.__vila.u460; C.S.animals=[]; C.S.ctrl=1;
ok('primeiro golpe e janela',U.next460(0,0,1000,600,false)===1&&U.next460(1,1000,2200,600,false)===2&&U.next460(1,1000,2400,600,false)===1&&U.next460(2,1000,1500,600,true)===1);
ok('cedo demais só com mais de 150 ms',U.early460(1000,1200)&&!U.early460(1000,1100));
ok('punhos precisam de 4',U.need460('punhos')===4&&U.need460('espada')===3);
const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'espada'}}; const a={kind:'urso',x:6,y:5,hp:100}; C.S.animals.push(a);
const hit=t=>{ C.__now=t; C.MEL252.t=t+600; C.monHit(p,a,{x:a.x,y:a.y}); };
hit(1000); hit(1650); const hp2=a.hp; hit(2300); ok('3º golpe é o final (+60%) e empurra',hp2-a.hp===8&&fl.includes('Golpe final!')&&a.x===7,[hp2-a.hp,a.x]);
ok('dois primeiros normais',100-hp2===10);
hit(2950); ok('depois do final recomeça em 1',U.CB460.n===1);
// clicar cedo quebra
C.MEL252.t=3550; C.__now=3000; C.huntHit59(p,{x:a.x,y:a.y}); ok('clique antes da hora quebra',U.CB460.broke&&U.CB460.n===0&&fl.includes('fora do ritmo'));
hit(3560); ok('depois de quebrar o próximo é o 1',U.CB460.n===1);
// chefe não é empurrado
const b={kind:'urso',boss:1,x:6,y:6,hp:100}; C.S.animals.push(b); U.CB460.n=2; U.CB460.last=4100; C.__now=4200; C.monHit(p,b,{x:6,y:6}); ok('chefe leva o final mas não sai do lugar',b.x===6&&100-b.hp===8);
ok('versão',C.VER214==='460');
report('sequência de golpes 460');
