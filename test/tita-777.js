// Parte 777: Titã do Coração. Uso: node test/tita-777.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u777', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('o chefe existe com relíquia, desenho e capítulo',J(`!!(BOSS.tita_coracao&&MON.tita_coracao&&MONX.tita_coracao&&ITEMS[BOSS.tita_coracao.item]&&window.__vila.u480.CH480.tita_coracao)`));
  ok('no Vulcão o Titã de Magma continua',J(`!!(BOSS.r_tita&&MON.r_tita&&BOSS.r_tita.n==='Titã de Magma')`));
  ok('no Abismo quem espera no Coração é o Titã do Coração',J(`[3,17,91,404].every(s=>{ S.seed=s; (CAD.cav=CAD.cav||{}).abismo={}; const F=dgGen(${A}.ci761(),1); return F.boss==='tita_coracao'&&F.mon.some(m=>m.kind==='tita_coracao'&&m.boss)&&!F.mon.some(m=>m.kind==='r_tita'); })`));
  ok('no dia em que já caiu, não volta',J(`(()=>{ CAD.cav.abismo={bossDay:S.day}; const F=dgGen(${A}.ci761(),1); CAD.cav.abismo={}; return !F.mon.some(m=>m.kind==='tita_coracao'); })()`));
  ok('o anel não inclui o centro',J(`${V}.ring777(10,10,1.5,2.6).every(([x,y])=>Math.hypot(x-10,y-10)>=1.5)`));
  E(`S.era=4; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; delete CAD.ab774; CAD.cav={}; DG=null; down743(me()); ${A}.down761(); 0`);
  ok('o Pulso marca um anel em volta dele',J(`(()=>{ const m=DG.mon.find(q=>q.kind==='tita_coracao'); DG.tel152=[]; ${V}.sig777(m,'pulso'); return DG.tel152.length>4&&DG.tel152.every(t=>Math.hypot(t.x-m.x,t.y-m.y)>=1.4); })()`));
  ok('com meia vida, vêm dois anéis',J(`(()=>{ const m=DG.mon.find(q=>q.kind==='tita_coracao'); DG.tel152=[]; m.hp=m.max*.4; ${V}.sig777(m,'pulso'); const far=DG.tel152.some(t=>Math.hypot(t.x-m.x,t.y-m.y)>3); m.hp=m.max; return far; })()`));
  ok('os Rios esquentam o chão em cruz',J(`(()=>{ const m=DG.mon.find(q=>q.kind==='tita_coracao'); DG.hz485=[]; m.s777=null; ${V}.sig777(m,'rios'); if(DG.hz485.length) return false; window.__vila.u791.rios791(m.s777.c); return DG.hz485.length>0&&DG.hz485.every(h=>h.k==='brasa'&&(h.x===m.x||h.y===m.y)); })()`));
  ok('vencer dá brasa eterna e libera o acampamento',J(`(()=>{ const m=DG.mon.find(q=>q.kind==='tita_coracao'), p=me(), b=p.bag.brasa_eterna|0; m.hp=0; dgKill(m,p); return (p.bag.brasa_eterna|0)>b&&CAD.ab774&&CAD.ab774.w===1; })()`));
  E(`DG=null; CAD.cav={}; down743(me()); ${A}.down761(); DG.mon.forEach(m=>{ m.dmg=0; }); delete me().hp; const t=DG.mon.find(q=>q.kind==='tita_coracao'); if(t){ DG.px=DG.fx=t.x; DG.py=DG.fy=t.y-2>0&&DG.t[(t.y-2)*DG.w+t.x]?t.y-2:DG.py; } 0`); let err=null; for(let i=0;i<80;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('lutar perto dele não dá erro',!err,err);
  E('DG=null; 0');
});
