// Parte 489: chefes novos nas cavernas. Roda sem navegador. Uso: node test/chefes-cavernas-novos-489.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], hits=[], CH={}, reg={}, MON={esqueleto:{run:.5,dmg:1.5,hp:6},cogumelo_and:{run:.5,dmg:.9,hp:4}}, BOSS={}, MONX={}, PAT152={}, P2={}, POOL={1:['slime'],2:['aranha'],3:['onca'],4:['golem']}; let b0n=0;
const C=load(['489'],{ window:{__vila:{u480:{CH480:CH,addTip480(){}},u454:{TT454:{}},u455:{PAT2_455:P2}}}, ITEMS:{}, BOSS, MON, MONX, PAT152, DGB_POOL:POOL, DIRS:[[0,-1],[1,0],[0,1],[-1,0]],
  mat346:(k,n)=>{ reg[k]=n; }, new346:(k,o)=>{ MON[k]=o.m; BOSS[k]=Object.assign({},o.boss); MONX[k]=o.draw; }, dgBossK:()=>'golem', far61:()=>0, hash2:()=>.3,
  boss152:()=>{ b0n++; }, dg152Tick(){}, drawMon(){}, dgWalk:(x,y)=>x>=0&&y>=0&&x<20&&y<20, applyHit:d=>hits.push(d), floatText:t=>fl.push(t), burst63(){}, shake63(){}, VER214:'488' },process.argv[2]);
const U=C.window.__vila.u489; const D={mon:[],px:5,py:5,face:[1,0],tel152:[]}; C.DG=D; C.__now=1000;
ok('cinco chefes novos de caverna',Object.keys(U.DEF489).length===5&&Object.keys(reg).length===5&&Object.keys(CH).length===5);
ok('cada nível ganha o seu',POOL[1].includes('verme')&&POOL[2].includes('fungo_rainha')&&POOL[3].includes('rei_catacumba')&&POOL[4].includes('basilisco')&&!POOL[4].includes('devorador'));
ok('golpes de antes também',PAT152.verme==='salto'&&P2.basilisco==='cone');
ok('Devorador só nas ★★★★ bem longe',U.deep489(4,1.3,.2)&&!U.deep489(4,.8,.2)&&!U.deep489(3,2,.2)); C.far61=()=>2; C.hash2=()=>.1; ok('fundo bem longe escolhe o Devorador',C.dgBossK({x:1,y:1},4)==='devorador'); C.far61=()=>0; ok('perto escolhe os outros',C.dgBossK({x:1,y:1},4)==='golem');
// verme cava
const v={id:1,kind:'verme',boss:true,x:9,y:5,hp:26,max:26,dmg:2,sg489:0}; D.mon.push(v); C.boss152(v,{},.1); ok('Verme se enterra',v.hid484===1&&v.s489&&b0n===0);
C.dg152Tick({},.4); ok('anda debaixo da terra até você',v.x<9); C.dg152Tick({},1.1); ok('marca onde vai sair',v.s489.ph===1&&D.tel152.some(q=>q.x===5&&q.y===5)); C.dg152Tick({},.8); ok('sai e fica exposto',!v.hid484&&v.wkFrom455===C.__now&&fl.includes('Exposto!'));
D.mon=[]; D.tel152=[];
// basilisco petrifica
const b={id:2,kind:'basilisco',boss:true,x:8,y:5,hp:66,max:66,dmg:3,sg489:0}; D.mon.push(b); C.boss152(b,{},.1); C.dg152Tick({},1.5); ok('olhando de frente: petrificado',D.para484>C.__now&&fl.includes('Petrificado!'));
D.mon=[]; D.tel152=[];
// rainha dos fungos
const f={id:3,kind:'fungo_rainha',boss:true,x:8,y:5,hp:38,max:38,dmg:2,sg489:0}; D.mon.push(f); C.boss152(f,{},.1); C.dg152Tick({},1.1); ok('esporos envenenam o chão e chamam cogumelos',D.hz485.some(h=>h.k==='veneno')&&D.mon.some(m=>m.kind==='cogumelo_and'));
D.mon=[]; D.tel152=[];
// rei das catacumbas alterna raio e erguer
const r={id:4,kind:'rei_catacumba',boss:true,x:9,y:5,hp:50,max:50,dmg:3,sg489:0}; D.mon.push(r); C.boss152(r,{},.1); ok('raio em linha',D.tel152.some(q=>q.k==='investida')); C.dg152Tick({},1.1); D.tel152=[]; r.sg489=0; C.boss152(r,{},.1); ok('ergue esqueletos',D.mon.filter(m=>m.kind==='esqueleto').length===2);
D.mon=[]; D.tel152=[];
const dv={id:5,kind:'devorador',boss:true,x:7,y:5,hp:120,max:120,dmg:4,sg489:0}; D.mon.push(dv); C.boss152(dv,{},.1); ok('Devorador abre a boca',fl.includes('Ele abre a boca!')&&D.tel152.length>=8);
ok('versão',C.VER214==='489');
report('chefes cavernas novos 489');
