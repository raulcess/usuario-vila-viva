// Parte 484: golpe próprio dos chefes de caverna. Roda sem navegador. Uso: node test/chefes-caverna-484.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], hits=[], killed=[]; let b0n=0;
const C=load(['484'],{ window:{__vila:{u480:{addTip480(){}}}}, DIRS:[[0,-1],[1,0],[0,1],[-1,0]], MON:{aranha:{run:.5,dmg:1},esqueleto:{run:.5,dmg:1.5,hp:6},slime:{run:.5,dmg:1},golem:{run:.6,dmg:2},colosso:{run:.6,dmg:2}}, BOSS:{},
  boss152:()=>{ b0n++; }, dg152Tick(){}, dgMonAt:(x,y)=>C.DG.mon.find(m=>m.x===x&&m.y===y), dgAction:()=>'bateu', dgKill:(m)=>{ killed.push(m.kind); C.DG.mon.splice(C.DG.mon.indexOf(m),1); }, drawMon(){},
  dgWalk:(x,y)=>x>=0&&y>=0&&x<20&&y<20, applyHit:d=>hits.push(d), floatText:t=>fl.push(t), burst63(){}, shake63(){}, sfx(){}, VER214:'483' },process.argv[2]);
const U=C.window.__vila.u484; const D={mon:[],px:5,py:5,face:[1,0],tel152:[]}; C.DG=D; C.__now=1000;
ok('9 chefes de caverna com golpe próprio',Object.keys(U.SIG484).length===9);
ok('anel e cruz',U.ring484(5,5,2,3).length===20&&U.cross484(5,5,2,()=>true).length===8&&U.cross484(5,5,3,(x)=>x<7).length===10);
ok('olhando para o chefe',U.facing484([1,0],5,5,8,5)&&!U.facing484([-1,0],5,5,8,5));
ok('casa atrás',JSON.stringify(U.behind484(5,5,[1,0]))==='[4,5]');
ok('divisões do slime',U.splits484(10,10)===0&&U.splits484(6,10)===1&&U.splits484(3,10)===2);
// cobra encara
const cb={id:1,kind:'cobra',boss:true,x:8,y:5,hp:20,max:20,dmg:2,sg484:0}; D.mon.push(cb); C.boss152(cb,{},.1); ok('Cobra-rainha começa a encarar',cb.s484&&cb.s484.k==='olhar'&&b0n===0);
C.dg152Tick({},1.5); ok('olhando para ela: paralisado',D.para484>C.__now&&hits.length===1&&fl.includes('Paralisado!'));
ok('paralisado não ataca',C.dgAction({})===undefined); C.__now=5000; C.dg152Tick({},.1); ok('paralisia passa',!D.para484&&C.dgAction({})==='bateu');
cb.sg484=0; C.boss152(cb,{},.1); D.face=[-1,0]; C.dg152Tick({},1.5); ok('de costas escapa',fl.includes('Escapou do olhar!')&&hits.length===1);
D.mon=[]; D.tel152=[];
// onça some e ataca pelas costas
const on={id:2,kind:'onca',boss:true,x:9,y:5,hp:20,max:20,dmg:2,sg484:0}; D.mon.push(on); D.face=[1,0]; C.boss152(on,{},.1); ok('Onça some: não pode ser alvo',on.hid484&&C.dgMonAt(9,5)===undefined);
C.dg152Tick({},1.3); ok('olhos atrás e alvo em você',on.s484.ph===1&&on.s484.tx===4&&D.tel152.some(q=>q.x===5&&q.y===5));
C.dg152Tick({},.8); ok('aparece atrás e fica exposta',on.x===4&&on.y===5&&!on.hid484&&on.wkFrom455===C.__now&&on.st273>C.__now);
D.mon=[]; D.tel152=[];
// aranha casulos
const ar={id:3,kind:'aranha',boss:true,x:10,y:10,hp:20,max:20,dmg:2,sg484:0}; D.px=8; D.py=8; D.mon.push(ar); C.boss152(ar,{},.1); const eggs=D.mon.filter(m=>m.egg484); ok('três casulos parados',eggs.length===3&&eggs.every(e=>e.st273>C.__now));
C.dgKill(eggs[0],{}); ok('quebrar casulo não dá saque',!killed.length&&fl.includes('Casulo quebrado!')&&D.mon.filter(m=>m.egg484).length===2);
C.__now=12000; C.dg152Tick({},.1); ok('casulo não quebrado choca',D.mon.filter(m=>m.kind==='aranha'&&!m.boss&&!m.egg484).length===2&&fl.includes('Chocou!'));
D.mon=[]; D.tel152=[];
// golem pilares e cruz
const gl={id:4,kind:'golem',boss:true,x:5,y:9,hp:30,max:30,dmg:2,sg484:0}; D.mon.push(gl); D.px=5; D.py=5; C.boss152(gl,{},.1); ok('Golem ergue pilares',D.mon.filter(m=>m.pil484).length===3);
const pl=D.mon.find(m=>m.pil484); C.dg152Tick({},1.1); ok('o chão treme em cruz e o pilar protege o que está atrás',D.tel152.length>0&&!D.tel152.some(q=>q.x===pl.x&&q.y===pl.y));
D.mon=[]; D.tel152=[];
// colosso cristais desarmam
const co={id:5,kind:'colosso',boss:true,x:12,y:12,hp:30,max:30,dmg:2,sg484:0}; D.px=10; D.py=10; D.mon.push(co); C.boss152(co,{},.1); const cr=D.mon.filter(m=>m.cr484); const n0=D.tel152.length; ok('cristais com cruz avisada',cr.length===4&&n0>8);
C.dgKill(cr[0],{}); ok('quebrar cristal tira a cruz dele',D.tel152.length<n0&&!D.tel152.some(q=>q.cr484===cr[0].id));
D.mon=[]; D.tel152=[];
// vampiro névoa suga
const vp={id:6,kind:'vampiro',boss:true,x:6,y:5,hp:10,max:30,dmg:2,sg484:0}; D.mon.push(vp); D.px=5; D.py=5; C.boss152(vp,{},.1); C.dg152Tick({},.6); ok('névoa suga vida de quem está perto',hits.length===2&&vp.hp>10);
C.dg152Tick({},2); ok('volta e fica exposto',!vp.hid484&&!vp.s484);
D.mon=[]; D.tel152=[];
// slime divide
const sl={id:7,kind:'slime',boss:true,x:10,y:10,hp:6,max:10,dmg:2,sg484:5}; D.px=8; D.py=8; D.mon.push(sl); C.boss152(sl,{},.1); ok('Slime-rei se divide ao perder vida',D.mon.filter(m=>m.sum152&&m.kind==='slime').length===2&&sl.dv484===1);
ok('chefe fora da lista usa o de antes',(()=>{ const n=b0n; C.boss152({kind:'troll',boss:true,x:1,y:1},{},.1); return b0n===n+1; })());
ok('versão',C.VER214==='484');
report('chefes caverna 484');
