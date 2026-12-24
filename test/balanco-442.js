// Parte 442: balanço da vila no armazém. Roda sem navegador. Uso: node test/balanco-442.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
let lt='principal';
const C=load(['442'],{ FOOD:['frutas','peixe'], LABEL:{madeira:'Madeira',pedra:'Pedra',tabuas:'Tábuas',frutas:'Frutas',peixe:'Peixe'}, META:['day'], VER214:'441', VERD214:'',
  STK282:new Set([7]), BD:{casa:{n:'Casa',cost:{madeira:10,tabuas:6}},fazenda:{n:'Fazenda',cost:{madeira:5}},serraria:{n:'Serraria',cost:{}}}, wants282:()=>['casa','fazenda'],
  blds:()=>[{id:7,type:'serraria',done:false}], lojaTabOf:()=>lt, bldPanel:()=>'<p>base</p>', setInterval(){}, checkSave:raw=>JSON.parse(raw), loadFrom:()=>true, snapshot:()=>({}) },process.argv[2]);
const U=C.window.__vila.u442;
const a=U.diff442({madeira:10,pedra:5},{madeira:14,pedra:2,tabuas:3},{i:{},o:{}});
ok('diferença vira entrada e saída',a.i.madeira===4&&a.o.pedra===3&&a.i.tabuas===3,a);
ok('média por dia',JSON.stringify(U.avg442([{i:{madeira:10},o:{madeira:4}},{i:{madeira:6},o:{}}],'madeira'))==='{"i":8,"o":2}');
ok('média de uma lista (comida)',U.avg442([{i:{frutas:3,peixe:2},o:{frutas:6}}],['frutas','peixe']).i===5);
ok('dura enquanto sai mais',U.last442(20,2,7)===4); ok('sobra quando entra mais',U.last442(20,7,2)===null); ok('zerado acaba hoje',U.last442(0,0,3)===0);
const cl=U.clean442([{i:{madeira:'5',x:'a','<b>':3},o:{pedra:-2}},{i:{},o:{}},{i:{},o:{}},{i:{pedra:1},o:{}}]);
ok('limpeza guarda só 3 dias e valores válidos',cl.length===3&&cl[0].i&&!cl[0].i.madeira&&cl[2].i.pedra===1,cl);
ok('limpeza tira lixo',U.clean442([{i:{madeira:'5',x:'a','<b>':3},o:{pedra:-2}}])[0].i.madeira===5&&!U.clean442([{i:{x:'a'}}])[0].i.x);
// medindo um dia inteiro
C.S={day:3,stock:{madeira:30,pedra:10,tabuas:0,frutas:20,peixe:5},ents:[]};
U.tick442(); C.S.stock.madeira=40; C.S.stock.frutas=12; U.tick442(); C.S.stock.madeira=35; U.tick442();
ok('mede durante o dia',U.BAL442.cur.i.madeira===10&&U.BAL442.cur.o.madeira===5&&U.BAL442.cur.o.frutas===8,U.BAL442.cur);
C.S.day=4; C.S.stock.frutas=4; U.tick442();
ok('dia fechado vai para o histórico',C.S.bal442.length===1&&C.S.bal442[0].i.madeira===10,C.S.bal442);
ok('consumo da virada conta no dia novo',U.BAL442.cur.o.frutas===8,U.BAL442.cur);
const R=U.rows442(); const com=R.find(r=>r.k==='comida'), md=R.find(r=>r.k==='madeira');
ok('linha de comida junta frutas e peixe',com&&com.o===8&&com.have===9&&com.dur===1,com);
ok('madeira sobra',md&&md.dur===null,md);
const B=U.block442(R); ok('comida que acaba aparece travando',B.some(t=>/Comida: acaba em 1 dia/.test(t)),B);
ok('obra parada aparece',B.some(t=>/Obra parada: serraria/.test(t)),B);
ok('próxima obra mostra o que falta',B.some(t=>/casa: faltam 6 tábuas/.test(t)),B);
const H=C.bldPanel({type:'armazem'},{}); ok('aparece no armazém',/Balanço da vila/.test(H)&&/Travando agora/.test(H)&&/base/.test(H));
ok('não aparece em outro prédio',!/Balanço/.test(C.bldPanel({type:'serraria'},{})));
lt='vender'; ok('não aparece na aba vender',!/Balanço/.test(C.bldPanel({type:'armazem'},{})));
C.S={day:1,stock:{madeira:1},ents:[]}; ok('vila nova: aviso de esperar um dia',/primeiro dia inteiro/.test(U.html442()));
C.role='guest'; C.S={day:9,stock:{madeira:5},bal442:[{i:{madeira:2},o:{madeira:4}}],ents:[]}; U.tick442();
ok('convidado não mede, só lê o que chegou',U.rows442().find(r=>r.k==='madeira').dur===2);
ok('sincroniza',C.META.includes('bal442')); C.role='host';
C.S={bal442:[{i:{madeira:2},o:{}}]}; ok('save leva o histórico',C.snapshot().bal442[0].i.madeira===2);
C.loadFrom(JSON.stringify({bal442:[{i:{madeira:'x',pedra:3}}]})); ok('save volta limpo',C.S.bal442[0].i.pedra===3&&!C.S.bal442[0].i.madeira);
ok('versão',C.VER214==='442');
report('balanço 442');
