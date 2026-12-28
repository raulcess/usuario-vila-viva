// Parte 754: a Era do Vapor começa na Grande cidade. Uso: node test/vapor-754.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`while(pop()<46) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.day=50; for(const k in LABEL) S.stock[k]=600; S.stock.moedas=3000; S.vp739=null; S.tr739=null; 0`);
  ok('começa na Grande cidade com 46 moradores',J(`K739.era===6&&K739.pop===46&&ERAS[6].n==='Grande cidade'`));
  ok('na Cidade ainda não',J(`(()=>{ S.era=5; day739(); return !blds().some(b=>b.type==='vp_caldeira'); })()`));
  ok('o Governo avisa antes',J(`/Era do Vapor/.test(governoHTML(me(),true))`));
  ok('na Grande cidade a vila começa a Casa das Caldeiras',J(`(()=>{ S.era=6; day739(); return blds().some(b=>b.type==='vp_caldeira'); })()`));
  ok('a era a vapor continua pedindo as três construções',J(`(()=>{ const e=ERAS.find(e=>e.n==='Cidade a vapor'); return !!e&&!e.req(); })()`));
});
