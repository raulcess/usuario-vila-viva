// Parte 688: Tainá chega pela praia de verdade. Uso: node test/taina-688.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u688';
  ok('parte carregada', E(`!!${U}`));
  ok('a chegada da Tainá sempre tem água perto', E(`(()=>{ for(const sd of [11,222,3333,44444,77]){ newWorld(sd); for(let k=0;k<20;k++){ const s=spot405(S.center.x,S.center.y,6,30,(x,y)=>inb(x,y)&&walk(x,y)&&!bldAt(x,y)&&S.ground[idx(x,y)]===G.SAND,800); if(s&&!${U}.wet688(s.x,s.y,6)) return false; } } return true; })()`));
  ok('outros usos do sorteio não mudam', E(`(()=>{ const s=spot405(S.center.x,S.center.y,2,4,(x,y)=>inb(x,y)&&walk(x,y)); return !s||Math.hypot(s.x-S.center.x,s.y-S.center.y)<=4.6; })()`));
  step(1);
});
