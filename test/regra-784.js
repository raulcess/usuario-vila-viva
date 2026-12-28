// Parte 784: regra extra no chefe da semana. Uso: node test/regra-784.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u784', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('a regra muda de semana em semana',J(`(()=>{ const w=wk770(); return new Set([0,1,2].map(i=>${V}.rule784(w+i).k)).size===3; })()`));
  ok('arco só aceita arco, impacto aceita martelo e punhos',J(`(()=>{ const R=${V}.RU784, a=R.find(r=>r.k==='arco'), i=R.find(r=>r.k==='impacto'); return ${V}.okHit784(a,'arco')&&!${V}.okHit784(a,'espada')&&${V}.okHit784(i,'martelo')&&${V}.okHit784(i,'punhos')&&!${V}.okHit784(i,'adaga'); })()`));
  E(`S.era=4; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; CAD.w770=null; CAD.c784=null; CAD.cav={}; DG=null; down743(me()); ${A}.down761(); 0`);
  const fight=(cat)=>J(`(()=>{ const m=DG.mon.find(q=>q.w770); if(!m) return 'sem chefe'; const r=${V}.rule784(m.w770); const good=r.k==='arco'?'arco':r.k==='impacto'?'martelo':'espada'; const L=window.__vila.u458.MUL458; L[L.length-1]({a:m,cat:'${cat}'==='bom'?good:(r.k==='tempo'?'espada':'adaga')}); return r.k; })()`);
  const k1=fight('bom');
  ok('cumprindo a regra, vem prêmio a mais',J(`(()=>{ const p=me(), m=DG.mon.find(q=>q.w770), g=p.bag.gema|0, b=p.bag.brasa_eterna|0; m.hp=0; dgKill(m,p); return (p.bag.gema|0)>=g+2+4&&(p.bag.brasa_eterna|0)>=b+1; })()`),k1);
  ok('não ganha duas vezes na mesma semana',J(`(()=>{ const p=me(); return ${V}.win784({w770:wk770(),kind:'cuca',c784:{t0:performance.now(),ok:true}},p)===null; })()`));
  E(`CAD.w770=null; CAD.c784=null; CAD.cav={}; DG=null; down743(me()); ${A}.down761(); 0`);
  const k2=J(`${V}.rule784().k`);
  if(k2!=='tempo'){ fight('ruim'); ok('quebrando a regra, só o prêmio de sempre',J(`(()=>{ const p=me(), m=DG.mon.find(q=>q.w770), b=p.bag.brasa_eterna|0; m.hp=0; dgKill(m,p); return (p.bag.brasa_eterna|0)===b; })()`)); }
  else { ok('passando do tempo, só o prêmio de sempre',J(`(()=>{ const p=me(), m=DG.mon.find(q=>q.w770), b=p.bag.brasa_eterna|0; m.c784={t0:performance.now()-100000,ok:true}; m.hp=0; dgKill(m,p); return (p.bag.brasa_eterna|0)===b; })()`)); }
  E(`DG.mon.forEach(m=>{ m.dmg=0; }); delete me().hp; 0`); let err=null; for(let i=0;i<40;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda no Abismo sem erro',!err,err);
  E('DG=null; 0');
});
