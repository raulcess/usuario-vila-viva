// Parte 670: força da água e do vento. Uso: node test/forca-670.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u670';
  ok('parte carregada', E(`!!${U}&&!!BD.roda_agua&&!!BD.moinho_vento`));
  ok('água acelera 25%, vento 20%, ventania mais', E(`${U}.mul670('agua','sol')===.75&&${U}.mul670('vento','sol')===.8&&${U}.mul670('vento','ventania')<.8&&${U}.mul670('x')===1`));
  // duas oficinas perto do centro e um lago
  E(`const c=S.center; const mk=(t,dx,dy)=>addBld(t,c.x+dx,c.y+dy,true,'vila'); window.__sr=mk('serraria',6,6); window.__f=mk('ferraria',9,6);
     for(let y=c.y+10;y<c.y+14;y++) for(let x=c.x+4;x<c.x+12;x++){ const i=idx(x,y); if(!bldAt(x,y)){ S.obj[i]=O.NONE; S.ground[i]=G.WATER; } }
     for(let y=c.y+8;y<c.y+10;y++) for(let x=c.x+4;x<c.x+12;x++){ const i=idx(x,y); if(!bldAt(x,y)){ S.obj[i]=O.NONE; S.ground[i]=G.GRASS; } }
     S.era=3; S.stock.tabuas=200; S.stock.pedra=200; S.stock.barras=20; S.stock.tecido=20;`);
  ok('sem força no começo', E(`!${U}.power670(__sr)&&!${U}.power670(__f)`));
  ok('acha lugar de roda na beira da água', E(`(()=>{ const s=${U}.spot670('roda_agua'); return !!s&&${U}.waterNb670(s.x,s.y,2,2); })()`), E(`${U}.spot670('roda_agua')`));
  ok('a vila começa a roda e paga', E(`${U}.plan670()==='roda_agua'&&S.stock.tabuas===180&&blds().some(b=>b.type==='roda_agua'&&!b.done)`));
  ok('uma obra de força por vez', E(`${U}.plan670()===null`));
  E(`blds().filter(b=>b.type==='roda_agua').forEach(b=>{ b.done=true; b.prog=b.need; });`);
  ok('oficinas perto ganham força da água', E(`(()=>{ const a=${U}.power670(__sr), b=${U}.power670(__f); return a&&a.k==='agua'&&b&&b.k==='agua'; })()`));
  E(`window.__e=S.ents.find(e=>e.id!==S.ctrl&&!PROF[e.prof].child); __e.prof='carpinteiro'; __e.job={kind:'smith',id:__sr.id};`);
  ok('trabalho na oficina com força é mais rápido', E(`(()=>{ const a=workTime(__e,4); const r=blds().find(b=>b.type==='roda_agua'); r.done=false; const b=workTime(__e,4); r.done=true; return a<b&&Math.abs(a/b-.75)<.01; })()`));
  ok('painel da oficina diz que tem força', E(`/Com força da água/.test(bldPanel(__sr,me()))`));
  ok('painel da roda diz quem recebe força', E(`/Dá força a/.test(bldPanel(blds().find(b=>b.type==='roda_agua'),me()))`));
  ok('governo mostra as oficinas com força', E(`/Força da água e do vento/.test(governoHTML(me(),true))`));
  ok('desenhos não quebram', E(`(blds().filter(b=>b.type==='roda_agua').forEach(b=>drawBld0(gctx,b)), ${U}.drawMoinho670(gctx,{},0,0,'ventania'), true)`));
  ok('sem 2 oficinas não planeja', E(`(()=>{ const L=blds().filter(b=>WS.includes(b.type)); L.forEach(b=>b.done=false); const r=${U}.plan670(); L.forEach(b=>b.done=true); return r===null; })()`));
  step(2);
});
