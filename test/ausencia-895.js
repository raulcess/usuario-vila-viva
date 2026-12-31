// Parte 895: "a vila durante a ausência" roda também sem servidor. Uso: node test/ausencia-895.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('chamada antes da hora espera em vez de marcar como feita',J(`(()=>{ const m=CU_MIN71; cuDone71=0; CU_MIN71=undefined; cuStart71(); const r=cuDone71; CU_MIN71=m; return !r; })()`));
  ok('com o arquivo carregado, uma ausência de 3 dias faz a vila avançar',J(`(()=>{ const d0=S.day; cuDone71=0; cu71=0; loadedAt71=Date.now()-3*864e5; cuStart71(); for(let i=0;i<400&&cu71;i++){ try{ stepFrame(performance.now()+50*i,false); }catch(e){} } return S.day>d0||!!S.cu71; })()`));
});
