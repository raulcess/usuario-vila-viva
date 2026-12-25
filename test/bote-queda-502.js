// Parte 502: bote e queda. Roda sem navegador. Uso: node test/bote-queda-502.js [caminho/vila-viva.html]
const {ok,report}=require('./_prog'); const {mk}=require('./_monstros492');
const drawn=[]; const C=mk(['502'],{ monStep:(a,dt)=>{ a.bite=(a.bite||0)-dt; if(a.tgt!=null&&a.bite<=0) a.bite=1.3; }, drawMon:(c,a)=>drawn.push(a) },process.argv[2]); const Q=C.window.__vila.u502;
ok('preparo: mordida quase pronta e colado',Q.wind502(.2,true)&&!Q.wind502(.2,false)&&!Q.wind502(1,true)&&!Q.wind502(0,true));
const f0=Q.fall502(0), f1=Q.fall502(400), f2=Q.fall502(740); ok('queda: começa em pé e com clarão',f0.ang===0&&f0.flash&&f0.alpha===1); ok('no meio já tombou',Math.abs(f1.ang-Math.PI/2)<1e-9&&!f1.flash); ok('no fim quase sumiu',f2.alpha<.1);
const a={id:1,kind:'javali',x:5,y:5,tgt:1,path:[],bite:.4}; C.monStep(a,.1); ok('mundo: encolhe antes de morder',a.wu502===true);
a.bite=0; C.__now=1000; C.monStep(a,.1); ok('mundo: depois avança no bote',a.lg502===1000&&!a.wu502);
const ops=[]; const cv={save(){ops.push('save')},restore(){ops.push('restore')},translate(){ops.push('t')},scale(){ops.push('s')},rotate(){ops.push('r')},set filter(v){ops.push('f:'+v)},globalAlpha:1};
a.wu502=true; C.drawMon(cv,a,0,0,false,1); ok('desenho do preparo achatado',ops.includes('s')&&ops.filter(o=>o==='save').length===ops.filter(o=>o==='restore').length);
// queda
C.S.animals.push(a); C.monDie(a,{}); ok('ao morrer deixa o corpo tombando',Q.DEAD502.length===1&&Q.DEAD502[0].kind==='javali');
ops.length=0; drawn.length=0; C.__now=1050; C.drawParts63(cv,32,0,0); ok('desenha o corpo com clarão e giro',drawn.some(x=>x.dead502)&&ops.includes('r')&&ops.includes('f:brightness(3)'));
C.__now=1000+800; C.drawParts63(cv,32,0,0); ok('depois some',!Q.DEAD502.length);
C.monDie({id:2,kind:'javali',boss:1,x:1,y:1},{}); ok('chefe não usa esta queda',!Q.DEAD502.length);
C.DG={px:1,py:1,mon:[],loot:{}}; const m={id:3,kind:'slime',x:2,y:1,bite:.25}; C.DG.mon.push(m); C.dgMonsters({},.1); ok('caverna: encolhe antes de morder',m.wu502===true);
C.dgKill(m,{}); ok('caverna: corpo tombando',Q.DEAD502.length===1&&Q.DEAD502[0].dg===true);
ok('versão',C.VER214==='502');
report('bote e queda 502');
