// Parte 488: chefes do folclore. Roda sem navegador. Uso: node test/chefes-folclore-488.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], hits=[], logs=[], CH={}, MUL=[], reg={}, MON={sapo:{n:'Sapo'}}, BOSS={}, MONX={};
const C=load(['488'],{ window:{__vila:{u480:{CH480:CH,addTip480(){}},u454:{TT454:{}},u458:{MUL458:MUL}}}, ITEMS:{}, BOSS, MON, MONX, G:{GRASS:3}, nbAny203:()=>true, isWater203(){}, isTree203(){},
  mat346:(k,n)=>{ reg[k]=n; }, new346:(k,o)=>{ MON[k]=o.m; BOSS[k]=Object.assign({},o.boss); MONX[k]=o.draw; },
  monStep:()=>{}, monDaily(){}, monNight(){}, monMax:a=>a.max||20, biteEnt:(a,t)=>hits.push(a.kind), nearFoe:()=>C.__me, moveAnimal:(a,x,y)=>{ a.x=x; a.y=y; }, mkAnimal:(k,x,y)=>({kind:k,x,y}), animalGrid:{get(){},set(){},delete(){}}, idx:(x,y)=>y*100+x,
  inb:()=>true, walk:()=>true, bldAt:()=>null, floatText:t=>fl.push(t), burst63(){}, lsKick196(){}, setInterval:()=>0, Date:{now:()=>C.__now}, spawnMon:(k,b)=>{ const a={kind:k,boss:b,x:30,y:30,hp:9}; C.S.animals.push(a); return a; }, dirName:()=>'ao norte', addLog:m=>logs.push(m), killAnimal:a=>C.S.animals.splice(C.S.animals.indexOf(a),1),
  hour:()=>20, isWet:()=>false, bonus:(p,k)=>k==='light'?1:0, VER214:'487' },process.argv[2]);
const U=C.window.__vila.u488; C.S.ctrl=1; C.S.animals=[]; C.S.center={x:50,y:50}; const p={id:1,x:5,y:5}; C.S.ents=[p]; C.__me=p; C.role='solo'; C.lobby=false; C.DG=null; C.__now=1000; C.S.day=30;
ok('cinco chefes novos com vida, dano, relíquia e material',['mapinguari','iara','cuca','corpo_seco','boiuna'].every(k=>C.BOSS[k].hp>0&&C.ITEMS[C.BOSS[k].item]&&C.ITEMS[C.BOSS[k].item].boss)&&Object.keys(reg).length===5);
ok('lenda e falas no Bestiário',Object.keys(CH).length===5&&CH.iara.t==="Estátua que canta");
ok('desenho 24×24',Object.values(C.window.__vila.u488.DEF488).length===5&&typeof C.MONX.cuca==='function');
ok('hora de cada um',U.when488('mapinguari',10,false)&&!U.when488('mapinguari',22,false)&&U.when488('iara',22,false)&&!U.when488('boiuna',22,false)&&U.when488('boiuna',22,true));
// Cuca joga poção de veneno
const cu={id:5,kind:'cuca',boss:true,x:8,y:5,hp:20,max:20}; C.S.animals.push(cu); cu.sk488=0; C.monStep(cu,.1); ok('Cuca avisa a poção',cu.pd488&&cu.pd488.k==='pocao'&&C.S.wb481.length===1);
C.__now=5000; C.monStep(cu,.1); ok('poção acerta e deixa veneno no chão',hits.includes('cuca')&&C.S.hz481.some(h=>h.k==='veneno'));
cu.hp=11; cu.sk488=5; C.monStep(cu,.1); ok('Cuca chama sapos',C.S.animals.filter(a=>a.kind==='sapo').length===2);
// Iara encanta
const ia={id:6,kind:'iara',boss:true,x:9,y:5,hp:20,max:20}; C.S.animals.push(ia); ia.sk488=0; C.monStep(ia,.1); ok('Coro Partido congela quem está perto',(p.slowT||0)>C.__now&&fl.includes('❄ congelado ❄'));
// Boiúna bote prende
p.slowT=0; const bo={id:7,kind:'boiuna',boss:true,x:2,y:5,hp:20,max:20}; C.S.animals.push(bo); bo.sk488=0; C.monStep(bo,.1); ok('Boiúna avisa o bote',bo.pd488&&bo.pd488.k==='bote'); C.__now=9000; C.monStep(bo,.1); ok('bote prende no abraço',(p.slowT||0)>C.__now&&bo.x>2);
// Corpo-seco seca e cura; luz queima
const cs={id:8,kind:'corpo_seco',boss:true,x:6,y:5,hp:10,max:20}; C.S.animals.push(cs); cs.sk488=0; C.monStep(cs,.1); C.__now=12000; C.monStep(cs,.1); ok('Corpo-seco seca a vida e se cura',cs.hp>10&&fl.includes('+vida: roubou calor!'));
ok('luz queima o Corpo-seco',MUL.reduce((m,f)=>m*f({a:cs,p}),1)===1.4);
// aparecer
C.S.animals=[]; const Mr=Math.random; C.Math=Object.create(Math); Math.random=()=>0; const k=U.try488(true); Math.random=Mr; ok('à noite aparece um chefe da noite',k==='iara'&&C.S.animals[0].boss&&logs.some(l=>/Coro Partido/.test(l)));
C.monDaily(); ok('de manhã vai embora',!C.S.animals.some(a=>a.kind==='iara')&&logs.some(l=>/sumiu com o sol/.test(l)));
ok('versão',C.VER214==='488');
report('chefes folclore 488');
