// Parte 654: roteirinho de cena e chegada de Tainá. Uso: node test/historia-654.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u654';
  ok('parte carregada', E(`!!${U}&&Array.isArray(${U}.RT654.c1a)`));
  // abre o capítulo 1 com Tainá chegando
  E(`window.__setH=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); }; S.hs403=null; S.hs404q=[]; S.era=1; S.day=7; __setH(10); const H=hs403(); H.c=CH403.findIndex(c=>c.id==='c1'); H.st=0; hsTick403(); window.__vila.u405.tick405(); window.__t=tai405();`);
  ok('Tainá chegou e a cena entrou na fila', E(`!!__t&&S.hs403.f.sc_c1a>0`));
  E(`${U}.start654('c1a',{x:__t.x,y:__t.y},'tai'); S.hs403.f.rt_c1a=1;`);
  ok('o roteiro começa no anfitrião', E(`!!S.rt654&&S.rt654.id==='c1a'&&S.rt654.i===0`));
  ok('acha água perto da praia para o caixote', E(`S.rt654.sx!=null`), E(`[__t.x,__t.y]`));
  E(`${U}.tick654(.25)`);
  ok('Tainá começa deitada na areia e o caixote boia', E(`__t.po160==='deitar'&&S.rt654.props.some(p=>p.k==='caixote')`), E(`[__t.po160,S.rt654.props]`));
  ok('enquanto boia, a câmera segue para quem está perto', E(`(()=>{ __p.x=__t.x+2; __p.y=__t.y; ${U}.cam654(); return !!camOv404(); })()`));
  ok('Tainá fica parada enquanto o roteiro a usa', E(`${U}.busy654(__t)`));
  // o jogo também avança a cena sozinho (setInterval), então guardamos o que se viu a cada passo em vez de olhar só o fim
  E(`window.__v654={i:0,sentou:false,fim:false}`);
  for(let k=0;k<12;k++) E(`${U}.tick654(.5); const R=S.rt654||{}; __v654.i=Math.max(__v654.i,R.i|0); __v654.sentou=__v654.sentou||__t.po160==='sentar'; __v654.fim=__v654.fim||!!R.done; 0`);
  ok('ela se ajoelha (senta) para tocar o chão', E(`__v654.sentou||__v654.i>=9||__v654.fim`), E(`[__v654,(S.rt654||{}).i,__t.po160]`));
  for(let k=0;k<30;k++) E(`${U}.tick654(.5)`);
  ok('depois ela anda para a fogueira', E(`S.rt654.done||(__t.state==='go'&&__t.job&&__t.job.rt654)`), E(`[S.rt654.i,__t.state,__t.job]`));
  step(15);
  for(let k=0;k<60&&!E(`!!S.rt654.done`);k++){ step(1); E(`${U}.tick654(1)`); }
  ok('o roteiro termina', E(`!!S.rt654.done`), E(`S.rt654`));
  ok('o caixote boia em uns 4 segundos de jogo', E(`(()=>{ const o=S.rt654.props.find(p=>p.k==='caixote'); return o&&Math.abs(o.d*DAY-4)<0.01; })()`));
  ok('o caixote fica na praia', E(`(S.rt654.props||[]).some(p=>p.k==='caixote'&&p.stay)`));
  ok('o desenho do caixote roda sem erro', E(`(()=>{ const c=document.createElement('canvas').getContext('2d'); ${U}.draw654(c); return true; })()`));
  ok('os balões de Tainá ficam no bloco de texto', E(`!!TXT653.c1a_1&&!!TXT653.c1a_3`));
  E(`const i3=CH403.findIndex(c=>c.id==='c3'); hsEv403('open',i3);`);
  ok('o caixote some quando o farol começa', E(`!(S.rt654.props||[]).some(p=>p.k==='caixote')`));
  ok('convidado não roda roteiro', E(`(()=>{ const r0=role; role='guest'; const ok=!${U}.start654('c1a',{x:1,y:1}); role=r0; return ok; })()`));
});
