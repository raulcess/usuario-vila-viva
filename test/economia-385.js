// Parte 385: economia viva. Roda sem navegador. Uso: node test/economia-385.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const has=(bag,c)=>Object.entries(c).every(([k,n])=>(bag[k]||0)>=n), pay=(bag,c)=>{ for(const k in c) bag[k]-=c[k]; };
const MARKET=[{id:'m1',give:{madeira:10},cost:{moedas:6}},{id:'s1',give:{moedas:3},cost:{madeira:10}}];
const C=load(['385'],{ MARKET, has, pay, CROPS:{tomate:{v:4}}, PROD:{}, reqQ:[], META:['day'], QCOIN:[5,12,25,50,100], VER214:'382',
  trade126:m=>m.cost.moedas?{cost:{moedas:m.cost.moedas},give:m.give}:{cost:m.cost,give:{moedas:m.give.moedas}},
  price126:(p,k)=>4, why126:()=>'', stockCap62:()=>100, stockDaily62(){}, snapshot:()=>({}), loadFrom:()=>true, checkSave:raw=>JSON.parse(raw), entOf:id=>({id}), opRate89:()=>true,
  reqApply(){ C.__orig=1; },
  sell126(p,k,max){ p.sold=p.sold||{d:C.S.day,u:{}}; const q=Math.min(max,p.bag[k]||0); p.bag[k]-=q; p.sold.u[k]=(p.sold.u[k]||0)+q; p.bag.moedas=(p.bag.moedas||0)+q*4; },
  bldAction(a,p){ const [cmd,arg]=a.split(':'); if(cmd==='trade'){ const m=MARKET.find(x=>x.id===arg), t=C.trade126(m); if(has(p.bag,t.cost)){ pay(p.bag,t.cost); for(const k in t.give) p.bag[k]=(p.bag[k]||0)+t.give[k]; } } } },process.argv[2]);
const U=C.window.__vila.u385; C.S.stock={madeira:20,tomate:0};
ok('preço normal sem procura',U.mul385(0)===1); ok('procura sobe',U.mul385(10)===1.2); ok('limites',U.mul385(999)===1.8&&U.mul385(-999)===.6);
ok('saldo tem teto',U.addPr385(55,20)===60&&U.addPr385(-55,-20)===-60);
ok('volta ao normal',U.decay385(10)===7&&U.decay385(.6)===0);
const p={id:1,bag:{moedas:100}};
C.bldAction('trade:m1',p); ok('comprar registra procura',C.S.mk385.madeira===10&&p.bag.madeira===10);
ok('comprar de novo custa mais',C.trade126(MARKET[0]).cost.moedas===7);
C.bldAction('trade:s1',p); ok('vender madeira baixa a procura e vai para o armazém',!C.S.mk385.madeira&&C.S.stock.madeira===30,[C.S.mk385,C.S.stock]);
p.bag.moedas=0; C.bldAction('trade:m1',{id:1,bag:{moedas:0}}); ok('compra que não aconteceu não conta',!C.S.mk385.madeira);
p.bag.tomate=8; C.sell126(p,'tomate',8); ok('vender colheita: preço cai e tomate vai ao armazém',C.S.mk385.tomate===-8&&C.S.stock.tomate===8);
ok('preço da colheita cai',C.price126(p,'tomate')<4); ok('aviso no mercado',/vendendo aqui/.test(C.why126(p,'tomate')));
C.S.stock.madeira=95; C.bldAction('trade:s1',{id:2,bag:{madeira:10}}); ok('armazém não passa do limite',C.S.stock.madeira===100);
C.stockDaily62(); ok('um dia depois a procura diminui',C.S.mk385.tomate===-5.6,C.S.mk385);
C.role='guest'; C.sell126({id:3,bag:{tomate:2}},'tomate',2); ok('convidado manda para o anfitrião',C.reqQ.length===1&&C.reqQ[0][0]==='mk385'&&C.reqQ[0][2]===-2);
C.role='host'; C.reqApply(['mk385','tomate',-2],3); ok('anfitrião aplica',C.S.mk385.tomate===-7.6&&C.S.stock.tomate===10);
C.reqApply(['mk385','nada',5],3); ok('recurso estranho recusado',!C.S.mk385.nada);
C.reqApply(['x'],3); ok('outros pedidos seguem',C.__orig===1);
ok('sincronia e save',C.META.includes('mk385')&&C.snapshot().mk385.tomate===-7.6);
C.loadFrom(JSON.stringify({mk385:{madeira:12,x:'a',y:999}})); ok('save volta só valores válidos',C.S.mk385.madeira===12&&!('x' in C.S.mk385)&&!('y' in C.S.mk385));
ok('missões pagam 50% mais',C.QCOIN.join()==='8,18,38,75,150');
ok('versão',C.VER214==='385');
report('economia 385');
