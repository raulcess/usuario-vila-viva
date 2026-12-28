// Parte 759: viagens de navio com objetivo. Uso: node test/viagem-759.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u759', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.t=10.3; S.day=30; window.__I=isles176()[0]; __I.d=1; me().bag={moedas:100}; 0`);
  const go=k=>J(`(()=>{ DG=null; ${V}.NV.pick='${k}'; begin742(me(),__I,null); return (DG&&DG.nv&&DG.nv.ms759)||null; })()`);
  // mercadoria
  let m=go('carga'); ok('mercadoria paga na saída',!!m&&m.k==='carga'&&J('me().bag.moedas')===60);
  ok('chegar vende a mercadoria',J(`(()=>{ end742('c'); return me().bag.moedas>=160&&!DG; })()`),J('me().bag.moedas'));
  go('carga'); ok('afundar perde a mercadoria',J(`(()=>{ const a=me().bag.moedas; end742('s'); return me().bag.moedas===a; })()`));
  E(`me().bag.moedas=10; 0`); m=go('carga'); ok('sem moedas não leva mercadoria',!m&&J('me().bag.moedas')===10); E(`DG=null; me().bag.moedas=100; 0`);
  // náufrago
  m=go('naufrago'); ok('a jangada aparece no caminho',!!m&&J(`DG.nv.o.some(o=>o.id===900&&o.k==='naufrago')`));
  ok('passando rápido não resgata',J(`(()=>{ const N=DG.nv, o=N.o.find(o=>o.id===900); N.x=o.x; N.y=o.y; N.v=3; ${V}.step759(1); ${V}.step759(1); return !N.ms759.ok&&N.ms759.w===1; })()`));
  ok('devagar perto da jangada resgata',J(`(()=>{ const N=DG.nv; N.v=.5; for(let i=0;i<5;i++) ${V}.step759(1); return N.ms759.ok===1&&!!N.gone[900]; })()`));
  ok('na ilha o náufrago vem morar na vila',J(`(()=>{ const n=pop(), a=me().bag.moedas; end742('c'); return pop()===n+1&&me().bag.moedas>a; })()`));
  // serpente
  m=go('serpente'); ok('a serpente vem logo no começo',!!m&&J(`DG.nv.o.some(o=>o.id===901&&o.k==='sp'&&o.x<50)`));
  ok('afundar a serpente conta e paga com título',J(`(()=>{ loot742('sp'); const k=DG.nv.ms759.kill; const a=me().bag.escama|0; end742('c'); return k===1&&(me().bag.escama|0)>=a+2&&(me().tt||[]).some(t=>t.k==='sp759'); })()`));
  // sem objetivo nada muda
  m=go(''); ok('sem objetivo é a viagem de sempre',!m&&J('!!DG&&!DG.nv.o.some(o=>o.id>=900)')); E('DG=null');
  step(1);
});
