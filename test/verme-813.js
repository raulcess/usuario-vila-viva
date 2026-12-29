// Parte 813: o Verme-Rei. Uso: node test/verme-813.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), R='window.__vila.u807.REG807.verme_rei';
  E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; CAD.pf817=null; if(DG) DG=null; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; 0`);
  const a=J(`(()=>{ down780(); const f1=DG.mon.some(m=>m.kind==='verme_rei'); dgFloor(5); const m=DG.mon.find(m=>m.kind==='verme_rei'); return {f1,m:!!m,zz:m&&m.zz807,d:m?Math.hypot(m.x-DG.sx,m.y-DG.sy):0,ar:!!DG.ar813}; })()`);
  ok('no andar 5 das Profundezas há uma arena com um chefe dormindo, longe da escada',!a.f1&&a.m&&a.zz&&a.d>=10&&a.ar,a);
  E(`window.__vila.u807.wake807(DG.mon.find(m=>m.kind==='verme_rei')); 0`);
  const u=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='verme_rei'); ${R}.go(m,'mergulho'); const a=${R}.mul({a:m,cat:'espada'}); const b=${R}.mul({a:m,cat:'martelo'}); return {a,b}; })()`);
  ok('debaixo da rocha quase nada entra, martelo entra mais',u.a===.2&&u.b===.6,u);
  step(.2);
  ok('martelo faz ele subir tonto com a cauda de fora',J(`(()=>{ const m=DG.mon.find(m=>m.kind==='verme_rei'); return !(m.ug813>performance.now())&&m.tl813>performance.now()&&${R}.mul({a:m,cat:'espada'})===1.8; })()`));
  const g=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='verme_rei'); m.tl813=0; m.st273=0; DG.tel152=[]; const s=DIRS.map(([x,y])=>[m.x+x,m.y+y]).find(([x,y])=>dgWalk(x,y)&&!dgMonAt(x,y)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; const ok=${R}.go(m,'engolir'); m.s807.t=0; ${R}.run(m,.1); return {ok,slow:DG.slow152>0}; })()`);
  ok('engole quem fica na frente da boca',g.ok&&g.slow,g);
  const k=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='verme_rei'); m.hp=0; dgKill(m,me()); return !DG.mon.some(o=>o.kind==='verme_rei'); })()`);
  ok('vencido',k);
});
