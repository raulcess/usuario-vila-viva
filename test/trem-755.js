// Parte 755: pedidos do trem e máquinas novas da Fábrica. Uso: node test/trem-755.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u755', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.day=60; for(const k in LABEL) S.stock[k]=100; S.stock.moedas=500; S.pd755=null; 0`);
  ok('máquinas novas transformam o que prometem',J(`[batch739('leite',['prensa']),batch739('couro',['curtume']),batch739('peixe',['salga']),batch739('carne',['salga'])].map(q=>q&&q.out).join()`)==='queijo,couro_curtido,peixe_salgado,carne_defumada');
  ok('a linha aceita os materiais novos',J(`(()=>{ const v=cleanV739({f:{L:[{b:'leite',m:['prensa']},{b:'couro',m:['curtume']},{b:'peixe',m:['salga','embalar']}]}}); return v.f.L.map(l=>l.b+':'+l.m.join('+')).join(); })()`)==='leite:prensa,couro:curtume,peixe:salga+embalar');
  ok('os pedidos usam coisas que existem',J(`Object.values(${V}.WANT755).every(L=>L.every(([k,n])=>LABEL[k]&&n>0))`));
  // trem andando
  E(`{ const c=S.center, s=nearestWalk(c.x,c.y+3), r=bfs(s.x,s.y,(x,y)=>Math.abs(x-s.x)+Math.abs(y-s.y)>=12?{x,y}:null,9000), I=[idx(s.x,s.y)].concat(r.path.map(q=>idx(q[0],q[1]))); S.tr739={L:[{k:'mina',n:'Mina',to:[1,1],i:I,d:I.length},{k:'aldeia',n:'Aldeia',to:[2,2],i:I.slice(),d:I.length}]}; S.vp739=cleanV739({on:1}); addBld('vp_estacao',2,2,true,'vila',true); 0 }`);
  ok('com o trem andando, cada lugar faz um pedido',J(`(()=>{ ${V}.new755(); return S.pd755.L.length===2&&S.pd755.L.every(x=>x.p>=price755(x.it,x.n,1.5)); })()`.replace('price755',`${V}.price755`)),J('S.pd755'));
  ok('o painel da Estação mostra os pedidos',J(`(()=>{ const b=blds().find(b=>b.type==='vp_estacao'); return /Pedidos de hoje/.test(panel739(b,me())); })()`));
  const b=J(`(()=>{ const p=me(), x=S.pd755.L[0]; p.bag[x.it]=x.n+1; const m=p.bag.moedas|0; const e=${V}.bag755(p,0); return {e,m:(p.bag.moedas|0)-m,left:p.bag[x.it],ok:x.ok}; })()`);
  ok('levar da mochila paga ao jogador',b.e===null&&b.m>0&&b.left===1&&b.ok===1,b);
  ok('não paga duas vezes',J(`typeof ${V}.bag755(me(),0)==='string'`));
  const a=J(`(()=>{ const x=S.pd755.L[1]; S.stock[x.it]=x.n+25; const m=S.stock.moedas; const n=${V}.auto755(); return {n,d:S.stock.moedas-m,left:S.stock[x.it],ok:x.ok}; })()`);
  ok('o que ninguém levou a vila manda do armazém',a.n>0&&a.d===a.n&&a.left===25&&a.ok===1,a);
  ok('sem sobra no armazém não manda',J(`(()=>{ ${V}.new755(); const x=S.pd755.L[0]; S.stock[x.it]=x.n+5; ${V}.auto755(); return !x.ok; })()`));
  ok('sem vapor não há pedido',J(`(()=>{ S.vp739.on=0; ${V}.new755(); return S.pd755.L.length===0; })()`));
  ok('salva e carrega',J(`(()=>{ S.vp739.on=1; ${V}.new755(); const d=JSON.parse(JSON.stringify(snapshot())); return ${V}.clean755(d.pd755).L.length===2; })()`));
});
