// Parte 814: o Guardião do Sono. Uso: node test/sono-814.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), R='window.__vila.u807.REG807.guardiao_sono';
  E(`S.cz783=null; 0`); E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; CAD.pf817=null; if(DG) DG=null; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; 0`);
  const a=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='guardiao_sono'); if(!m) return null; const L=DG.mon.filter(o=>o.hc807b&&o!==m); return {zz:m.zz807,far:L.every(o=>Math.hypot(o.x-m.x,o.y-m.y)>=5)}; })()`);
  ok('no hardcore ele dorme no Coração, longe dos outros chefes',a&&a.zz&&a.far,a);
  E(`window.__vila.u807.wake807(DG.mon.find(m=>m.kind==='guardiao_sono')); 0`);
  const c=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='guardiao_sono'); ${R}.tick(m,.1); const ok=${R}.go(m,'cancao'); const z=(DG.hz485||[]).filter(h=>h.z814).length; m.s807.t=0; ${R}.run(m,.1); return {ok,z,aw:m.aw814,yw:m.yw814>performance.now(),mul:${R}.mul({a:m,cat:'espada'})}; })()`);
  ok('canta, espalha nuvens de sono e boceja (bocejando apanha mais)',c.ok&&c.z>0&&c.aw===false&&c.yw&&c.mul===1.7,c);
  const n=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='guardiao_sono'); const h=DG.hz485.find(h=>h.z814); DG.px=DG.fx=h.x; DG.py=DG.fy=h.y; ${R}.tick(m,1.3); return {slow:DG.slow152>0,nap:DG.nap814>performance.now()}; })()`);
  ok('quem fica parado na nuvem cochila',n.slow&&n.nap,n);
  const w=J(`(()=>{ dgExit(); S.cz783='acordar'; CAD.hb807={}; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; const m=DG.mon.find(m=>m.kind==='guardiao_sono'); window.__vila.u807.wake807(m); ${R}.tick(m,.1); ${R}.go(m,'cancao'); const brasa=(DG.hz485||[]).some(h=>h.z814&&h.k==='brasa'); m.s807.t=0; ${R}.run(m,.1); const y=m.yw814-performance.now(); S.cz783=null; return {aw:m.aw814,brasa,y}; })()`);
  ok('com o Coração acordado: nuvens que queimam e bocejo curto',w.aw===true&&w.brasa&&w.y<1500,w);
  const k=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='guardiao_sono'); m.hp=0; dgKill(m,me()); return CAD.hb807.guardiao_sono===S.day&&!(DG.hz485||[]).some(h=>h.z814); })()`);
  ok('vencido fica para amanhã e as nuvens somem',k);
});
