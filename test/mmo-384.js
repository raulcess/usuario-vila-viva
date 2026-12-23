// Parte 384: ações do convidado chegam ao anfitrião; caixa do posto. Roda sem navegador. Uso: node test/mmo-384.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const GOF170={flores:[3,5]}, GBL170={chuva:{lv:1,n:'Chuva'}};
const g={of:{},xp:0,bd:null};
const C=load(['384'],{ sheetBld:null, reqQ:[], toastsOff:0, sfx(){}, GOF170, GBL170, FARM_B:{apiario:{bee:1}},
  gdS170:()=>g, gdCmd170(p,c){ const [a,k]=c.split(':'); if(a==='of'){ if(g.of[p.id]===C.S.day||(p.bag[k]|0)<GOF170[k][0]) return; p.bag[k]-=GOF170[k][0]; g.xp+=GOF170[k][1]; g.of[p.id]=C.S.day; p.fame=(p.fame||0)+2; C.toast('aceitou'); } else if(a==='bl'){ g.bd=C.S.day; } },
  ist173Cmd(p,c){ const b=C.sheetBld; if(!b||b.own!==p.id) return; b.ist173={f:+c.split(':')[1]}; },
  lk173Cmd(p){ const b=C.sheetBld; b.lk173=b.lk173||{}; if(b.lk173[p.id]===C.S.day) return; b.lk173[p.id]=C.S.day; p.fame=(p.fame||0)+1; },
  bauCmd158(p,c){ const b=C.sheetBld; if(b.own!==p.id) return; if(c==='clear') delete b.bpw; else b.bpw='habc12'; },
  penCmd(p,b,cmd){ if(cmd==='geleia350'&&b.own===p.id&&p.bag.geleia_real>0){ p.bag.geleia_real--; b.gr350=C.S.day+2; } },
  reqApply(){ C.__orig=(C.__orig||0)+1; }, entOf:id=>C.__ents[id], opRate89:()=>true, permOf89:()=>1,
  arqDay176(){ C.__A.po[1].cx=2000; }, arq176:()=>C.__A },process.argv[2]);
const U=C.window.__vila.u384;
C.__A={po:{1:{cx:0}}};
const guest={id:7,bag:{flores:3,geleia_real:1},fame:0};
C.role='guest';
const G={id:3,type:'mon_guardiao'}, H={id:4,type:'casa',own:7}, B={id:5,type:'bau',own:7}, A={id:6,type:'apiario',own:7};
C.sheetBld=G; C.gdCmd170(guest,'of:flores'); ok('convidado: oferenda vai para o anfitrião',C.reqQ.length===1&&C.reqQ[0][0]==='gd384'&&C.reqQ[0][1]===3);
C.gdCmd170(guest,'of:flores'); ok('segunda oferenda no mesmo dia não manda nada',C.reqQ.length===1);
C.sheetBld=H; C.ist173Cmd(guest,'f:2'); ok('piso da casa vai',C.reqQ[1][0]==='ist384');
C.lk173Cmd(guest); ok('elogio vai',C.reqQ[2][0]==='lk384'); C.lk173Cmd(guest); ok('elogio repetido não',C.reqQ.length===3);
C.sheetBld=B; C.bauCmd158(guest,'set'); ok('senha vai só como código',C.reqQ[3][0]==='bau384'&&C.reqQ[3][3]==='habc12');
C.penCmd(guest,A,'geleia350'); ok('geleia real vai',C.reqQ[4][0]==='gr384');
// anfitrião aplica
C.role='host'; C.sheetBld=null; g.of={}; g.xp=0; const hp={id:7,bag:{flores:0},fame:10}; C.__ents={7:hp}; C.S.blds={3:G,4:{id:4,type:'casa',own:7},5:{id:5,own:7},6:{id:6,type:'apiario',own:7}};
const nT=C.__toasts.length;
C.reqApply(['gd384',3,'of:flores'],7); ok('anfitrião: Guardião ganha força mesmo com a mochila já sincronizada',g.xp===5&&g.of[7]===C.S.day,g);
ok('anfitrião não vê aviso nem mexe na mochila e fama do convidado',C.__toasts.length===nT&&hp.bag.flores===0&&hp.fame===10);
ok('volta o painel aberto do anfitrião',C.sheetBld===null);
C.reqApply(['ist384',4,'f:2'],7); ok('anfitrião: piso aplicado',C.S.blds[4].ist173.f===2);
C.reqApply(['lk384',4],7); ok('anfitrião: elogio aplicado',C.S.blds[4].lk173[7]===C.S.day&&hp.fame===10);
C.reqApply(['bau384',5,'set','habc12'],7); ok('anfitrião: senha aplicada',C.S.blds[5].bpw==='habc12');
C.reqApply(['bau384',5,'set','<script>'],7); ok('senha estranha recusada',C.S.blds[5].bpw==='habc12');
C.reqApply(['bau384',5,'clear'],7); ok('tirar senha',C.S.blds[5].bpw===undefined);
C.reqApply(['gr384',6],7); ok('anfitrião: geleia real ativa',C.S.blds[6].gr350===C.S.day+2);
C.__ents[8]={id:8,bag:{}}; C.reqApply(['gr384',4],8); C.reqApply(['bau384',5,'set','hzz'],8); ok('outra pessoa não mexe no baú',C.S.blds[5].bpw===undefined);
C.reqApply(['x',1],7); ok('outros pedidos seguem',C.__orig===1);
C.arqDay176(); ok('caixa do posto para em 400',C.__A.po[1].cx===400);
ok('caixa: uma vez por dia por jogador',/P\.cb&&P\.cb\[p2\.id\]===S\.day/.test(C.html)&&/P\.cb\[op\[3\]\|0\]=S\.day/.test(C.html));
report('mmo 384');
