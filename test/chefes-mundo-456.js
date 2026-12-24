// Parte 456: golpes avisados nos chefes do mundo. Roda sem navegador. Uso: node test/chefes-mundo-456.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
let iv=null, bites=[], hits=[], base=[];
const C=load(['456'],{ Date:{now:()=>C.__t}, __t:100000, META:['day'], setInterval:f=>{ iv=f; }, DIRS:[[1,0],[-1,0],[0,1],[0,-1]], inb:(x,y)=>x>=0&&y>=0&&x<30&&y<30, walk:(x,y)=>x>=0&&y>=0&&x<30&&y<30, bldAt:()=>null,
  monStep:a=>base.push(a.kind), nearFoe:(a,r)=>C.__foe, biteEnt:(a,e)=>bites.push(e.id), applyHit:d=>hits.push(d), remoteCtrl:new Map(), hitQ:[], floatText(){}, burst63(){}, shakeNear63(){}, drawParts63(){}, drawMon(){}, lsKick196(){}, VER214:'455' },process.argv[2]);
const U=C.window.__vila.u456;
ok('faixa reta',U.lane456(5,5,[1,0],5,()=>true).length===5&&U.lane456(5,5,[1,0],5,(x)=>x<8).length===2); ok('mergulho cobre 3x3',U.area456(4,4).length===9); ok('acha casa',U.inCells456([[1,2],[3,4]],3,4)&&!U.inCells456([[1,2]],2,1));
ok('limpa vencidos',U.prune456([{e:50},{e:200000}],100000).length===1&&U.prune456(null,1).length===0);
ok('sincroniza com a sala',C.META.includes('wb456')&&C.META.includes('fg456'));
C.S.animals=[]; C.S.ents=[{id:1,x:2,y:5},{id:2,x:9,y:9}]; C.S.ctrl=1; C.__me=C.S.ents[0]; C.role='host';
// serpente
const s={id:5,kind:'serpente',x:6,y:5,sk456:.1,path:[]}; C.S.animals.push(s); C.__foe=C.S.ents[0];
C.monStep(s,.2); ok('serpente prepara a onda e para',!!s.pend456&&s.pend456.k==='onda'&&base.length===0&&C.S.wb456.length===1,s.pend456);
ok('onda vai na direção do jogador',s.pend456.c.every(q=>q[1]===5&&q[0]<6));
C.monStep(s,.2); ok('durante o aviso fica parada',base.length===0&&bites.length===0);
C.__t+=1400; C.monStep(s,.2); ok('onda acerta quem ficou na faixa',bites.includes(1)&&!s.pend456,bites);
C.monStep(s,.2); ok('depois volta a andar normal',base.length===1);
// grifo
bites=[]; const g={id:6,kind:'grifo',x:10,y:5,sk456:.1,path:[]}; C.S.animals.push(g); C.S.ents[0].x=4; C.S.ents[0].y=4;
C.monStep(g,.2); ok('grifo marca a sombra onde o jogador está',g.pend456&&g.pend456.k==='mergulho'&&g.pend456.tx===4&&g.pend456.ty===4);
C.S.ents[0].x=8; C.S.ents[0].y=8; C.__t+=1500; C.monStep(g,.2); ok('quem saiu da sombra escapa',bites.length===0); ok('grifo pousa perto da sombra',Math.abs(g.x-4)+Math.abs(g.y-4)<=1,g);
// mula
bites=[]; const m={id:7,kind:'mula_sc',x:10,y:10,sk456:.1,path:[]}; C.S.animals.push(m); C.S.ents[0].x=4; C.S.ents[0].y=10;
C.monStep(m,.2); ok('mula marca a carga em linha',m.pend456&&m.pend456.k==='carga'&&m.pend456.c.length===6);
C.__t+=1100; C.monStep(m,.2); ok('mula corre e acerta quem estava no caminho',bites.includes(1)&&m.x===4,m); ok('deixa fogo no caminho',C.S.fg456.length===6);
hits=[]; C.S.ents[0].x=5; C.S.ents[0].y=10; C.lobby=false; C.DG=null; C.S.inside=false; iv(); ok('fogo queima quem pisa',hits.length===1&&hits[0]===.5);
C.remoteCtrl.set(2,'x'); C.S.ents[1].x=6; C.S.ents[1].y=10; iv(); ok('fogo queima jogador da sala também',C.hitQ.some(q=>q[0]===2));
C.__t+=4000; hits=[]; iv(); ok('fogo apaga sozinho',hits.length===0&&C.S.fg456.length===0);
// convidado não decide golpes
C.role='guest'; base=[]; const s2={id:9,kind:'serpente',x:6,y:5,sk456:-1,path:[]}; C.monStep(s2,.2); ok('convidado não decide golpes',!s2.pend456&&base.length===1);
C.role='host'; base=[]; C.monStep({id:10,kind:'lobo',x:1,y:1},.2); ok('outros bichos não mudam',base.length===1);
ok('versão',C.VER214==='456');
report('chefes do mundo 456');
