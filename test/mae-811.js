// Parte 811: a Mãe-Brasa. Uso: node test/mae-811.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), R='window.__vila.u807.REG807.mae_brasa', V='window.__vila.u811';
  E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; CAD.pf817=null; if(DG) DG=null; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; 0`);
  const a=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='mae_brasa'&&!m.eg811); if(!m) return null; const co=DG.ab761.C[3], t=DG.mon.find(o=>o.kind==='tita_coracao'); return {zz:m.zz807,d:Math.hypot(m.x-co.x,m.y-co.y),ti:t?Math.hypot(m.x-t.x,m.y-t.y):99}; })()`);
  ok('no hardcore ela dorme no Coração, longe do Titã',a&&a.zz&&a.d<=12&&a.ti>=6,a);
  E(`window.__vila.u807.wake807(DG.mon.find(m=>m.kind==='mae_brasa'&&!m.eg811)); 0`);
  const e=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='mae_brasa'&&!m.eg811); const ok=${R}.go(m,'ovos'); const L=${V}.eggs(m); return {ok,n:L.length,still:L.every(o=>!o.boss&&o.cd>1e6)}; })()`);
  ok('bota ovos que não andam nem mordem',e.ok&&e.n>=2&&e.still,e);
  const b=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='mae_brasa'&&!m.eg811); const o=${V}.eggs(m)[0]; o.hp=0; dgKill(o,me()); return {mad:m.md811>performance.now(),mul:${R}.mul({a:m,cat:'espada'})}; })()`);
  ok('ovo quebrado deixa a mãe furiosa e descuidada',b.mad&&b.mul===1.3,b);
  const h=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='mae_brasa'&&!m.eg811); ${R}.tick(m,9); return {eggs:${V}.eggs(m).length,kids:${V}.kids(m).length}; })()`);
  ok('ovo que ninguém quebra choca em Brasa-viva',h.eggs===0&&h.kids>=1,h);
  const c=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='mae_brasa'&&!m.eg811); m.hp=Math.round(m.max*.4); const h0=m.hp; const ok=${R}.go(m,'colo'); return {ok,up:m.hp>h0,kids:${V}.kids(m).length}; })()`);
  ok('com o colo ela se cura com as crias',c.ok&&c.up&&c.kids===0,c);
  ok('anéis de lava avisados',J(`(()=>{ const m=DG.mon.find(m=>m.kind==='mae_brasa'&&!m.eg811); DG.tel152=[]; m.s807=null; return ${R}.go(m,'anel')&&DG.tel152.length>8; })()`));
  const k=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='mae_brasa'&&!m.eg811); ${R}.go(m,'ovos'); m.hp=0; dgKill(m,me()); return CAD.hb807.mae_brasa===S.day&&!DG.mon.some(o=>o.eg811); })()`);
  ok('vencida fica para amanhã e os ovos somem',k);
});
