// Parte 598: fome, cansaço e humor de cada morador. Uso: node test/humor-598.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__U=__vila.u598; S.t=Math.floor(S.t)+(9-6)/24; S.animals=[]; __p.x=S.center.x-25; window.__v=S.ents.find(e=>e!==__p&&!PROF[e.prof].child); __v.state='idle'; __v.timer=0; __v.path=[]; __v.moveP=1; __v.carry={type:null,n:0};`);
  E('__U.need598(__v); __v.fo598=90; __v.en598=90;'); step(20); ok('a fome e o cansaço sobem com o tempo', E('__v.fo598')<90&&E('__v.en598')<90, E('[__v.fo598,__v.en598]'));
  E(`__v.fo598=30; __v.state='idle'; __v.timer=0; __v.path=[]; __v.job=null; __v.moveP=1; __v.carry={type:null,n:0}; aiStep(__v,.05,false);`);
  ok('com fome vai comer', E('__v.job&&__v.job.kind')==='eat598', E('__v.job'));
  let ate=false; for(let i=0;i<60&&!ate;i++){ step(.5); ate=E('__v.fo598')>80; } ok('chega e come', ate, E('[__v.fo598,__v.job&&__v.job.kind,__v.path.length]'));
  ok('trabalha mais devagar com fome', E(`(()=>{ __v.fo598=90; const a=workTime(__v,1); __v.fo598=5; const b=workTime(__v,1); __v.fo598=90; return b>a; })()`));
  ok('exausto vai dormir mais cedo', E(`(()=>{ __v.en598=10; const r=night597(__v,18); __v.en598=90; return r&&!night597(__v,18); })()`));
  ok('humor muda com fome e cansaço', E(`(()=>{ __v.fo598=90; __v.en598=90; const a=__U.mood598(__v); __v.fo598=5; __v.en598=5; const b=__U.mood598(__v); __v.fo598=90; __v.en598=90; return a>b&&__U.moodTxt598(b)==='triste'; })()`));
  ok('ficha mostra fome, energia e humor', /Fome: .* Energia: .* Humor: /.test(E('famHTML(__v)')));
  ok('reclama de fome', E(`(()=>{ __v.fo598=5; const r=Math.random; Math.random=()=>0.1; const t=npcLine163(__v); Math.random=r; __v.fo598=90; return /fome|barriga|pão/.test(t); })()`));
  ok('versão', Number(E('VER214'))>=598);
});
