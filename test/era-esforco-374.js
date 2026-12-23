// Parte 374: era também pelo esforço. Roda sem navegador. Uso: node test/era-esforco-374.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const ERAS=[{n:'Acampamento'},{n:'Pequena vila',pop:8},{n:'Vila',pop:14,day:8},{n:'Vilarejo',pop:20,day:14,req:()=>C.__pref,rt:'ter prefeitura'}];
let popN=20;
const C=load(['374'],{ERAS,pop:()=>popN,__pref:true,RES:['madeira','pedra'],VALUE:{madeira:1,pedra:2},
  eraOk:k=>false, eraMissing:k=>{ const E=ERAS[k],m=[]; if(popN<(E.pop||0)) m.push(`${E.pop} moradores (tem ${popN})`); if(C.S.day<(E.day||0)) m.push(`chegar ao dia ${E.day}`); if(E.req&&!E.req()) m.push(E.rt); return m; },
  reqFinish:(id)=>{ C.S.reqs=C.S.reqs.filter(r=>r.id!==id); }, metasDaily49:()=>{ C.S.metasK.a=1; C.S.metasK.b=1; }, completeBld:b=>{ b.done=true; }, completeUpg(){}, give:()=>{ C.S.stock.madeira+=40; C.S.stock.pedra+=10; },
  metasHTML:()=>'<metas>', checkSave:raw=>JSON.parse(raw), loadFrom:()=>true},process.argv[2]);
const U=C.window.__vila.u374;
ok('30 pontos = 1 dia',U.cut374(29,56)===0&&U.cut374(30,56)===1&&U.cut374(300,56)===10);
ok('no máximo metade do dia',U.cut374(9999,56)===28&&U.cut374(9999,8)===4);
C.S.esf374=0; C.S.day=10; ok('sem esforço: dia 14 continua pedido',!C.eraOk(3)&&C.eraMissing(3).includes('chegar ao dia 14'));
C.S.esf374=120; ok('120 pontos: dia 10 já basta para o Vilarejo',U.eraDay374(3)===10&&C.eraOk(3));
ok('texto some quando o dia já chegou',!C.eraMissing(3).some(x=>/dia/.test(x)));
C.S.day=8; ok('texto mostra o dia novo e quanto o esforço tirou',C.eraMissing(3).includes('chegar ao dia 10 (o esforço já tirou 4)'),C.eraMissing(3));
C.S.day=20; popN=10; ok('moradores continuam pedidos',!C.eraOk(3)); popN=20; C.__pref=false; ok('prefeitura continua pedida',!C.eraOk(3)); C.__pref=true;
ok('era sem dia usa a regra antiga',C.eraOk(1)===false);
C.S.esf374=0; C.S.reqs=[{id:1},{id:2}]; C.reqFinish(1); ok('pedido atendido: +3',C.S.esf374===3);
C.reqFinish(9); ok('pedido que não existe: nada',C.S.esf374===3);
C.S.metasK={_era:2}; C.metasDaily49(); ok('duas metas: +10',C.S.esf374===13);
C.S.day=5; C.completeBld({done:false}); ok('obra terminada: +2',C.S.esf374===15);
C.S.day=1; C.completeBld({done:false}); ok('obras do dia 1 (início do mundo) não contam',C.S.esf374===15); C.S.day=5;
C.completeUpg({}); ok('reforma: +2',C.S.esf374===17);
C.S.stock={madeira:0,pedra:0}; C.give(); ok('doação de valor 60: +3',C.S.esf374===20,C.S.esf374);
C.role='guest'; C.give(); ok('convidado não soma (o anfitrião conta)',C.S.esf374===20); C.role='solo';
ok('aparece em Metas',/Esforço da vila: 20 pontos/.test(C.metasHTML({})));
ok('vai para o save',C.snapshot().esf374===20);
C.S.esf374=0; C.loadFrom(JSON.stringify({esf374:77})); ok('volta do save',C.S.esf374===77);
C.loadFrom(JSON.stringify({esf374:'x'})); ok('save estranho vira 0',C.S.esf374===0);
report('era 374');
