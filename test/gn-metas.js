// Um lugar só para metas (Partes 581 a 584) no jsdom. Uso: node gn-metas.js <vila-viva.html>
require('./_gn')(process.argv[2],(E,ok,tick,w)=>{
  E(`lobby=false; auto=false; window.__p=S.ents.find(e=>!PROF[e.prof].child); S.ctrl=__p.id; __p.tr566={s:2,d:S.day}; S.inside=null; DG=null; window.__f=blds().find(b=>b.type==='fogueira');`);
  const A=E('window.__vila.u581');
  const L=A.items581(E('__p')); ok('lista junta várias fontes', L.length>=2, L.map(x=>x.k));
  ok('missão do Guardião vem primeiro', L[0]&&L[0].k==='trilha', L[0]);
  ok('tarefa do dia na lista', L.some(x=>x.k==='dt'), L.map(x=>x.k));
  ok('no máximo 6 itens', A.sort581(Array.from({length:9},(_,i)=>({o:i}))).length===6);
  const jh=E('jrHTML370(__p)'); ok('Jornada abre com O que fazer agora', jh.indexOf('O que fazer agora')>=0&&jh.indexOf('O que fazer agora')<200, jh.slice(0,200));
  ok('Jornada não repete a missão em dois cartões', !/Missão \d+ de \d+ do Guardião/.test(jh));
  E('__p.tr566={s:99,old:1}'); ok('sem trilha, novidades entram', A.items581(E('__p')).some(x=>x.k==='nov')||E('disc108Left().length')===0);
  // marcador
  E(`__p.x=__f.x+15; __p.y=__f.y+15;`); ok('marca o armazém ou a fogueira', E(`window.__vila.u581.pinB581(['armazem','fogueira'],'teste')`)===true&&!!E('window.__vila.u581.PIN'));
  E('drawDanger206(document.createElement("canvas").getContext("2d"))'); ok('marcador fica enquanto longe', !!E('window.__vila.u581.PIN'));
  E(`const P=window.__vila.u581.PIN; __p.x=P.x; __p.y=P.y+1;`); E('drawDanger206(document.createElement("canvas").getContext("2d"))'); ok('marcador some ao chegar', !E('window.__vila.u581.PIN'));
  // cartão do topo
  ok('+N conta o resto', E('window.__vila.u582.more582(4)')===3&&E('window.__vila.u582.more582(1)')===0);
  E(`__p.tr566={s:2,d:S.day}; goalT=0;`); for(let i=0;i<3;i++) E('goalTick(1.2)'); ok('cartão mostra +N', !!w.document.querySelector('#goalChip .mo582'), w.document.getElementById('goalChip').innerHTML.slice(0,200));
  // Guia
  const g=E('guiaHTML(__p)'); ok('Guia tem Onde fica?', /Onde fica\?/.test(g)&&/data-of583="fogueira"/.test(g));
  ok('Guia tem Mostrar onde fica nos tópicos', /data-mo584="Primeiros passos"/.test(g), g.slice(0,300));
  E('sheetOpen=null'); w.document.body.insertAdjacentHTML('beforeend','<button id="b583" data-of583="fogueira"></button><button id="b584" data-mo584="Primeiros passos"></button>');
  E('window.__vila.u581.pin581(0,0,"x",0.001)'); w.document.getElementById('b583').click(); ok('botão do Onde fica marca o lugar', E('window.__vila.u581.PIN&&window.__vila.u581.PIN.lbl')==='Fogueira', E('window.__vila.u581.PIN'));
  w.document.getElementById('b584').click(); ok('botão do tópico marca o lugar', /armazém/.test(E('window.__vila.u581.PIN&&window.__vila.u581.PIN.lbl')||''), E('window.__vila.u581.PIN'));
  ok('Guia ainda abre com o Guardião e as formas', /missões do novato/.test(g)&&/cresce com a vila/.test(g));
});
