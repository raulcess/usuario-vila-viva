// Parte 816: chefe da semana do hardcore. Uso: node test/semana-816.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), V='window.__vila.u816';
  ok('as próximas semanas só trazem chefes novos do Abismo e duas regras diferentes',J(`(()=>{ const w=wk770(); for(let i=0;i<14;i++){ const k=${V}.kind816(w+i), R=${V}.rules816(w+i,window.__vila.u784.RU784); if(!${V}.PO816.includes(k)||R[0].k===R[1].k) return false; } return true; })()`));
  E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; CAD.pf817=null; if(DG) DG=null; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; 0`);
  const a=J(`(()=>{ const m=DG.mon.find(m=>m.w816); const os=DG.ab761.C[1]; return {m:!!m,k:m&&m.kind,w770:DG.mon.some(o=>o.w770),d:m?Math.hypot(m.x-os.x,m.y-os.y):99,dup:m?DG.mon.filter(o=>o.kind===m.kind&&!o.dc809&&!o.eg811).length:0}; })()`);
  ok('no hardcore o chefe da semana é um chefe novo, no Bosque, e o de fora some',a.m&&!a.w770&&a.d<=9&&a.dup===1,a);
  const r=J(`(()=>{ const m=DG.mon.find(m=>m.w816); window.__vila.u807.wake807(m); const R=${V}.rules816(m.w816,window.__vila.u784.RU784); const bad=R.some(x=>x.k==='arco')?'espada':'arco'; ${V}.okAll(m,bad); const g=me().bag.gema|0; m.hp=0; dgKill(m,me()); return {g:(me().bag.gema|0)-g,done:${V}.done816(),w770:window.__vila.u770.done770()}; })()`);
  ok('vencer dá o prêmio (sem o extra se quebrou uma regra) e não gasta o chefe da semana de fora',r.done&&r.g>=6&&r.g<9+6&&!r.w770,r);
  ok('na mesma semana não volta',J(`(()=>{ const F=dgGen(DG.ci,1); return !F.mon.some(m=>m.w816); })()`));
});
