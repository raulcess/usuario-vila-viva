// Parte 485: três fases nos chefes das expedições e regiões. Roda sem navegador. Uso: node test/chefes-fases-485.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], hits=[], tt=[]; let b0n=0;
const C=load(['485'],{ window:{__vila:{u480:{addTip480(){}}}}, MON:{golem:{run:.6,dmg:2,hp:8},d_mumia:{run:.5,dmg:1.6,hp:9}}, BOSS:{x_guardiao:{n:'Guardião de Pedra'}},
  boss152:()=>{ b0n++; }, dg152Tick(){}, dgRender(){}, dgWalk:(x,y)=>x>=0&&y>=0&&x<20&&y<20, applyHit:d=>hits.push(d), floatText:t=>fl.push(t), burst63(){}, shake63(){}, sfx(){}, setInterval:()=>0, toast:m=>tt.push(m), VER214:'484' },process.argv[2]);
const U=C.window.__vila.u485; const D={mon:[],px:5,py:5,face:[1,0],tel152:[]}; C.DG=D; C.__now=1000;
ok('6 chefes com fases',Object.keys(U.PH485).length===6);
ok('fase pela vida',U.phase485(30,30)===1&&U.phase485(20,30)===2&&U.phase485(10,30)===3);
ok('golpe da fase',U.move485('r_tita',1,0)===null&&U.move485('r_tita',2,0)==='lava'&&U.move485('r_tita',3,0)==='erupcao'&&U.move485('r_tita',3,1)==='lava');
ok('três faixas',U.tri485(5,5,9,5,3,()=>true).length===9);
ok('cruz pelo alvo',U.plus485(5,5,2,()=>true).length===9);
const g={id:1,kind:'x_guardiao',boss:true,x:7,y:5,hp:19,max:30,dmg:2}; D.mon.push(g); C.boss152(g,{},.1); ok('muda de fase: ruge e para',g.ph485===2&&g.st273>C.__now&&tt.some(t=>/fase 2/.test(t))&&b0n===0);
g.pk485=0; C.boss152(g,{},.1); ok('fase 2: sentinelas',D.mon.filter(m=>m.sum152&&m.kind==='golem').length===2);
D.mon=[g]; g.hp=9; C.boss152(g,{},.1); ok('fase 3',g.ph485===3); g.pk485=0; g.n485=0; C.boss152(g,{},.1); ok('fase 3: avalanche avisada',D.tel152.length>=5);
D.tel152=[];
const t={id:2,kind:'r_tita',boss:true,x:8,y:5,hp:19,max:30,dmg:2}; D.mon=[t]; C.boss152(t,{},.1); t.pk485=0; C.boss152(t,{},.1); ok('Titã: lava avisada',t.pend485&&t.pend485.k==='lava');
C.dg152Tick({},1.2); ok('lava fica no chão',D.hz485&&D.hz485.length>0&&D.hz485.every(h=>h.k==='lava'));
D.hz485.push({x:5,y:5,k:'lava',e:C.__now+5000,dmg:.7}); D.hzT485=0; C.dg152Tick({},.1); ok('pisar na lava queima',hits.includes(.7)&&fl.includes('Queimou na lava!'));
const h={id:3,kind:'r_hidra',boss:true,x:6,y:5,hp:19,max:30,dmg:2}; D.mon=[h]; D.hz485=[]; hits.length=0; C.boss152(h,{},.1); ok('Hidra: segunda cabeça',h.hd485===1); h.st273=0; h.bt485=0; C.dg152Tick({},.1); ok('segunda cabeça morde junto',hits.length===1&&fl.includes('segunda cabeça!'));
const f={id:4,kind:'r_farao',boss:true,x:9,y:5,hp:9,max:30,dmg:2,ph485:2}; D.mon=[f]; C.boss152(f,{},.1); f.pk485=0; f.n485=1; C.boss152(f,{},.1); f.pk485=0; f.n485=1;
ok('Rei de Areia chama múmias',D.mon.filter(m=>m.kind==='d_mumia').length===2); f.n485=0; f.pk485=0; C.boss152(f,{},.1); ok('tempestade de areia',D.sand485>C.__now);
ok('chefe sem fases usa o de antes',(()=>{ const n=b0n; C.boss152({kind:'golem',boss:true,hp:1,max:9},{},.1); return b0n===n+1; })());
ok('versão',C.VER214==='485');
report('chefes fases 485');
