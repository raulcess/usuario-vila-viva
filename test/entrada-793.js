// Parte 793: tela de entrada sempre da vila certa. Uso: node test/entrada-793.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u793';
  ok('parte carregada', E(`!!${U}`));
  E(`openEntry();`);
  ok('a tela de entrada mostra a vila de agora', E(`$('ecard').innerHTML.includes(esc(S.name))||document.getElementById('entry').innerHTML.includes(esc(S.name))`));
  ok('sem mudança, não refaz', E(`${U}.check793()===false`));
  // outra vila chega (como ao escolher outra na lista): nome e semente novos
  E(`window.__n0=S.name; S.name='Vila Testada Noventa'; S.seed=(S.seed|0)+12345;`);
  ok('a vila mudou: a tela é refeita', E(`${U}.check793()===true`));
  ok('o nome novo aparece e o antigo some do título', E(`(()=>{ const h=document.querySelector('#entry h1'); return !!h&&h.textContent==='Vila Testada Noventa'; })()`), E(`(document.querySelector('#entry h1')||{}).textContent`));
  ok('depois disso, não refaz de novo', E(`${U}.check793()===false`));
  E(`closeEntry(); lobby=false; document.getElementById('entry').hidden=true; S.name='Outra';`);
  ok('com a tela fechada, não mexe', E(`${U}.check793()===false`));
  step(1);
});
