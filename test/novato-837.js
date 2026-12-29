// Parte 837: a trilha do novato não trava e a missão 3 tem bicho no dia 1. Uso: node test/novato-837.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u837', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('parte carregada',J(`!!${V}&&window.__vila.u566.talk566===talk566`));
  // fala de entrega aberta, com o começo da próxima missão esperando
  E(`window.__cb=0; SC404['g566_fim837']={t:'O Guardião',l:[['guardiao','Isso! Você sabe se defender.'],['guardiao','Você ganhou: 3 carnes.']]}; dlgOpen404('g566_fim837'); G566.dlg={id:'g566_fim837',cb:()=>{ __cb++; }}; 0`);
  ok('uma fala nova não troca a fala de entrega',J(`(()=>{ talk566('dica620',['Agora chame um morador.']); return DLG404&&DLG404.id==='g566_fim837'&&G566.dlg.id==='g566_fim837'&&typeof G566.dlg.cb==='function'; })()`));
  ok('Espaço perto do Guardião com a fala aberta não abre outra',J(`(()=>{ const r=talk620(me()); return r===true&&DLG404.id==='g566_fim837'; })()`));
  E(`dlgClose404(); 0`); step(.1);
  ok('fechando a fala de entrega, o começo da próxima missão roda',J(`__cb===1`),J('__cb'));
  step(1.5);
  ok('depois a fala que esperou aparece',J(`!!DLG404&&DLG404.id==='g566_dica620'`),J('DLG404&&DLG404.id'));
  E(`dlgClose404(); G566.dlg=null; 0`);
  // missão 3 sem bicho por perto
  E(`window.__p=me(); __p.tr566=trClean566({s:3,d:S.day|0}); window.__T=tr566(__p); __T.old=0; __T.pul=0; __T.s=3; __T.ch='espada'; __T.c={golpe:0,abate:0}; S.inside=null; DG=null; role='solo';
     S.animals=S.animals.filter(a=>Math.hypot(a.x-__p.x,a.y-__p.y)>=25||!MON[a.kind]); 0`);
  ok('missão 3 sem bicho: aparecem slimes de treino perto',J(`(()=>{ ${V}.tick837(); const L=S.animals.filter(a=>a.tr837); return L.length===2&&L.every(a=>a.kind==='slime'&&Math.hypot(a.x-__p.x,a.y-__p.y)<=12&&walk(Math.round(a.x),Math.round(a.y))); })()`),J(`S.animals.filter(a=>a.tr837).map(a=>[a.x,a.y])`));
  ok('com bicho por perto não aparecem mais',J(`(()=>{ ${V}.tick837(); return S.animals.filter(a=>a.tr837).length===2; })()`));
  ok('a seta da missão aponta um deles',J(`!!window.__vila.u566.M566[3].arrow(__p)`));
  ok('no máximo 4 por novato',J(`(()=>{ for(let i=0;i<5;i++){ S.animals=S.animals.filter(a=>!a.tr837); ${V}.tick837(); } return __T.sp837===4; })()`),J('__T.sp837'));
  ok('quem já venceu um bicho não ganha slimes',J(`(()=>{ S.animals=S.animals.filter(a=>!a.tr837); __T.sp837=0; __T.c.abate=1; ${V}.tick837(); return !S.animals.some(a=>a.tr837); })()`));
  ok('convidado não cria bichos',J(`(()=>{ __T.c.abate=0; role='guest'; ${V}.tick837(); role='solo'; return !S.animals.some(a=>a.tr837); })()`));
  ok('lugar do slime fica entre 6 e 11 casas',J(`(()=>{ for(let i=0;i<30;i++){ const s=${V}.spot837(50,50,()=>true); const d=Math.hypot(s.x-50,s.y-50); if(d<5.4||d>11.8) return false; } return true; })()`));
  E(`__p.tr566=null; 0`);
});
