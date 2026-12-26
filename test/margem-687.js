// Parte 687: margem livre. Uso: node test/margem-687.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u687';
  ok('parte carregada', E(`!!${U}`));
  E(`window.__res=[]; for(const sd of [222,3333,44444,555555,77,8888]){ newWorld(sd); S.ctrl=S.ents[0].id; delete S.rv679; const bef=${U}.count687(); const R=window.__vila.u679.make679()||[]; const mid=${U}.count687(); const n=${U}.fix687(); const aft=${U}.count687(); const wet=R.reduce((a,r)=>a+r.t.length-r.f.length,0); __res.push({sd,bef,mid,aft,wet,n}); }`);
  ok('depois do conserto o rio não corta a ilha', E(`__res.every(r=>r.aft>=r.bef-r.wet-20)`), E(`__res`));
  ok('o conserto só melhora', E(`__res.every(r=>r.aft>=r.mid)`));
  ok('confere uma vez só', E(`${U}.fix687()===null`));
  ok('marca fica no save', E(`(()=>{ const d=snapshot(); return !!(d.rv679&&d.rv679.cl687); })()`));
  ok('conta só chão de verdade (sem maré)', E(`(()=>{ const i=S.ground.findIndex(g=>g===G.WATER); return !${U}.solid687(i%W,(i/W)|0)||window.__vila.u679.ford679(i)||(S.pf664&&S.pf664[i]); })()`));
  step(1);
});
