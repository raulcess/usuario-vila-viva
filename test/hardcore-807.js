// Parte 807: modo hardcore do Abismo. Uso: node test/hardcore-807.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u807';
  E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; me().bag.carvao=5; 0`);
  ok('sem ter vencido o Titã não dá',J(`(()=>{ const a=CAD.ab774; CAD.ab774=null; const C=CAD.cav&&CAD.cav.abismo; if(C) delete C.bossDay; const r=${U}.can807(); CAD.ab774=a; return r; })()`)===false);
  // descer normal: nada de hardcore, mas a Pedra do desafio está no acampamento
  const n=J(`(()=>{ down774(me()); const st=[...DG.obj.values()].some(o=>o.k==='hc807'); return {hc:${U}.hc807(),st,sc:DG.mon.some(m=>m.sc807)}; })()`);
  ok('descida normal não é hardcore e tem a Pedra do desafio',!n.hc&&n.st&&!n.sc,n);
  // começar pela pedra
  const s=J(`(()=>{ DG.loot={ouro:3}; const ok=${U}.start807(); return {ok,hc:${U}.hc807(),base:DG.hc807&&DG.hc807.base,sc:DG.mon.filter(m=>!m.hc807b).every(m=>m.sc807),ci:!!DG.ci.hc807,loot:DG.loot}; })()`);
  ok('a pedra começa o hardcore e guarda o que já tinha',s.ok&&s.hc&&s.ci&&s.base&&s.base.ouro===3&&s.loot.ouro===3,s);
  ok('todos os bichos ficaram mais fortes',s.sc);
  ok('a fogueira não cura no hardcore',J(`(()=>{ const p=me(); p.hp=1; const r=rest774(p,0,0); return r===false&&p.hp===1; })()`)===true);
  // Profundezas continuam no hardcore
  const pf=J(`(()=>{ const H=DG.hc807; down780(); const a={pf:!!(DG.ci.pf780&&DG.ci.hc807),same:DG.hc807===H,sc:DG.mon.filter(m=>!m.hc807b).every(m=>m.sc807)}; dgFloor(2); a.f2=DG.hc807===H&&DG.mon.filter(m=>!m.hc807b).every(m=>m.sc807); upTo780(); a.back=in761()&&DG.hc807===H; return a; })()`);
  ok('o hardcore acompanha as Profundezas e a volta',pf.pf&&pf.same&&pf.sc&&pf.f2&&pf.back,pf);
  // sair vivo pela escada: metade a mais do que achou desde o começo
  const pay=J(`(()=>{ const p=me(); p.bag.mithril=0; dgGive(p,{mithril:4}); const a=p.bag.mithril; upTo743(); return {a,b:p.bag.mithril,ok:(CAD.hc807||{}).ok,hc:${U}.hc807()}; })()`);
  ok('quem sai vivo leva metade a mais',pay.a===4&&pay.b===6&&pay.ok===1&&!pay.hc,pay);
  // desmaiar perde tudo e trava até amanhã
  E(`dgExit(); 0`);
  const f=J(`(()=>{ const p=me(); ${U}.HC807.want=1; down774(p); ${U}.HC807.want=0; const on=${U}.hc807(); p.bag.cristal=0; dgGive(p,{cristal:6}); DG.safe774={cristal:6}; dgFaint(p); return {on,c:p.bag.cristal,lost:(CAD.hc807||{}).lost===S.day,can:${U}.can807(),dg:!!DG}; })()`);
  ok('desmaiar no hardcore perde tudo (o baú não salva) e trava até amanhã',f.on&&f.c===0&&f.lost&&!f.can&&!f.dg,f);
  ok('no dia seguinte pode de novo',J(`(()=>{ S.day++; const r=${U}.can807(); S.day--; return r; })()`)===true);
  // contas puras
  ok('ganho e prêmio',JSON.stringify(J(`${U}.bonus807(${U}.gain807({a:5,b:2,c:1},{a:1,c:3}))`))===JSON.stringify({a:2,b:1}));
});
