// Parte 487: chefes da história com desenho e golpes próprios. Roda sem navegador. Uso: node test/chefes-historia-487.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[]; let b0n=0;
const C=load(['487'],{ window:{__vila:{u480:{addTip480(){}},u455:{cone455:(mx,my,d)=>[[mx+d[0],my],[mx+2*d[0],my]]}}}, DIRS:[[0,-1],[1,0],[0,1],[-1,0]], MONX:{}, boss152:()=>{ b0n++; }, dg152Tick(){},
  dgWalk:(x,y)=>x>=0&&y>=0&&x<20&&y<20, floatText:t=>fl.push(t), burst63(){}, document:{createElement:()=>({getContext:()=>({fillRect(){}})})}, VER214:'486', ITEMS:{x:{n:'X'}}, bossDrop:()=>true },process.argv[2]);
const U=C.window.__vila.u487; const D={mon:[],px:5,py:5,face:[1,0],tel152:[]}; C.DG=D; C.__now=1000;
ok('Corina e Tibúrcio com desenho próprio',['lm_corina','lm_tiburcio'].every(k=>U.SPR487[k].f.every(f=>f.length===24&&f.every(r=>r.length===24))));
ok('desenhos trocados',typeof C.MONX.lm_corina==='function'&&typeof C.MONX.boitata425==='function');
ok('sequência dos golpes',U.next487('lm_corina',0,false)==='canto'&&U.next487('lm_corina',1,false)==='mare'&&U.next487('lm_tiburcio',2,true)==='giro'&&U.next487('boitata425',2,true)==='brasas');
ok('martelada: 3 na frente e a rachadura',U.hammer487(5,5,[1,0],()=>true).length===7);
ok('gomos do Boitatá',U.body487(0,1,1).length===8);
const co={id:1,kind:'lm_corina',boss:true,x:7,y:5,hp:160,max:160,dmg:2,sk487:0}; D.mon.push(co); C.boss152(co,{},.1); ok('Corina canta em anel',co.pd487&&co.pd487.k==='canto'&&D.tel152.length>5&&b0n===0);
C.dg152Tick({},1.3); ok('a canção pesa o passo',D.slow152>2&&fl.includes('a canção pesa…'));
const bo={id:2,kind:'boitata425',boss:true,x:2,y:5,hp:190,max:190,dmg:2,sk487:0}; D.mon=[bo]; D.tel152=[]; C.boss152(bo,{},.1); ok('Boitatá avisa o rastro',bo.pd487&&bo.pd487.k==='rastro');
C.dg152Tick({},1.1); ok('corre e deixa fogo no chão',bo.x===4&&D.hz485.length>=3&&D.hz485.every(h=>h.k==='brasa'));
bo.sk487=0; C.boss152(bo,{},.1); ok('olhar de fogo em cone',D.tel152.some(q=>q.k==='cone'));
const n=b0n; C.boss152(bo,{},.1); ok('Boitatá ainda usa os golpes de antes entre os novos',b0n===n+1);
ok('chefe sem relíquia não trava ao cair',C.bossDrop({n:'Boitatá'})===false&&C.bossDrop({item:'x'})===true);
ok('versão',C.VER214==='487');
report('chefes história 487');
