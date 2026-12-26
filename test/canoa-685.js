// Parte 685: canoa sem cais. Uso: node test/canoa-685.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u685';
  ok('parte carregada', E(`!!${U}`));
  E(`const p=me(); p.bt132=0; p.bag.madeira=12; p.bag.fibra=5; p.bag.galho=2;`);
  ok('Personagem oferece a canoa', E(`/Fazer uma canoa/.test(${U}.html685(me()))`));
  ok('sem material não faz', E(`(()=>{ const p=me(); const g=p.bag.galho; p.bag.galho=0; const w=${U}.make685(p); p.bag.galho=g; return /Faltam/.test(w||'')&&!p.bt132; })()`));
  ok('faz a canoa sem cais e gasta material', E(`(()=>{ const p=me(); const w=${U}.make685(p); return w===null&&p.bt132===1&&p.bag.madeira===2&&p.bag.fibra===1&&p.bag.galho===0; })()`));
  ok('com a canoa dá para entrar na água', E(`(()=>{ const i=S.ground.findIndex(g=>g===G.WATER); return sail132(me(),i%W,(i/W)|0); })()`));
  ok('não faz duas', E(`/já tem/.test(${U}.make685(me())||'')`));
  ok('no mar fundo a vista vai mais longe', E(`(()=>{ const i=S.ground.findIndex((g,j)=>g===G.DEEP&&j%W>12&&j%W<W-12&&((j/W)|0)>12&&((j/W)|0)<H-12); if(i<0) return true; S.explored.fill(0); const p=me(); stepTo(p,i%W,(i/W)|0,.3); let n=0; for(let k=0;k<N;k++) n+=S.explored[k]; return n>=Math.PI*81; })()`));
  step(1);
});
