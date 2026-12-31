// Parte 900: abrir um save que a primeira leitura consegue ler não perde o que as partes posteriores guardam (obras de luxo e outras). Uso: node test/leitura-900.js public/vila-viva.html
process.env.VV_SAVE=require('path').join(__dirname,'save-900.json');
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('abriu a vila do save',J(`S.name==='Vila do Teste 900'`),J(`S.name`));
  ok('as obras de luxo guardadas no save voltam ao abrir',J(`!!S.lx868&&S.lx868.d===5&&S.lx868.b===3&&Object.values(S.lx868.L||{})[0]===2`),J(`S.lx868`));
  ok('e continuam no próximo save',J(`(()=>{ save(); const d=JSON.parse(localStorage.getItem(KEY)); return !!d.lx868&&d.lx868.d===5; })()`));
  ok('a leitura do fim já foi feita',J(`boot284===null`));
});
