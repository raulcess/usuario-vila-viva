// Parte 660: dinheiro dos moradores. Uso: node test/dinheiro-660.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u660';
  ok('parte carregada', E(`!!${U}`));
  ok('salário cresce com o nível e a era', E(`${U}.wage660(1,0,0)===2&&${U}.wage660(25,0,0)===4&&${U}.wage660(1,4,0)===4`));
  ok('salário tem teto', E(`${U}.wage660(50,7,2)<=14`));
  ok('refeição não passa do que tem', E(`${U}.meal660(0,0)===0&&${U}.meal660(5,0)===1&&${U}.meal660(5,2)===3`));
  ok('barraca cara demais não vale', E(`${U}.fair660('mel',VALUE.mel)&&!${U}.fair660('mel',999)`));
  // um morador de IA
  E(`window.__m=S.ents.find(e=>e.id!==S.ctrl&&!PROF[e.prof].child&&(e.age|0)>=16); __m.bag.moedas=0; S.stock.moedas=0;`);
  ok('há morador de IA', E(`!!__m&&${U}.ai660(__m)`));
  ok('quem você vive não é de IA', E(`!${U}.ai660(me())`));
  E(`${U}.day660();`);
  ok('ganhou salário e pagou refeição ao cofre', E(`(__m.bag.moedas|0)>=1&&(S.stock.moedas|0)>=1`), E(`[__m.bag.moedas,S.stock.moedas]`));
  ok('você não recebe salário automático', E(`(me().bag.moedas|0)===(me().bag.moedas|0)&&!(me().mo660&&me().mo660.w)`));
  // compra no armazém
  E(`__m.bag.moedas=30; S.stock.mel=20; window.__c0=S.stock.moedas|0; ${U}.wants660=e=>['mel'];`);
  ok('compra no armazém e paga o cofre', E(`(()=>{ const r=${U}.buy660(__m); return r&&r.k==='mel'&&r.from==='vila'&&S.stock.mel===19&&(S.stock.moedas|0)===__c0+r.pr&&__m.bag.moedas===30-r.pr; })()`), E(`[S.stock.mel,S.stock.moedas,__m.bag.moedas]`));
  // barraca de jogador tem prioridade e o dono recebe
  E(`S.bar330=clean330({l:[{id:'abc',o:me().id,on:'Eu',k:'mel',q:2,pr:3,d:1}],g:{},r:[]});`);
  ok('compra na barraca do jogador e o dono recebe', E(`(()=>{ const r=${U}.buy660(__m); return r&&r.from==='bar'&&S.bar330.g[me().id]===3&&S.bar330.l[0].q===1; })()`), E(`S.bar330`));
  E(`S.bar330.l[0].pr=999;`);
  ok('barraca cara é trocada pelo armazém', E(`(()=>{ const r=${U}.buy660(__m); return r&&r.from==='vila'; })()`));
  E(`S.stock.mel=3; S.bar330.l=[];`);
  ok('armazém guarda reserva', E(`${U}.buy660(__m)===null`));
  E(`__m.bag.moedas=0; S.stock.mel=50;`);
  ok('sem moedas não compra', E(`${U}.buy660(__m)===null`));
  ok('ficha mostra as moedas', E(`/Moedas: /.test(famHTML(__m))`));
  ok('governo mostra o dinheiro', E(`/Dinheiro dos moradores/.test(governoHTML(me(),true))`));
  // passeio de compras de verdade
  E(`${U}.wants660=e=>${U}.WANT660; S.stock.mel=50; S.stock.queijo=50; S.ents.forEach(e=>{ if(${U}.ai660(e)){ e.bag.moedas=40; e.sh660=-1; } }); S.t=Math.floor(S.t)+(15-6)/24;`);
  ok('é de tarde', E(`hour()>=14&&hour()<=18.5`), E(`hour()`));
  E(`if(!blds().some(b=>b.done&&b.type==='armazem')) { /* sem loja: compra na hora */ }`);
  E(`for(let i=0;i<8;i++) ${U}.tick660();`);
  ok('alguém saiu para as compras', E(`S.ents.some(e=>e.sh660===(S.day|0))`));
  step(40);
  ok('salvar guarda a compra', E(`(()=>{ const d=snapshot(); return d.ents.some(o=>o.mo660&&o.mo660.b); })()`));
  ok('cofre do dia registra', E(`(()=>{ const L=${U}.led660(); return (L.cmp|0)>0||(L.ref|0)>0; })()`), E(`S.mo660`));
});
