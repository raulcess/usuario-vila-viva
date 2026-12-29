// Parte 836: o Caderno guardado no aparelho volta inteiro ao abrir. Uso: node test/caderno-836.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`CAD.pd783={n:3,l:[1,2,3]}; CAD.ab778={a:[1,2]}; CAD.pf780={best:9}; CAD.w770={w:5,won:1}; CAD.lu785={d:3}; CAD.title='Herói'; cadSave(); 0`);
  ok('tudo o que estava no Caderno volta ao abrir',J(`(()=>{ const C=cadRead836(localStorage.getItem(CAD_KEY)); return C.pd783.n===3&&C.ab778.a.length===2&&C.pf780.best===9&&C.w770.won===1&&C.lu785.d===3&&C.title==='Herói'; })()`));
  ok('as chaves de base continuam com o formato certo',J(`(()=>{ const C=cadRead836('{"c":5,"title":7,"cav":null}'); return typeof C.c==='object'&&C.title===''&&typeof C.cav==='object'&&typeof C.a==='object'; })()`));
  ok('Caderno estragado vira Caderno vazio',J(`(()=>{ const C=cadRead836('{nao é json'); return typeof C.c==='object'&&!C.pd783; })()`));
  ok('Caderno vazio ou lista vira Caderno vazio',J(`(()=>{ const a=cadRead836(null), b=cadRead836('[1,2]'); return typeof a.c==='object'&&typeof b.cav==='object'&&!Array.isArray(b); })()`));
});
