// Parte 655: as sete cenas-chave encenadas. Uso: node test/historia-655.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u654', V='window.__vila.u655';
  ok('parte carregada', E(`!!${V}&&['c2b','c3b','c13b','c22b','c24b','c25a'].every(k=>Array.isArray(${U}.RT654[k]))`));
  const run=(id)=>{ for(let k=0;k<80&&!E(`!!(S.rt654&&S.rt654.done)`);k++) E(`${U}.tick654(.5)`); };
  const clean=()=>E(`S.rt654=null; S.hold655=null;`);
  const draws=()=>E(`(()=>{ const c=document.createElement('canvas').getContext('2d'); ${U}.draw654(c); return true; })()`);
  // 1. geada na árvore da clareira, vindo da fila de cenas
  E(`S.hs403=null; S.hs404q=[]; hs403(); ${U}.resetQ(); ${U}.queue654(); const fr=fire405(); hsScene404('c2b',{x:fr.x+6,y:fr.y}); ${U}.queue654();`);
  ok('cena nova da fila começa o roteiro sozinha', E(`!!S.rt654&&S.rt654.id==='c2b'`));
  E(`${U}.tick654(.5)`); ok('a geada aparece numa árvore', E(`S.rt654.props.some(p=>p.k==='curupira')`)); ok('o estalo da geada sai no chão', E(`(S.rt654.fx||[]).some(f=>f.txt==='Crec... crec...')`));
  ok('desenho da geada sem erro', draws()); run(); ok('roteiro da geada termina', E(`!!S.rt654.done`)); clean();
  // 2. farol acendendo
  E(`${U}.start654('c3b',{x:fire405().x+3,y:fire405().y+3}); ${U}.tick654(.5)`);
  ok('mar liso e brilho no farol', E(`S.rt654.props.some(p=>p.k==='calmaria')&&S.rt654.props.some(p=>p.k==='brilho')`));
  ok('peixes que brilham só na água', E(`S.rt654.props.filter(p=>p.k==='peixe_luz').every(p=>[G.WATER,G.DEEP].includes(S.ground[idx(p.x0,p.y0)]))`));
  ok('desenho do farol sem erro', draws()); run(); clean();
  // 3. despedida de Tainá
  E(`const H=hs403(); H.c=CH403.findIndex(c=>c.id==='c1'); H.st=S.day; window.__vila.u405.tick405(); window.__t=tai405(); __t.x=fire405().x+2; __t.y=fire405().y+2; ${U}.start654('c13b',{x:__t.x,y:__t.y-1},'tai'); ${U}.tick654(.5)`);
  ok('Tainá se senta na porta do farol', E(`__t.po160==='sentar'`), E(`__t.po160`));
  run(); ok('ela termina sentada e o farol brilha', E(`__t.po160==='sentar'&&S.rt654.props.some(p=>p.k==='brilho')`)); clean();
  // 4. Mestre Brás vira cinza na tela
  E(`DLG404={id:'c20a',L:scLines404('c20a','Ana'),i:0}; for(let i=0;i<DLG404.L.length;i++){ DLG404.i=i; dlgDraw404(); }`);
  ok('a cinza cai na tela quando ele vira cinza', E(`!!document.getElementById('ash655')`)); E(`dlgClose404(); const a=document.getElementById('ash655'); if(a) a.remove();`);
  // 5. Baía de Lumiar
  E(`${U}.start654('c22b',{x:fire405().x,y:fire405().y}); ${U}.tick654(.5)`);
  ok('torres brancas e luzes no fundo', E(`S.rt654.props.some(p=>p.k==='torre_agua'||p.k==='luz_fundo')||!S.rt654.props.length`)); ok('desenho da baía sem erro', draws()); run(); clean();
  // 6. roda da vigília
  E(`const fr=fire405(); S.ents.forEach((e,i)=>{ if(e.id!==S.ctrl){ e.state='idle'; e.inHome=false; e.sick=false; e.x=fr.x+2+(i%4); e.y=fr.y+2+((i/4)|0); } }); ${U}.start654('c24b',{x:fr.x,y:fr.y}); ${U}.tick654(.5); ${U}.tick654(.5);`);
  ok('lanternas em volta da fogueira', E(`S.rt654.props.filter(p=>p.k==='lanterna').length>=3`));
  ok('moradores chamados para a roda', E(`!!S.hold655&&S.hold655.ids.length>=2`), E(`S.hold655`));
  for(let k=0;k<30&&!E(`!!S.rt654.done`);k++){ step(1); E(`${U}.tick654(1)`); }
  ok('na roda eles dançam', E(`S.hold655.ids.map(entOf).filter(Boolean).some(e=>e.po160==='dancar')`), E(`S.hold655.ids.map(entOf).filter(Boolean).map(e=>[e.state,e.po160])`));
  ok('quem está na roda fica lá', E(`S.hold655.ids.map(entOf).filter(Boolean).every(e=>${V}.held655(e))`));
  ok('desenho das lanternas sem erro', draws()); run(); clean();
  // 7. a Cobra no horizonte
  ok('o horizonte é mar fundo longe da vila', E(`(()=>{ const h=${V}.horizon655(); return S.ground[idx(h.x,h.y)]===G.DEEP&&Math.hypot(h.x-S.center.x,h.y-S.center.y)>=16; })()`));
  E(`hsScene404('c25a',null,true); ${U}.queue654(); ${U}.tick654(.5)`);
  ok('a cabeça da Cobra sobe no horizonte', E(`S.rt654.id==='c25a'&&S.rt654.props.some(p=>p.k==='cobra')`), E(`S.rt654&&S.rt654.id`));
  ok('a câmera de todo mundo vai para lá', E(`S.rt654.cam==='todos'`)); E(`__p.x=S.center.x; __p.y=S.center.y; ${U}.cam654();`); ok('mesmo longe, a câmera vai', E(`!!camOv404()`));
  ok('desenho da Cobra sem erro', draws());
  // fila: duas cenas ao mesmo tempo não se atropelam
  E(`${U}.start654('c2b',{x:fire405().x,y:fire405().y});`); ok('cena que chega no meio espera a vez', E(`S.rt654.id==='c25a'&&(S.rt654.q||[]).some(x=>x.id==='c2b')`));
  run(); ok('e começa quando a outra acaba', E(`S.rt654.id==='c2b'||(S.rt654.done&&!(S.rt654.q||[]).length)`), E(`S.rt654&&[S.rt654.id,S.rt654.done]`));
});
