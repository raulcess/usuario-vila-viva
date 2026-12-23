// Parte 379: consertos das Partes 345 a 376. Roda sem navegador. Uso: node test/consertos-379.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
let ticks=[]; const p={id:1,bag:{},cestos:0,carrP:0,bolsa:0,fem:false};
const C=load(['379'],{
  RES:['madeira','gema','remedio','barras','mapa_tesouro','ervas','pergaminho','tabuas','fibra','flor_silvestre','perola','dente_serpente'], VALUE:{madeira:1,gema:20,barras:8},
  MON:{lhama:{rar:1},slime:{}}, CAP206:40, CAD:{a:{}},
  tick346(n){ ticks.push(n); },
  achCheck(k){ C.CAD.a[k]=(C.CAD.a[k]|0)+1; }, gift375:k=>k==='ferr'?['ferramentas',2]:['gema',2],
  can376:()=>'' , buy376:()=>true, META:['day'], PFIELDS:[], OWN:[], snapshot:()=>({ents:[{id:1}]}),
  KIT372:{lenhador:{tabuas:8}}, prizeTxt372:(s,L)=>L===35?'título “Veterano de x”':'kit', ITEMS:{}, me:()=>p
},process.argv[2]);
C.window.__vila.u369={room369:(cap,n)=>Math.max(0,Math.floor(cap*.4)-n)};
C.S.animals=[]; C.S.stock={ferramentas:0,madeira:0,gema:0};
const U=C.window.__vila.u379;
C.tick346(false); C.tick346(false); ok('criaturas: um sorteio por manhã',ticks.length===1,ticks);
C.tick346(true); C.tick346(true); ok('e um por noite',ticks.length===2);
C.S.day=6; C.S.animals=Array.from({length:16},()=>({kind:'lhama'})); C.tick346(false); ok('sem vaga no teto de 40%: não sorteia',ticks.length===2);
C.S.day=7; C.S.animals=[]; C.tick346(false); ok('dia seguinte com vaga sorteia',ticks.length===3);
C.achCheck('ferr'); C.achCheck('ferr'); ok('conquista: ferramentas chegam ao armazém',C.S.stock.ferramentas===2&&C.__toasts.some(t=>/2 ferramentas/.test(t)),C.S.stock);
C.role='guest'; C.achCheck('ferr2x'); ok('outro prêmio não passa pela regra nova',C.S.stock.ferramentas===2);
ok('destino do prêmio',U.giftDest379('ferramentas')==='stock'&&U.giftDest379('gema')==='bag'&&U.giftDest379('nada')===null);
C.role='solo';
p.cestos=3; ok('cesto: 3 na cintura bloqueia na loja',C.can376({id:'cesto'})==='Você já tem 3 cestos na cintura.'&&C.buy376(p,'cesto')===false);
p.cestos=1; p.carrP=4; ok('cesto: carga extra no teto bloqueia',/teto de \+24/.test(C.can376({id:'cesto'})));
p.carrP=0; ok('cesto livre passa',C.can376({id:'cesto'})===''&&C.buy376(p,'cesto')===true);
ok('outros itens da loja não mudam',C.can376({id:'gemas'})==='');
ok('convidados veem o esforço',C.META.includes('esf374'));
ok('valor de doação de convidado',U.gstVal379({madeira:10,gema:1,barras:-3},C.S.stock)===30);
ok('retirada não conta',U.gstVal379({madeira:-10},C.S.stock)===0);
const e=C.S.ents[0]||{id:1}; C.S.ents=[Object.assign(e,{id:1,g346:{d:4},boto365:9,pombo367:4})];
const sn=C.snapshot().ents[0]; ok('presentes diários vão para o save',sn.g346.d===4&&sn.boto365===9&&sn.pombo367===4);
ok('e para a sincronia',['g346','boto365','pombo367'].every(k=>C.PFIELDS.includes(k)&&C.OWN.includes(k)));
ok('kit novo para curandeiro, guarda, professor e bardo',['curandeiro','guarda','professor','bardo'].every(s=>Object.keys(C.KIT372[s]).length>0&&Object.keys(C.KIT372[s]).every(k=>C.RES.includes(k))));
ok('kit antigo não muda',C.KIT372.lenhador.tabuas===8);
ok('nível 35 cita as moedas',/30 moedas/.test(C.prizeTxt372('lenhador',35))&&C.prizeTxt372('lenhador',5)==='kit');
ok('colar de dentes de serpente',C.ITEMS.colar_serpente&&C.ITEMS.colar_serpente.cost.dente_serpente===3&&C.ITEMS.colar_serpente.at==='ferraria');
ok('doação de convidado chega ao esforço no anfitrião',/gstVal379\(d\.s,S\.stock\)/.test(C.html));
report('consertos 379');
