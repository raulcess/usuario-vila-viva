// Parte 832: Conhecer a vila modelo na entrada. Uso: node test/entrada-832.js public/vila-viva.html
require('./_ia586')(process.argv[2],(E,ok,step,w)=>{
  const U=E('window.__vila.u832'); ok('endereço da sala',U.url832('praca','?sala=a')==='?sala=praca'); ok('guarda o modo visitante',U.url832('a b','?sala=x&visitante=1')==='?sala=a%20b&visitante=1'); ok('não confunde outro parâmetro',U.url832('a','?visitante=12')==='?sala=a');
  ok('fora do servidor o botão não aparece',U.html832()==='');
  ok('na tela de entrada não quebra',E(`(()=>{ lobby=true; $('entry').hidden=false; renderEntry(); return $('ecard').innerHTML.length>200&&!$('ecard').querySelector('[data-v832]'); })()`));
});
