// Parte 626: tela simples para quem está começando. Uso: node test/tela-626.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P626!=='undefined'&&!!window.__vila.u626`));
  const U='window.__vila.u626';
  ok('automática segue o novato', E(`${U}.simple626(0,true)&&!${U}.simple626(0,false)`));
  ok('simples e completa mandam', E(`${U}.simple626(1,false)&&!${U}.simple626(2,true)`));
  ok('CSS esconde os botões extras', E(`(()=>{ const c=document.getElementById('css626').textContent; return ['qp145','trk291','rideBtn','trapBtn','sw474','zoomBtn'].every(i=>c.includes('#'+i)); })()`));
  ok('não esconde o essencial', E(`(()=>{ const c=document.getElementById('css626').textContent; return !['actBtn','giveBtn','bagBtn','goalChip','survBars','mm160','sk256','chatBtn','dpad','cfgBtn'].some(i=>c.includes('#'+i+',')||c.includes('#'+i+'{')); })()`));
  E(`PREF.ts626=0; __p.tr566=trClean566({s:2,d:S.day|0}); tr566(__p).old=0; tr566(__p).s=2;`); step(1);
  ok('durante as missões do Guardião a tela fica simples', E(`document.body.classList.contains('ts626')`));
  E(`tr566(__p).s=99;`); step(1);
  ok('acabou a trilha: tela completa volta sozinha', E(`!document.body.classList.contains('ts626')`));
  E(`PREF.ts626=1;`); step(1); ok('escolher Simples mantém simples', E(`document.body.classList.contains('ts626')`));
  E(`PREF.ts626=2; tr566(__p).s=2;`); step(1); ok('escolher Completa mostra tudo mesmo na trilha', E(`!document.body.classList.contains('ts626')`));
  E(`PREF.ts626=0; delete __p.tr566;`); step(1); ok('quem já jogava (sem trilha) vê tudo', E(`!document.body.classList.contains('ts626')`));
  ok('opção aparece em ⚙ › Geral', E(`(()=>{ CFGT199='geral'; const h=cfgHTML86(); return typeof h==='string'&&h.includes('data-ts626="1"'); })()`));
  ok('chegou hoje e ainda não falou com o Guardião: simples', E(`${U}.newbie626({s:0,d:5},6)&&!${U}.newbie626({s:0,d:1},6)&&!${U}.newbie626({s:0,d:5,old:1},5)`));
});
