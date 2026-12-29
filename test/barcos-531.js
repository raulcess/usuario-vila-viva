// Parte 531: barcos de pesca. Roda sem navegador. Uso: node test/barcos-531.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=40,H=40, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, G={DEEP:0,WATER:1,SAND:2,GRASS:3};
const ground=new Array(W*H).fill(3); for(let y=12;y<H;y++) for(let x=0;x<W;x++) ground[idx(x,y)]=1; // mar ao sul
const cais={id:3,type:'cais',done:true,x:10,y:9,w:2,h:2}; let h=7, ints=0; const draws=[];
const C=load(['531'],{ W,H,idx,inb,G,T:16, isWater:(x,y)=>inb(x,y)&&C.S.ground[idx(x,y)]<=1, blds:()=>[cais], hour:()=>h, remoteCtrl:new Map(), lvlOf:(e)=>e.lv||1, LABEL:{peixe:'Peixe',peixe_grande:'Peixe grande',peixe_dourado:'Peixe dourado'},
  PROF:{pescador:{shirt:'#38a'}}, see805:()=>true, drawGraves(){}, boat132Draw:()=>draws.push('boat'), META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:raw=>JSON.parse(raw), setInterval:()=>ints++, lobby:false, VER214:'530' },process.argv[2]);
C.S.ground=ground; C.S.blds={3:cais}; C.S.day=3; C.S.stock={peixe:0}; C.S.ents=[{id:1,name:'Raul',prof:'pescador',lv:30},{id:5,name:'Júlia',prof:'pescador',lv:12},{id:6,name:'Rui',prof:'lenhador'}]; C.S.ctrl=1;
const U=C.window.__vila.u531;
ok('acha a água do lado do cais',JSON.stringify(U.dockWater531(cais))==='{"x":9,"y":12}'||U.dockWater531(cais).y===12);
const P=U.seaPath531(10,12,10); ok('caminho só por água até a distância pedida',P.length===10&&P.every(([x,y])=>C.isWater(x,y)));
ok('pega o melhor pescador da vila (não o jogador)',U.fisher531(new Set()).id===5);
ok('o que o barco traz cresce com o nível e a distância',U.catch531(1,7,.9).peixe===3&&!U.catch531(1,7,.9).peixe_grande&&U.catch531(25,24,.0).peixe_dourado===1&&U.catch531(25,10,.0).peixe_dourado===undefined);
h=3; U.tick531(); ok('cada cais ganha um barco atracado',C.S.boat531.length===1&&C.S.boat531[0].ph==='dock');
h=7; U.tick531(); ok('de manhã o pescador sai',C.S.boat531[0].ph==='out'&&C.S.boat531[0].e===5);
for(let k=0;k<30;k++) U.tick531(); ok('chega longe e fica pescando',C.S.boat531[0].ph==='fish'&&Math.abs(C.S.boat531[0].x-9)+Math.abs(C.S.boat531[0].y-12)>=8,C.S.boat531[0]);
draws.length=0; U.drawBoats531({set fillStyle(v){ draws.push(v); },fillRect(){}},1); ok('desenha barco, pescador e linha',draws.includes('boat')&&draws.length>=6);
h=15; for(let k=0;k<40;k++) U.tick531(); ok('à tarde volta e atraca',C.S.boat531[0].ph==='dock'&&C.S.boat531[0].y===12);
ok('peixe vai para o armazém e o diário conta',C.S.stock.peixe>=5&&C.__logs.some(t=>/barco de Júlia voltou/.test(t)));
h=7; U.tick531(); ok('não sai duas vezes no mesmo dia',C.S.boat531[0].ph==='dock');
ok('sincroniza com convidados; o save guarda o barco atracado',C.META.includes('boat531')&&(()=>{ C.S.boat531[0].ph='fish'; const d=C.snapshot(); C.loadFrom(JSON.stringify(d)); return d.boat531[0].ph==='dock'&&C.S.boat531[0].ph==='dock'; })());
ok('convidado não move barcos',(()=>{ C.role='guest'; const j=JSON.stringify(C.S.boat531); C.S.day=9; U.tick531(); C.role='solo'; return JSON.stringify(C.S.boat531)===j; })());
ok('versão',C.VER214==='531');
report('barcos 531');
