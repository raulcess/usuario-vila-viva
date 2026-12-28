// Parte 597: cada morador com seu horário de dormir e acordar. Uso: node test/relogio-597.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__U=__vila.u597; window.__A=S.ents.filter(e=>!PROF[e.prof].child&&e!==__p).slice(0,20); __A.forEach(e=>{ e.age=30; e.trait=0; });`);
  const C=E('JSON.stringify(__A.map(e=>__U.clock597(e)))'); const L=JSON.parse(C);
  ok('horários diferentes entre os moradores', new Set(L.map(x=>x.join())).size>=4, L.slice(0,6));
  ok('há quem durma cedo e quem fique até tarde', Math.min(...L.map(x=>x[0]))<19.6&&Math.max(...L.map(x=>x[0]))>21.5, [Math.min(...L.map(x=>x[0])),Math.max(...L.map(x=>x[0]))]);
  ok('às 21h uns estão na hora de dormir e outros não', E('(()=>{ const a=__A.filter(e=>__U.night597(e,21)).length; return a>0&&a<__A.length; })()'));
  ok('idoso dorme mais cedo', E(`(()=>{ const e=__A[0]; const [s1]=__U.clock597(e); e.age=70; const [s2]=__U.clock597(e); e.age=30; return s2<=Math.min(s1,19.25); })()`));
  ok('quem passou a noite acordado acorda mais tarde', E(`(()=>{ const e=__A[1]; const [,w1]=__U.clock597(e); e.aw597=S.t; const [,w2]=__U.clock597(e); e.aw597=null; return w2>w1; })()`));
  // na prática: às 21h, o notívago não vai para casa
  E(`window.__o=__A.find(e=>__U.clock597(e)[0]>21.5); window.__m=__A.find(e=>__U.clock597(e)[0]<20); S.t=Math.floor(S.t)+(21-6)/24; [__o,__m].forEach(e=>{ e.state='idle'; e.timer=5; e.path=[]; e.job=null; e.moveP=1; e.nb51=-1; });`);
  E('aiStep(__o,.05,true); aiStep(__m,.05,true);');
  ok('às 21h o notívago segue acordado e o madrugador vai dormir', !(E('__o.job&&__o.job.kind')==='home')&&(E('__m.job&&__m.job.kind')==='home'||E('__m.nb51')===E('Math.floor(S.t)')), E('[__o.job&&__o.job.kind,__m.job&&__m.job.kind,__m.nb51]'));
  ok('ficha mostra o horário', /Costuma dormir às/.test(E('famHTML(__o)')));
  ok('versão', Number(E('VER214'))>=597);
});
