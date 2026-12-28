// Parte 753: cada caminho mexe nas novidades. Uso: node test/caminhos-753.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`while(pop()<20) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.era=5; S.day=40; S.t=40.3; for(const k in LABEL) S.stock[k]=400; S.party=null; 0`);
  const set=k=>E(`S.cm740={k:'${k}',ph:'',v:{},u:0,d:S.day,l:{},f:S.day+99,nv:0}; 0`);
  // Reino
  const r=k=>J(`(()=>{ S.ga738=null; S.ga750=null; warn738('mare'); S.ga738.fr=fronts738(); S.ga738.ph='luta'; const a=S.stock.moedas; end738('venceu'); return S.stock.moedas-a; })()`);
  set('mata'); const base=r(); set('reino'); const rei=r(); ok('Reino paga mais ao vencer a ameaça',rei-base===40,[base,rei]);
  // República
  E(`S.lg741={k:'farol',ate:Date.now()+86400000*3,se:[],w:0}; 0`); set('mata'); const b0=J(`(()=>{ const a=S.stock.peixe; day741(); return S.stock.peixe-a; })()`); set('republica'); const b1=J(`(()=>{ const a=S.stock.peixe; day741(); return S.stock.peixe-a; })()`);
  ok('República faz a bênção render mais',b1===b0+4,[b0,b1]);
  // Porto Livre
  const nv=k=>J(`(()=>{ DG=null; window.__I=isles176()[0]; __I.d=1; begin742(me(),__I,null); const N=DG.nv; N.o=[]; N.L=900; N.wind=0; N.sail=3; N.holes=[1,2]; N.water=0; for(let i=0;i<40;i++) tick742(.1); const r={v:N.v,w:N.water,K:K742.v}; DG=null; return r; })()`);
  set('mata'); const n0=nv(); set('porto'); const n1=nv(); ok('Porto Livre: navio mais rápido e menos água',n1.v>n0.v*1.08&&n1.w<n0.w,[n0,n1]); ok('valores do navio voltam ao normal',n1.K===n0.K);
  // Povo da Mata
  const am=k=>J(`(()=>{ S.mb743=null; act743('am',3,me()); return S.mb743.am; })()`); set('reino'); const a0=am(); set('mata'); const a1=am(); ok('Povo da Mata: amizade dos Luminos mais depressa',a1===a0*2,[a0,a1]);
  ok('o Governo mostra o efeito do caminho',J(`/Com as novidades/.test(html740(me()))`));
});
