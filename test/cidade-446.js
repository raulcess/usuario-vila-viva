// Parte 446: Coreto, Estalagem e Casa de banhos. Roda sem navegador. Uso: node test/cidade-446.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const B=[], draws=[];
const VILA_PLAN=[], NO_UPG=new Set(), BD={casa:{n:'Casa'}};
let vis=0, spawned=[];
const C=load(['446'],{ BD, VILA_PLAN, NO_UPG, BLD_LABEL:{}, MIC289:{}, BIC144:{}, MKEY289:new Set(), BCAT341:{}, SOC44:{}, T:16, SE:()=>({snow:false}), hour:()=>17,
  R:(c,x,y,w,h,col)=>draws.push(col), blds:()=>B, pop:()=>10, cap:()=>12, pickProf:()=>'lenhador', profLabel:()=>'Lenhador',
  visitorSpawn:()=>{ vis++; }, spawnVillager:(p,x,y)=>{ const e={id:50+spawned.length,name:'Novo',prof:p,x,y}; spawned.push(e); return e; },
  drawBld0:()=>draws.push('base'), leisure:()=>[], computeJoy(){ C.S.joyF=[[5,'x']]; C.S.joyT=50; }, dailyVillage(){}, bldPanel:()=>'<p>base</p>', VER214:'445' },process.argv[2]);
const U=C.window.__vila.u446;
ok('três prédios novos da vila',BD.coreto&&BD.estalagem&&BD.banhos&&BD.estalagem.vila&&BD.estalagem.w===3);
ok('entram no plano da vila',VILA_PLAN.length===3);
C.S.era=3; ok('coreto com 22 moradores na era 3',VILA_PLAN.find(x=>x[0]==='coreto')[1](22)&&!VILA_PLAN.find(x=>x[0]==='coreto')[1](21));
ok('estalagem pede era 4',!VILA_PLAN.find(x=>x[0]==='estalagem')[1](40)); C.S.era=4; ok('estalagem com 26 na era 4',VILA_PLAN.find(x=>x[0]==='estalagem')[1](26));
ok('sem reforma',NO_UPG.has('coreto')&&NO_UPG.has('banhos'));
ok('nomes e ícones registrados',C.BLD_LABEL.banhos==='Casa de banhos'&&C.MIC289.estalagem&&C.MKEY289.has('coreto')&&C.BCAT341.banhos==='publico'&&C.SOC44.coreto===2);
ok('sem prédio, sem efeito',!C.leisure().length);
B.push({type:'coreto',done:true,x:0,y:0,w:2,h:2},{type:'estalagem',done:true,x:5,y:5,w:3,h:2},{type:'banhos',done:true,x:9,y:0,w:2,h:2});
ok('coreto e estalagem aliviam cansaço',C.leisure().map(x=>x[0]).join()==='6,2');
ok('felicidade: frio sem lenha',JSON.stringify(U.joy446({banhos:1},true,true))==='[[8,"Casa de banhos quente no frio"]]');
ok('felicidade: inverno normal',U.joy446({banhos:1},false,true)[0][0]===3); ok('felicidade: coreto e estalagem',U.joy446({coreto:1,estalagem:1},false,false).length===2);
C.S.cold=true; C.S.season=3; C.computeJoy(); ok('entra no cálculo da vila',C.S.joyT===50+4+2+8,C.S.joyT);
C.S.ents=[{id:1,name:'Zé',sick:1}]; C.S.fed=true; C.S.joy=70; C.S.day=9; C.S.visitor=null; const rnd=Math.random; Math.random=()=>0.1; U.daily446(); Math.random=rnd;
ok('estalagem chama visitante',vis===1); ok('alguém de fora fica para morar',spawned.length===1&&C.__logs.some(m=>/estalagem e resolveu ficar/.test(m)));
ok('casa de banhos cura',C.S.ents[0].sick===0&&C.__logs.some(m=>/casa de banhos/.test(m)));
C.S.joy=40; Math.random=()=>0.1; U.daily446(); Math.random=rnd; ok('vila triste: ninguém fica',spawned.length===1);
C.role='guest'; U.daily446(); ok('convidado não roda o dia',spawned.length===1); C.role='host';
draws.length=0; C.drawBld0({},B[1]); ok('desenha a estalagem',draws.length>30&&!draws.includes('base'));
draws.length=0; C.drawBld0({},{type:'coreto',done:false,x:0,y:0,w:2,h:2}); ok('obra em andamento usa o desenho de obra',draws.join()==='base');
for(const t of ['coreto','banhos']){ draws.length=0; C.drawBld0({fillRect(){},set fillStyle(v){}},B.find(b=>b.type===t)); ok('desenha '+t,draws.length>15); }
ok('painel explica o que faz',/O que faz/.test(C.bldPanel(B[2],{}))&&!/O que faz/.test(C.bldPanel({type:'casa'},{})));
ok('versão',C.VER214==='446');
report('cidade 446');
