// Parte 770: chefe semanal do Abismo. Uso: node test/chefe-770.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u770', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const L=J(`${V}.list770()`); ok('há vários chefes para revezar',L.length>=6&&!L.includes('r_tita'),L);
  ok('cada semana um chefe, igual para todos',J(`${V}.kind770(100)!==${V}.kind770(101)&&${V}.kind770(100)===${V}.kind770(100)`));
  E(`CAD.w770=null; 0`);
  const g=J(`(()=>{ const F=window.__vila.u761.gen761(); const m=${V}.add770(F); const B=BOSS[m.kind]; return {k:m.kind,hp:m.hp,b:B.hp,reg:window.__vila.u761.RG761[F.ab761.reg[m.y*F.w+m.x]].k,tita:F.boss,w:m.w770}; })()`);
  ok('o chefe da semana fica no Bosque de Ossos, bem mais forte',g.reg==='ossos'&&g.hp>=g.b*2&&g.w>0,g); ok('o Titã continua',g.tita==='r_tita');
  E(`S.era=4; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; me().items=(me().items||[]).filter(i=>!BOSS[${JSON.stringify(g.k)}]||i!==BOSS[${JSON.stringify(g.k)}].item); 0`);
  const d=J(`(()=>{ down743(me()); window.__vila.u761.down761(); const m=DG.mon.find(m=>m.w770); return m?{k:m.kind}:null; })()`);
  ok('aparece ao descer ao Abismo',!!d&&d.k===g.k,d);
  const w=J(`(()=>{ const m=DG.mon.find(m=>m.w770), p=me(), it=BOSS[m.kind].item; m.hp=0; dgKill(m,p); return {it,has:it?(p.items||[]).includes(it):true,gema:p.bag.gema|0,tt:(p.tt||[]).some(t=>/^w770_/.test(t.k)),done:${V}.done770()}; })()`);
  ok('vencer dá a peça única, gemas e título',w.has&&w.gema>=4&&w.tt&&w.done,w);
  ok('na mesma semana não volta',J(`(()=>{ const F=window.__vila.u761.gen761(); return ${V}.add770(F)===null&&!F.mon.some(m=>m.w770); })()`));
  ok('outra semana traz outro chefe',J(`(()=>{ CAD.w770={w:${V}.wk770()-1}; const F=window.__vila.u761.gen761(); return !!${V}.add770(F); })()`));
  ok('chefe comum não conta como da semana',J(`(()=>{ const p=me(); const c=CAD.c770|0; ${V}.win770({kind:'javali'},p); return (CAD.c770|0)===c; })()`));
  E(`DG.mon.forEach(m=>{ m.dmg=0; }); 0`); let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda no Abismo sem erro',!err,err);
});
