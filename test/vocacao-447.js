// Parte 447: vocação da vila. Roda sem navegador. Uso: node test/vocacao-447.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const draws=[];
const C=load(['447'],{ CROP_NEW:['tomate'], VALUE:{madeira:.5,peixe:2,pedra:.5,tabuas:1.2}, W:10,H:10,T:16, R:(c,x,y,w,h,col)=>draws.push(col), redrawArea(){}, stockCap62:()=>100,
  day442(){}, after442(){}, note385:()=>{ C.__n=1; }, trade126:m=>m.cost.moedas?{cost:{moedas:10},give:m.give}:{cost:m.cost,give:{moedas:20}}, html442:()=>'<p>balanço</p>', bldOverlay(){},
  META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r), VER214:'446' },process.argv[2]);
const U=C.window.__vila.u447; C.S.name='Vale Verde'; C.S.day=10; C.S.stock={peixe:10,madeira:50,tomate:0};
ok('ganchos do balanço ligados',C.day442===U.close447&&C.after442===U.bonus447);
const d=U.day447({i:{peixe:30,madeira:20,tomate:4}},5); ok('valor do dia por tipo',d.pesca===60&&d.madeira===10&&d.lavoura===4&&d.comercio===5,d);
ok('peso maior para dias recentes',U.roll447({pesca:100},{pesca:10}).pesca===90);
ok('antes do dia 8 não decide',U.pick447({pesca:100},null,0,5)===null);
ok('pouco movimento não decide',U.pick447({pesca:30},null,0,10)===null);
ok('líder com mais de 28% vira vocação',U.pick447({pesca:60,mina:30,madeira:20},null,0,10)==='pesca');
ok('sem líder claro, nada',U.pick447({pesca:25,mina:25,madeira:25,lavoura:25},null,0,10)===null);
ok('troca só se passar 15% e depois de 4 dias',U.pick447({pesca:60,mina:66},'pesca',8,10)==='pesca'&&U.pick447({pesca:60,mina:70},'pesca',8,10)==='pesca'&&U.pick447({pesca:60,mina:70},'pesca',5,10)==='mina');
for(let k=0;k<3;k++) U.close447({i:{peixe:40,madeira:10}});
ok('fecha o dia e ganha vocação',C.S.voc447.k==='pesca'&&C.S.voc447.d===10,C.S.voc447);
ok('diário e aviso',C.__logs.some(m=>/ganhou uma vocação: agora é vila pesqueira/.test(m))&&C.__toasts.some(m=>/Vila pesqueira/.test(m)));
const now={peixe:10,madeira:50}; U.bonus447(now); now.peixe=30; now.madeira=60; C.S.stock.peixe=30; C.S.stock.madeira=60; const add=U.bonus447(now);
ok('bônus de 15% no que entra da vocação',add===3&&C.S.stock.peixe===33&&now.peixe===33,[add,C.S.stock]);
ok('outros recursos sem bônus',C.S.stock.madeira===60);
now.peixe=34; C.S.stock.peixe=34; U.bonus447(now); now.peixe=40; C.S.stock.peixe=40; U.bonus447(now); ok('frações acumulam',C.S.stock.peixe===41,C.S.stock.peixe);
C.S.stock.peixe=99; now.peixe=99; U.bonus447(now); C.S.stock.peixe=100; now.peixe=120; U.bonus447(now); ok('não passa do limite do armazém',C.S.stock.peixe<=100);
C.note385('peixe',-4); ok('venda conta para comércio',U.VOC447.trade===8&&C.__n===1);
C.S.voc447.k='comercio'; ok('comércio: vender paga 10% a mais',C.trade126({cost:{peixe:5},give:{moedas:20}}).give.moedas===22&&C.trade126({cost:{moedas:10},give:{peixe:1}}).cost.moedas===10);
C.S.voc447.k='pesca'; ok('outra vocação: venda normal',C.trade126({cost:{peixe:5},give:{moedas:20}}).give.moedas===20);
const H=C.html442(); ok('aparece no armazém antes do balanço',/Vocação da vila/.test(H)&&/Vila pesqueira/.test(H)&&H.indexOf('Vocação')<H.indexOf('balanço')&&/Pesca \d+%/.test(H),H);
C.S.voc447=null; ok('sem vocação explica quando aparece',/ainda não tem vocação/.test(U.html447())); C.S.voc447={k:'pesca',d:10,sc:{pesca:50}};
draws.length=0; C.bldOverlay({},{type:'armazem',x:1,y:1}); ok('bandeira da vocação no armazém',draws.includes('#2a6a8a'));
ok('limpeza',U.clean447({k:'x',d:'3',sc:{pesca:'5',lixo:9,mina:-1}}).k===null&&U.clean447({sc:{pesca:'5'}}).sc.pesca===5&&U.clean447({sc:{mina:-1}}).sc.mina===0);
ok('sincroniza e salva',C.META.includes('voc447')&&C.snapshot().voc447.k==='pesca');
C.loadFrom(JSON.stringify({voc447:{k:'mina',d:4,sc:{mina:20}}})); ok('save volta',C.S.voc447.k==='mina'&&C.S.voc447.sc.mina===20);
C.role='guest'; const v0=JSON.stringify(C.S.voc447); U.close447({i:{peixe:500}}); ok('convidado não decide',JSON.stringify(C.S.voc447)===v0); C.role='host';
ok('versão',C.VER214==='447');
report('vocação 447');
