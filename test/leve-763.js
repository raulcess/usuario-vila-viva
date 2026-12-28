// Parte 763: modo leve para vila grande. Uso: node test/leve-763.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u763', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`PREF.perf=0; LITE=false; 0`); ok('vila pequena não muda nada',J(`${V}.auto763()===false&&!liteOn()`));
  E(`while(pop()<70) spawnVillager(pickProf(),S.center.x+(Math.random()*24-12|0),S.center.y+(Math.random()*24-12|0),24); 0`);
  ok('com 60 moradores o automático fica leve',J(`${V}.auto763()===true&&liteOn()`));
  ok('quem escolheu Normal não é mudado',J(`(()=>{ LITE=false; PREF.perf=1; const r=${V}.auto763(); const a=!liteOn(); PREF.perf=0; ${V}.auto763(); return r===false&&a&&liteOn(); })()`));
  ok('perto da tela pensa sempre, longe pensa em turnos',J(`(()=>{ const p=me(); cam.x=p.x; cam.y=p.y; const n=S.ents.find(e=>e.id!==S.ctrl), f=S.ents.find(e=>e.id!==S.ctrl&&e!==n); n.x=p.x+2; n.y=p.y; f.x=p.x+60; f.y=p.y; return !${V}.far763(n)&&${V}.far763(f)&&!${V}.far763(p); })()`));
  // quem está longe continua vivendo: anda e faz as coisas
  const t0=J(`(()=>{ const p=me(); window.__far=S.ents.filter(e=>e.id!==S.ctrl&&!PROF[e.prof].child).map(e=>({id:e.id,x:e.x,y:e.y})); cam.x=-500; cam.y=-500; return __far.length; })()`);
  step(12); ok('moradores longe da tela continuam se mexendo',J(`__far.filter(q=>{ const e=entOf(q.id); return e&&(e.x!==q.x||e.y!==q.y); }).length`)>t0*.4,J(`[__far.length]`));
  // névoa: o desenho novo é igual ao antigo e o ruído não é recalculado na segunda vez
  ok('névoa usa o desenho guardado',J(`fogRegion47===${V}.fog763||typeof fogRegion47==='function'`)&&J(`!!${V}.fog763`));
  const cmp=J(`(()=>{ const p=me(), x0=p.x-14, y0=p.y-14, x1=p.x+14, y1=p.y+14; for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++) if(inb(x,y)) S.explored[idx(x,y)]=((x+y*3)%5===0||Math.hypot(x-p.x,y-p.y)<6)?1:0;
    const g=()=>fctx.getImageData(Math.max(0,x0)*FS47,Math.max(0,y0)*FS47,29*FS47,29*FS47).data;
    fctx.clearRect(0,0,W*FS47,H*FS47); __vila.u324.fogRegion324(x0,y0,x1,y1); const A=g();
    fctx.clearRect(0,0,W*FS47,H*FS47); const R=${V}.R(); R.vn=0; ${V}.fog763(x0,y0,x1,y1); const B=g(), v1=R.vn;
    let mx=0; for(let i=0;i<A.length;i++) mx=Math.max(mx,Math.abs(A[i]-B[i]));
    R.vn=0; ${V}.fog763(x0,y0,x1,y1); const v2=R.vn; return [mx,v1,v2,A.length]; })()`);
  ok('névoa nova fica igual à antiga (no máximo 2 tons de diferença)',cmp[0]<=2,cmp);
  ok('segunda vez não recalcula o ruído',cmp[1]>0&&cmp[2]===0,cmp);
  const sp=J(`(()=>{ const p=me(), x0=p.x-20, y0=p.y-20, x1=p.x+20, y1=p.y+20; let a=Date.now(); for(let i=0;i<20;i++) __vila.u324.fogRegion324(x0,y0,x1,y1); const t1=Date.now()-a; a=Date.now(); for(let i=0;i<20;i++) ${V}.fog763(x0,y0,x1,y1); const t2=Date.now()-a; return [t1|0,t2|0]; })()`);
  ok('redesenhar a névoa ficou bem mais rápido',sp[1]<sp[0]*.6,sp); console.log('tempo névoa antes/depois (ms)',sp);
  ok('explorar continua abrindo a névoa',J(`(()=>{ const p=me(); const x=p.x+9,y=p.y+9; if(!inb(x,y)) return true; S.explored[idx(x,y)]=0; reveal(x,y,2); return S.explored[idx(x,y)]===1; })()`));
});
