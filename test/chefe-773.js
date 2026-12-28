// Parte 773: acertos do chefe semanal do Abismo. Uso: node test/chefe-773.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u770', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const L=J(`list770()`), OK=J('window.__vila.u773.OK773'); ok('lista fixa só com chefes comuns de terra',L.length>=10&&L.every(k=>OK.includes(k)),L);
  ok('nenhum chefe de história, de arena ou de água',!['adormecido','devorador','lm_corina','lm_tiburcio','boitata425','kraken','leviata','rainha_cent','prisma','colosso_eng','r_tita','dragao'].some(k=>L.includes(k)));
  ok('as próximas 30 semanas ficam na lista',J(`(()=>{ const w=${V}.wk770(); for(let i=0;i<30;i++){ const k=${V}.kind770(w+i); if(!window.__vila.u773.OK773.includes(k)) return k; } return true; })()`)===true);
  E(`CAD.w770=null; CAD.cav=CAD.cav||{}; delete CAD.cav.abismo; S.era=4; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); 0`);
  const r=J(`(()=>{ down743(me()); window.__vila.u761.down761(); const t=DG.mon.some(m=>m.kind==='r_tita'||m.kind==='tita_coracao'); const m=DG.mon.find(m=>m.w770); if(!m) return 'sem chefe'; m.hp=0; dgKill(m,me()); const bd=((CAD.cav||{}).abismo||{}).bossDay; const F=window.__vila.u761.gen761(); return {t,bd:bd===undefined?null:bd,tita:F.boss,won:${V}.done770()}; })()`);
  ok('vencer o chefe da semana não some com o Titã',r.t&&r.tita==='r_tita'&&r.bd===null&&r.won,r);
  ok('vencer o Titã ainda marca o dia',J(`(()=>{ const m=DG.mon.find(m=>(m.kind==='r_tita'||m.kind==='tita_coracao')&&!m.w770); if(!m) return 'sem titã'; m.hp=0; dgKill(m,me()); return ((CAD.cav||{}).abismo||{}).bossDay===S.day&&window.__vila.u761.gen761().boss===null; })()`)===true);
  ok('se o Titã já foi vencido, o chefe da semana não desfaz isso',J(`(()=>{ CAD.w770=null; const F=window.__vila.u761.gen761(); const m=${V}.add770(F); DG.mon.push(m); m.hp=0; dgKill(m,me()); return ((CAD.cav||{}).abismo||{}).bossDay===S.day; })()`));
});
