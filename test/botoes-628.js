// Parte 628: os botões que voltam se explicam. Uso: node test/botoes-628.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P628!=='undefined'&&!!window.__vila.u628`));
  ok('todo botão escondido tem explicação', E(`K626.hide.every(i=>!!window.__vila.u628.K628.info[i])`));
  ok('lista só o que existe e mostra tecla no PC', E(`(()=>{ const L=window.__vila.u628.back628(['rideBtn','xx','trapBtn'],i=>i!=='trapBtn',true); return L.length===1&&L[0].k==='U'; })()`));
  ok('sem teclas no celular', E(`window.__vila.u628.back628(['rideBtn'],()=>true,false)[0].k`)==='');
  E(`PREF.ts626=0; __p.tr566=trClean566({s:2,d:S.day|0}); tr566(__p).old=0; tr566(__p).s=2;`); step(1.2);
  ok('na trilha a tela está simples e sem caixinha', E(`document.body.classList.contains('ts626')&&!(document.getElementById('nb628')&&!document.getElementById('nb628').hidden)`));
  E(`tr566(__p).s=99;`); step(1.2);
  ok('ao voltar a tela completa, a caixinha aparece', E(`(()=>{ const o=document.getElementById('nb628'); return !!o&&!o.hidden&&o.textContent.includes('Montar'); })()`), E(`(document.getElementById('nb628')||{}).textContent`));
  E(`document.querySelector('#nb628 [data-x628]').click()`);
  ok('fecha no ✕', E(`document.getElementById('nb628').hidden`));
  E(`window.__vila.u628.show628([{ic:'x',n:'A',d:'b',k:''}]);`); step(26);
  ok('fecha sozinha', E(`document.getElementById('nb628').hidden`));
});
