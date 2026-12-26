// Parte 638: skills que se veem. Uso: node test/skills-638.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P638!=='undefined'&&!!window.__vila.u638`));
  const U='window.__vila.u638';
  ok('todas as 11 famílias com alcance e cor', E(`Object.keys(FAM254).every(k=>${U}.K638.r[k]&&${U}.K638.col[k])`), E(`Object.keys(FAM254)`));
  ok('alcance da cura é 2,5', E(`${U}.rad638('curandeiro',0)`)===2.5);
  ok('textos corrigidos', /25%/.test(E(`FAM254.cacador.sk[1][1]`))&&/fôlego/.test(E(`FAM254.desbravador.sk[0][1]`)));
  E(`window.__q=S.ents.find(e=>e!==__p&&!PROF[e.prof].child&&!e.inHome); __q.x=__p.x+1; __q.y=__p.y; __q.state='idle'; ${U}.FX.length=0; ${U}.MK.length=0; ${U}.add638(__p,'curandeiro',0);`);
  ok('onda criada', E(`${U}.FX.length===1&&${U}.FX[0].r===2.5`));
  ok('quem foi curado ganha o ícone', E(`${U}.MK.some(m=>m.e===__q&&m.ic==='✚')`));
  E(`__p.prof='curandeiro'; window.__ok=skUse256(0);`);
  ok('usar a skill de verdade abre a onda', E(`!__ok||${U}.FX.length>=2`), E(`[__ok,${U}.FX.length]`));
  E(`SK257.passo=performance.now()+3000; window.__n=0; const C=new Proxy({},{get:(o,k)=>k==='ellipse'||k==='fillRect'||k==='fillText'?()=>{ window.__n++; }:(k in o?o[k]:()=>{}),set:(o,k,v)=>{ o[k]=v; return true; }}); drawDanger206(C);`);
  ok('desenha onda, ícone e poeira', E(`window.__n`)>=3, E(`window.__n`));
  step(2); E(`drawDanger206(new Proxy({},{get:(o,k)=>(k in o?o[k]:()=>{}),set:(o,k,v)=>{ o[k]=v; return true; }}))`);
  ok('tudo some depois', E(`${U}.FX.length===0&&${U}.MK.length===0`));
});
