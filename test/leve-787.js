// Parte 787: no modo leve os moradores usam o boneco guardado. Uso: node test/leve-787.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`while(pop()<20) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); PREF.perf=2; SC787.clear(); 0`);
  ok('o modo leve está ligado',J(`liteOn()`)===true);
  // conta quantas vezes o boneco é desenhado do zero
  E(`window.__n787=0; { const d=drawPersonAt; drawPersonAt=function(){ __n787++; return d.apply(this,arguments); }; } 0`);
  const draw=`(()=>{ const c=document.createElement('canvas').getContext('2d'); const L=S.ents.filter(e=>!e.inHome&&e.state!=='sleep'&&!(e.swing>0)&&!(e.bowT>0)).slice(0,12); L.forEach(e=>{ e.moveP=1; }); window.__n787=0; L.forEach(e=>drawPers54(c,e,10)); return {n:L.length,drawn:__n787}; })()`;
  const a=J(draw), b=J(draw);
  ok('na primeira vez cada morador é desenhado',a.n>=8&&a.drawn>=a.n,a);
  ok('na segunda vez vem do boneco guardado',b.drawn===0,b);
  ok('o boneco guardado entra na conta',J(`R787.hit>=${a.n}`)===true);
  // o boneco guardado é igual ao desenhado na hora
  const px=J(`(()=>{ const e=S.ents.find(x=>!PROF[x.prof].child&&x.state!=='sleep'&&!(x.swing>0)); e.moveP=1; const mk=()=>{ const cv=document.createElement('canvas'); cv.width=cv.height=40; const c=cv.getContext('2d'); c.translate(8,12); return c; };
    const A=mk(); SC117on=false; drawPers54(A,e,10); SC117on=true; SC787.clear(); const B=mk(); drawPers54(B,e,10); const C=mk(); drawPers54(C,e,10);
    const g=c=>Array.from(c.getImageData(0,0,40,40).data); const a=g(A), b=g(B), cc=g(C); let dif=0, ink=0; for(let i=0;i<a.length;i++){ if(a[i]!==cc[i]) dif++; if(a[i]) ink++; } return {dif,same:a.join()===b.join(),ink}; })()`);
  ok('o boneco guardado fica igual ao desenhado na hora',px.dif===0&&px.same,px);
  // quem dorme, balança ou mira não vai para a memória
  ok('quem balança a ferramenta é desenhado na hora',J(`(()=>{ const e=S.ents.find(x=>!PROF[x.prof].child); const c=document.createElement('canvas').getContext('2d'); e.swing=.2; __n787=0; drawPers54(c,e,10); drawPers54(c,e,10); e.swing=0; return __n787; })()`)===2);
  // limpar os bonecos do modo normal limpa também os do modo leve
  ok('o barbeiro e a aparência nova limpam os bonecos do modo leve',J(`(()=>{ const n=SC787.size; SC117.clear(); return n>0&&SC787.size===0; })()`)===true);
  ok('a memória não passa do limite',J(`(()=>{ const cv=document.createElement('canvas'); cv.width=cv.height=4; for(let i=0;i<800;i++) put787('t'+i,cv); return SC787.size<=K787.max; })()`)===true);
  ok('no modo normal nada muda',J(`(()=>{ PREF.perf=1; SC787.clear(); const c=document.createElement('canvas').getContext('2d'); const e=S.ents.find(x=>!PROF[x.prof].child); e.moveP=1; drawPers54(c,e,10); return SC787.size===0; })()`)===true);
  E(`PREF.perf=0; 0`);
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); E(`render(performance.now()/1000)`); }catch(e){ err=String(e); break; } } ok('o jogo anda e desenha sem erro',!err,err);
});
