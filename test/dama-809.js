// Parte 809: a Dama do Espelho. Uso: node test/dama-809.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), R='window.__vila.u807.REG807.dama_espelho', V='window.__vila.u809';
  E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; CAD.pf817=null; if(DG) DG=null; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; 0`);
  const a=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='dama_espelho'&&!m.dc809); if(!m) return null; const la=DG.ab761.C[2]; return {zz:m.zz807,d:Math.hypot(m.x-la.x,m.y-la.y),r:la.r}; })()`);
  ok('no hardcore ela dorme na beira do Lago Espelho',a&&a.zz&&a.d<=a.r+5,a);
  E(`(()=>{ const m=DG.mon.find(m=>m.kind==='dama_espelho'&&!m.dc809); window.__vila.u807.wake807(m); const p=me(); p.equip=p.equip||{}; p.equip.arma=Object.keys(ITEMS).find(k=>ITEMS[k].slot==='arma'&&/espada/.test(k))||p.equip.arma; })()`);
  const c=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='dama_espelho'&&!m.dc809), p=me(), cat=window.__vila.u458.wcat458(p); const ok=${R}.go(m,'copia'); return {ok,cat,cp:m.cp809,same:${R}.mul({a:m,cat}),other:${R}.mul({a:m,cat:cat==='martelo'?'espada':'martelo'})}; })()`);
  ok('ela copia a sua arma: essa arma quase não entra, outra entra normal',c.ok&&c.cp===c.cat&&c.same===.4&&c.other===1,c);
  const r=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='dama_espelho'&&!m.dc809); window.hour=window.hour; const L=window.__vila.u779; const lw=L.low779; L.low779=()=>false; const x0=m.x,y0=m.y; const ok=${R}.go(m,'reflexos'); L.low779=lw; const refs=${V}.refs(m); return {ok,n:refs.length,dc:refs.every(o=>o.dc809&&!o.boss&&o.hp===1)}; })()`);
  ok('solta reflexos dela mesma (sem ser chefe, um golpe quebra)',r.ok&&r.n>=2&&r.dc,r);
  const s=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='dama_espelho'&&!m.dc809); const n0=${V}.refs(m).length; const o=${V}.refs(m)[0]; const g0=me().bag.vidro_lago|0; o.hp=0; dgKill(o,me()); const n1=${V}.refs(m).length; const all=${V}.shatter(${V}.refs(m)[0],true); return {n0,n1,all,left:${V}.refs(m).length,g:(me().bag.vidro_lago|0)-g0}; })()`);
  ok('reflexo quebrado não deixa nada, e impacto quebra todos',s.n1===s.n0-1&&s.left===0&&s.g===0,s);
  ok('raios em X avisados',J(`(()=>{ const m=DG.mon.find(m=>m.kind==='dama_espelho'&&!m.dc809); DG.tel152=[]; m.s807=null; const ok=${R}.go(m,'raios'); return ok&&DG.tel152.length>=4; })()`));
  ok('com o lago baixo não faz reflexos',J(`(()=>{ const m=DG.mon.find(m=>m.kind==='dama_espelho'&&!m.dc809); const L=window.__vila.u779, lw=L.low779; L.low779=()=>true; const r=${R}.go(m,'reflexos'); L.low779=lw; return r===false&&${V}.refs(m).length===0; })()`));
  const k=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='dama_espelho'&&!m.dc809); m.hp=0; dgKill(m,me()); return CAD.hb807.dama_espelho===S.day&&!DG.mon.some(o=>o.dc809); })()`);
  ok('vencida fica para amanhã e os reflexos somem',k);
});
