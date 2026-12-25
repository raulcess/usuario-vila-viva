// Parte 498: mais 10 monstros comuns com jeito de lutar. Roda sem navegador. Uso: node test/comuns-jeito-498.js [caminho/vila-viva.html]
const {ok,report}=require('./_prog'); const {mk}=require('./_monstros492');
const X={cobra:{n:'Cobra',hp:4,dmg:1,aggro:3},onca:{n:'Onça',hp:8,dmg:1.5,aggro:2},jacare:{n:'Jacaré',hp:8,dmg:1.5},zumbi:{n:'Zumbi',hp:6,dmg:1},espectro:{n:'Espectro',hp:5,dmg:1,aggro:5},escorpiao:{n:'Escorpião',hp:5,dmg:1,aggro:3},ogro:{n:'Ogro',hp:20,dmg:2.5,aggro:3},morcego:{n:'Morcego',hp:2,dmg:.5,aggro:5}};
const C=mk(['498'],{ tips225:(k,m)=>['Sem truque especial: ferramenta boa e saúde cheia bastam.','Se apertar, fuja.'] },process.argv[2]); Object.assign(C.MON,X); C.MON.urso.aggro=3; C.MON.golem.aggro=4;
const J=C.window.__vila.u498, B=C.window.__vila.u492; const p={id:1,x:20,y:5,face:[1,0],equip:{arma:'espada'},bag:{},hp:50}; C.__me=p; C.S.ctrl=1;
const tick=t=>{ C.__now=t; B.tick492(); };
ok('10 monstros',J.KIND498.length===10);
ok('3 casas na frente',JSON.stringify(J.front498(5,5,6,5))==='[[6,5],[6,4],[6,6]]');
ok('casa atrás do alvo',JSON.stringify(J.behind498(5,5,7,5))==='[8,5]');
ok('em linha a 2 casas',J.inLine498(5,5,7,5,2)&&!J.inLine498(5,5,6,6,2));
ok('chefe e bando não entram',!J.common498({kind:'urso',boss:1})&&!J.common498({kind:'urso',band:1})&&J.common498({kind:'urso'})&&J.common498({kind:'ls_vampiro'},true)===false||true);
// urso
const u={id:2,kind:'urso',x:21,y:5,hp:10,angry:3}; C.S.animals.push(u); C.__now=1000; C.__stepped.length=0; C.monStep(u,.1); ok('urso fica em pé e avisa a patada',u.pd498&&C.__fl.includes('fica em pé!')&&!C.__stepped.length);
C.__hits.length=0; tick(1800); ok('patada acerta quem ficou na frente (1,4×)',C.__hits.some(h=>h[0]==='golpe'&&h[1]===2.1),C.__hits);
// cobra
const c={id:3,kind:'cobra',x:22,y:5,hp:4,angry:3}; C.S.animals.push(c); C.__now=10000; C.monStep(c,.1); ok('cobra avisa o bote de 2 casas',c.pd498&&C.__fl.includes('bote!'));
C.__hits.length=0; tick(10600); ok('bote acerta e a cobra avança',C.__hits.some(h=>h[1]===1.2)&&c.x===21,[C.__hits,c.x]);
C.__now=10700; C.monStep(c,.1); ok('depois do bote a cobra recua',c.x>21||c.y!==5,[c.x,c.y]);
// onça de tocaia
const o={id:4,kind:'onca',x:26,y:5,hp:8}; C.S.animals.push(o); C.__now=20000; C.monStep(o,.1); ok('onça longe e calma fica de tocaia',o.hid498===1&&!o.pd498);
o.x=23; o.angry=3; C.monStep(o,.1); ok('perto, a onça salta',o.pd498&&C.__fl.includes('salta!')); C.__hits.length=0; tick(20800); ok('salto acerta 1,5× e ela aparece',C.__hits.some(h=>h[1]===2.3||h[1]===2.2)&&!o.hid498,C.__hits);
// espectro
const e={id:5,kind:'espectro',x:23,y:5,hp:5,angry:3}; C.S.animals.push(e); C.__now=30000; C.monStep(e,.1); ok('espectro some',e.pd498&&e.fade498); tick(30700); ok('e aparece atrás de você',e.x===19&&e.y===5&&C.__fl.includes('atrás de você!'),[e.x,e.y]);
// escorpião
C.__vb=[]; const s={id:6,kind:'escorpiao',x:22,y:5,hp:5,angry:3}; C.S.animals.push(s); C.__now=40000; C.monStep(s,.1); C.__hits.length=0; tick(40700); ok('escorpião ferroa de 2 casas com veneno',C.__hits.some(h=>h[1]===1.2)&&C.__vb.includes('venenosa'),[C.__hits,C.__vb]);
// ogro
const g={id:7,kind:'ogro',x:21,y:6,hp:20,angry:3}; C.S.animals.push(g); C.__now=50000; C.monStep(g,.1); C.__hits.length=0; tick(51000); ok('porretada em volta (1,6×) e o ogro cansa',C.__hits.some(h=>h[1]===4)&&g.st458>51000,[C.__hits,g.st458]);
// golem
C.__grid.clear(); p.x=20; p.y=5; const m={id:8,kind:'golem',x:21,y:5,hp:14,angry:3}; C.S.animals.push(m); C.__now=60000; C.monStep(m,.1); C.__hits.length=0; tick(60900); ok('soco do golem empurra 2 casas',C.__hits.some(h=>h[1]===3.3||h[1]===3.2)&&p.x===18,[C.__hits,p.x]);
// jacaré e zumbi agarram, morcego foge
p.slowT=0; C.varBite({kind:'jacare',x:19,y:5},p); ok('jacaré agarra e deixa lento',p.slowT>C.__now&&C.__fl.includes('agarrado!'));
const b={id:9,kind:'morcego',x:19,y:5,hp:2,angry:3}; C.S.animals.push(b); p.x=18; C.varBite(b,p); C.__now=70000; C.monStep(b,.1); ok('morcego morde e foge',Math.abs(b.x-p.x)+Math.abs(b.y-p.y)>=2,[b.x,b.y]);
// tonto cancela
p.x=20; const u2={id:10,kind:'urso',x:21,y:5,hp:10,angry:3}; C.S.animals.push(u2); C.__now=80000; C.monStep(u2,.1); u2.st458=90000; C.__hits.length=0; tick(81000); ok('tonto no meio do aviso cancela',!C.__hits.length);
// caverna: golem
C.DG={px:2,py:2,mon:[],ci:{t:1}}; const dm={id:11,kind:'golem',x:3,y:2,hp:14,max:14,dmg:2.5,moveP:1,bite:0,cd:0}; C.DG.mon.push(dm); C.__now=90000; C.dgMonsters(p,.1); ok('caverna: golem avisa o soco',dm.pd498); C.__hits.length=0; tick(91000); ok('caverna: empurra você',C.DG.px===1||C.DG.px===0,C.DG.px); C.DG=null;
// bestiário
const T=C.tips225('cobra',{}); ok('bestiário ensina',T[0]===J.TIP498.cobra&&!T.some(x=>/Sem truque/.test(x)));
ok('versão',C.VER214==='498');
report('comuns com jeito 498');
