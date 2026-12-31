// Parte 894: a mesma vila em duas abas. Uso: node test/abas-894.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  if(!J(`!!window.__vila.u894`)){ ok('sem BroadcastChannel neste ambiente: a Parte não liga',true); return; }
  ok('a aba começa salvando',J(`!window.__vila.u894.off()`));
  ok('quando outra aba abre, esta salva o que tinha, para e mostra o aviso',J(`(()=>{ const U=window.__vila.u894; S.stock.madeira=4321; U.ch894.onmessage({data:{k:'oi',id:'outra',solo:true}}); const d=checkSave(localStorage.getItem(KEY)); return U.off()&&d.stock.madeira===4321&&!!document.getElementById('aba894'); })()`));
  ok('depois de parar, não grava mais por cima',J(`(()=>{ S.stock.madeira=1; save(); return checkSave(localStorage.getItem(KEY)).stock.madeira===4321; })()`));
  ok('numa sala de servidor, o aviso de outra aba é ignorado',J(`(()=>{ const U=window.__vila.u894; document.getElementById('aba894').remove(); const n0=NET; NET={}; let ok=true; try{ U.ch894.onmessage({data:{k:'oi',id:'mais',solo:true}}); ok=!document.getElementById('aba894'); }finally{ NET=n0; } return ok; })()`));
});
