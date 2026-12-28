// Parte 760: pedidos dos Luminos. Uso: node test/luminos-760.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u760', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.day=40; S.lm760=null; S.mb743=null; S.cm740=null; me().bag={}; for(const k in LABEL) me().bag[k]=30; 0`);
  ok('pedidos e prêmios usam coisas que existem',J(`${V}.LM760.length===5&&${V}.LM760.every(L=>L.length===3&&L.every(P=>Object.keys(P[1]).concat(Object.keys(P[2])).every(k=>LABEL[k]||k==='moedas')))`));
  ok('a conversa mostra o pedido',J(`(()=>{ talk743(0); const o=document.getElementById('mb743'); return !!o&&/Pedido 1 de 3/.test(o.innerHTML)&&/tábuas/i.test(o.innerHTML); })()`));
  const g=J(`(()=>{ const p=me(), a=p.bag.tabuas, m=p.bag.moedas; const e=${V}.give760(p,0); return {e,t:a-p.bag.tabuas,m:p.bag.moedas-m,s:S.lm760.s[0],am:S.mb743.am}; })()`);
  ok('entregar paga com a mochila e dá prêmio e amizade',g.e===null&&g.t===6&&g.m===20&&g.s===1&&g.am>=6,g);
  ok('um pedido por dia para cada Lumino',J(`typeof ${V}.give760(me(),0)==='string'&&S.lm760.s[0]===1`));
  ok('Seu Breu no fim acende um lampião',J(`(()=>{ for(let i=0;i<3;i++){ S.day++; ${V}.give760(me(),4); } return S.lm760.s[4]===3&&S.mb743.l.length===1; })()`),J('S.lm760'));
  ok('amigo sobe até o Elevador para trocar',J(`(()=>{ const h=${V}.up760(me()); return /Seu Breu/.test(h)&&/Trocar/.test(h)&&${V}.friends760().join()==='4'; })()`));
  ok('trocar no Elevador funciona uma vez por dia',J(`(()=>{ const a=${V}.trade760(me(),4), b=${V}.trade760(me(),4); return a===null&&typeof b==='string'; })()`));
  ok('quem não é amigo não troca lá em cima',J(`typeof ${V}.trade760(me(),1)==='string'`));
  ok('convidado manda o pedido e quem hospeda avança',J(`(()=>{ S.day++; const g=S.ents.find(e=>e.id!==S.ctrl&&!PROF[e.prof].child); reqApply(['lm760',2],g.id); return S.lm760.s[2]===1; })()`));
  ok('salva e carrega',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); const c=${V}.clean760(d.lm760); return c.s[4]===3&&c.s[0]===1; })()`));
});
