// Parte 495: golpe avisado de elite. Roda sem navegador. Uso: node test/golpe-elite-495.js [caminho/vila-viva.html]
const {ok,report}=require('./_prog'); const {mk}=require('./_monstros492');
const C=mk(['495'],{},process.argv[2]); const G=C.window.__vila.u495, B=C.window.__vila.u492; const p={id:1,x:20,y:5,face:[1,0],equip:{arma:'espada'},bag:{},hp:10}; C.__me=p; C.S.ctrl=1; C.S.center={x:100,y:100};
const free=()=>true;
ok('urso: patada em volta',G.sig495('urso')[0]==='area'&&G.plan495('area',5,5,6,6,free).tiles.length===8&&!G.plan495('area',5,5,7,5,free));
ok('cobra: bote em linha de 2 a 4 casas',G.sig495('cobra')[0]==='bote'&&G.plan495('bote',5,5,8,5,free).tiles.length===4&&!G.plan495('bote',5,5,6,6,free)&&!G.plan495('bote',5,5,6,5,free));
ok('bote não atravessa parede',!G.plan495('bote',5,5,8,5,(x,y)=>x!==6));
ok('golem: pedra em cruz onde você está',G.sig495('golem')[0]==='pedra'&&JSON.stringify(G.plan495('pedra',5,5,8,5,free).ring)==='[8,5]'&&G.plan495('pedra',5,5,8,5,free).tiles.length===5);
ok('onça: salto até 5 casas',G.sig495('onca')[0]==='salto'&&G.plan495('salto',5,5,9,5,free)&&!G.plan495('salto',5,5,12,5,free));
ok('slime: poça de veneno 3×3',G.sig495('slime')[0]==='poca'&&G.plan495('poca',5,5,8,5,free).tiles.length===9);
ok('bicho fora da lista: grande bate em volta, pequeno dá bote',G.sig495('golem')&&C.MON.javali&&(()=>{ C.MON.x1={hp:20,sc:1.2}; C.MON.x2={hp:3,sc:.7}; return G.sig495('x1')[0]==='area'&&G.sig495('x2')[0]==='bote'; })());
// no mundo: urso elite ao lado avisa e bate
const u={id:5,kind:'urso',x:21,y:5,hp:30,elite:1,angry:5,face:1,bite:0}; C.S.animals.push(u); C.__now=1000; C.__stepped.length=0; C.monStep(u,.1); ok('elite avisa o golpe e para',u.pd495&&B.TEL492.length===1&&C.__fl.includes('Patada!')&&!C.__stepped.length);
C.__now=1500; C.monStep(u,.1); ok('durante o aviso não anda',!C.__stepped.length);
C.__hits.length=0; C.__now=1900; B.tick492(); ok('na hora: quem ficou perto leva 1,5×',C.__hits.some(h=>h[0]==='golpe'&&h[1]===2.3)||C.__hits.some(h=>h[0]==='golpe'&&h[1]===2.2),C.__hits);
ok('depois do golpe espera a recarga',!u.pd495&&u.cd495>C.__now+6000);
// sair da marca escapa
u.cd495=0; C.__now=20000; C.monStep(u,.1); p.x=25; C.__hits.length=0; C.__now=21000; B.tick492(); ok('quem sai da marca escapa',!C.__hits.length); p.x=20;
// tonto no meio cancela
u.cd495=0; C.__now=30000; C.monStep(u,.1); u.st458=C.__now+2000; C.__hits.length=0; C.__now=31000; B.tick492(); ok('tonto no meio do aviso cancela o golpe',!C.__hits.length&&C.__fl.includes('golpe cancelado!'));
// bicho comum não tem
const j={id:6,kind:'urso',x:19,y:5,hp:10,angry:5}; C.__stepped.length=0; C.monStep(j,.1); ok('bicho comum segue normal',C.__stepped.length===1&&!j.pd495);
// perto da praça não
const n={id:7,kind:'urso',x:101,y:100,hp:30,elite:1,angry:5}; p.x=100; p.y=100; C.monStep(n,.1); ok('perto da praça o elite não usa o golpe',!n.pd495); p.x=20; p.y=5;
// caverna: bote do jacaré
C.MON.jacare={n:'Jacaré',hp:8,dmg:1.5}; C.DG={px:2,py:2,mon:[],ci:{t:1}}; const m={id:1,kind:'jacare',x:5,y:2,hp:20,max:20,dmg:2,elite:1,moveP:1,bite:0,cd:0}; C.DG.mon.push(m); C.__now=40000; C.dgMonsters(p,.1); ok('caverna: elite dá bote em linha',m.pd495&&m.pd495.k==='bote');
C.__hits.length=0; C.__now=41000; B.tick492(); ok('caverna: bote acerta 1,6× e avança',C.__hits.some(h=>h[0]==='golpe'&&h[1]===3.2)&&m.x===3,[C.__hits,m.x]);
ok('versão',C.VER214==='495');
report('golpe avisado de elite 495');
