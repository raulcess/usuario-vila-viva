// Parte 799: primeira descida guiada no Abismo. Uso: node test/guia-799.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u799', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.era=5; while(pop()<38) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={carvao:3}; CAD.ab761=null; delete CAD.gd799; delete CAD.ab774; if(CAD.cav) delete CAD.cav.abismo; down743(me()); window.__vila.u761.down761(); DG.mon.forEach(m=>{ m.dmg=0; }); 0`);
  ok('entrou no Abismo',J(`window.__vila.u761.in761()`));
  ok('o guia começa e aponta para o Bosque de Ossos',J(`(()=>{ ${V}.tick799(true); const G=${V}.st799(), g=${V}.goal799(), c=DG.ab761.C[RG761.findIndex(r=>r.k==='ossos')]; return G.hi===1&&G.st===0&&g&&g.x===c.x&&g.y===c.y; })()`));
  ok('desenhar o Abismo com o guia não dá erro',J(`(()=>{ try{ dgRender(1.5); return true; }catch(e){ return String(e); } })()`)===true);
  ok('chegando ao Bosque, mostra um braseiro',J(`(()=>{ const c=DG.ab761.C[RG761.findIndex(r=>r.k==='ossos')]; DG.px=DG.fx=c.x; DG.py=DG.fy=c.y; ${V}.tick799(true); const g=${V}.goal799(); return ${V}.st799().st===1&&!!g&&/brx778|bra778/.test(DG.obj.get(g.i).k); })()`));
  ok('perto do braseiro, o guia termina',J(`(()=>{ const g=${V}.goal799(); DG.px=DG.fx=g.x; DG.py=DG.fy=g.y+1; ${V}.tick799(true); const G=${V}.st799(); return G.done===1&&${V}.goal799()===null; })()`));
  ok('quem já andou pelo Bosque não recebe guia',J(`(()=>{ delete CAD.gd799; window.__vila.u761.seen761().v=[RG761.findIndex(r=>r.k==='ossos')]; ${V}.tick799(true); return ${V}.st799().done===1&&!${V}.st799().hi; })()`));
  E('DG=null');
});
