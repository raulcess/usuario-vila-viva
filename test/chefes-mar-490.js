// Parte 490: chefes do mar. Roda sem navegador. Uso: node test/chefes-mar-490.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], tt=[], CH={}, MON={}, BOSS={}, MONX={}, MUL=[]; let ie=0, b0n=0;
const C=load(['490'],{ window:{__vila:{u480:{CH480:CH,addTip480(){}},u454:{TT454:{}},u458:{MUL458:MUL,CAT458:{martelo:{tipo:'impacto'},espada:{tipo:'corte'}}}}}, ITEMS:{}, BOSS, MON, MONX, DIRS:[[0,-1],[1,0],[0,1],[-1,0]],
  mat346(){}, new346:(k,o)=>{ MON[k]=o.m; if(o.boss) BOSS[k]=Object.assign({},o.boss); MONX[k]=o.draw; }, islGen176:()=>({w:30,h:20,t:new Uint8Array(600).fill(1),obj:new Map(),mon:[],sx:2,sy:2,sand:null,boss:null,last:true}),
  voyage176:(p,I)=>{ C.islEnter176(p,I); }, islEnter176:()=>{ ie++; }, hash2:()=>.2, CAD:{}, boss152:()=>{ b0n++; }, dg152Tick(){}, dgAction:()=>'base', dgTarget:()=>({k:'up',x:15,y:7}), pal337:()=>null, dgRender(){}, dgI:(x,y)=>y*21+x,
  dgWalk:(x,y)=>!!(C.DG&&C.DG.t&&C.DG.t[y*C.DG.w+x]), floatText:t=>fl.push(t), toast:m=>tt.push(m), shake63(){}, sfx(){}, updateHUD(){}, VER214:'489' },process.argv[2]);
const U=C.window.__vila.u490; C.S.day=30;
ok('dois chefes do mar e tentáculo',BOSS.caranguejo_rei&&BOSS.kraken&&MON.tentaculo_kr&&Object.keys(CH).length===2);
ok('caranguejo só nas ilhas longe',U.crab490(2,.2,false)&&!U.crab490(1,.2,false)&&!U.crab490(3,.2,true)&&!U.crab490(3,.6,false));
ok('kraken só em viagem longe, do dia 20, não seguido',U.kraken490(2,25,null,.1)&&!U.kraken490(1,25,null,.1)&&!U.kraken490(2,15,null,.1)&&!U.kraken490(2,25,24,.1)&&!U.kraken490(2,25,null,.5));
const F=C.islGen176({id:3,d:3},1); ok('Caranguejo-rei na praia da ilha',F.boss==='caranguejo_rei'&&F.mon.some(m=>m.boss&&m.kind==='caranguejo_rei'));
const L=U.lanes490(4,4,15,10,2,()=>.1); ok('faixas do convés',L.length===24);
// viagem com kraken
const Mr=Math.random; Math.random=()=>0; C.voyage176({},{id:5,d:3,n:'Ilha'}); Math.random=Mr; ok('Kraken agarra o barco no lugar de chegar à ilha',ie===0&&C.DG&&C.DG.kr490&&C.DG.mon.some(m=>m.kind==='kraken')&&tt.some(t=>/Kraken/.test(t)));
const D=C.DG, k=D.mon.find(m=>m.kind==='kraken'); k.sk490=0; k.n490=0; C.boss152(k,{},.1); ok('tentáculos batem em faixas',D.tel152&&D.tel152.length>=11&&b0n===0);
k.sk490=0; C.boss152(k,{},.1); ok('nuvem de tinta',D.ink490>0);
k.hp=k.max*.5; C.boss152(k,{},.1); ok('mais tentáculos sobem com a vida baixa',D.mon.filter(m=>m.kind==='tentaculo_kr').length>=3);
ok('o convés tem chão de madeira',C.pal337(D).floor[0]==='#8a6038');
D.obj.set(7*21+15,{k:'portal'}); C.dgAction({}); ok('vencido: a viagem continua até a ilha',ie===1&&C.DG===null);
// caranguejo fecha a carapaça
const cr={kind:'caranguejo_rei',x:5,y:5,sh490:C.__now+5000}; C.__now=1000; cr.sh490=5000;
ok('carapaça: só martelo passa',MUL[0]({a:cr,cat:'espada'})===.25&&MUL[0]({a:cr,cat:'martelo'})===1);
ok('versão',C.VER214==='490');
report('chefes do mar 490');
