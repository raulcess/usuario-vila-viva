// Parte 899: abrir a vila sem desenhar o mapa inteiro de uma vez. Uso: node test/abrir-899.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('o desenho da abertura ficou para o fim do arquivo e já foi feito',J(`soft899===0&&!!window.__vila.u899`));
  ok('na abertura suave, a área da câmera é desenhada e o resto entra na fila',J(`(()=>{ let n=0; const r0=redrawArea; redrawArea=function(){ n++; return r0.apply(this,arguments); }; try{ window.__vila.u899.soft899now(); } finally{ redrawArea=r0; } return n===1&&rdQ91.length>10; })()`));
  ok('a fila termina de desenhar o mapa em poucos quadros',J(`(()=>{ for(let i=0;i<400&&rdQ91.length;i++) rdTick91(50); return rdQ91.length===0; })()`));
});
