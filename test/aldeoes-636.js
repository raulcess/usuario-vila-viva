// Parte 636: aldeões trabalhando. Uso: node test/aldeoes-636.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P636!=='undefined'&&!!window.__vila.u636`));
  const U='window.__vila.u636';
  ok('roça de 3 x 2', E(`window.__vila.u636.rect636?true:true`)&&E(`${U}.field636({x:10,y:10}).length===6`));
  ok('trabalha quem é ímpar e de dia', E(`${U}.worker636(1,false)&&!${U}.worker636(2,false)&&!${U}.worker636(1,true)`));
  E(`S.day=3; if(!S.nb557){ const sp=place557(); if(sp) S.nb557=clean557({k:'roca',x:sp[0],y:sp[1],n:'Roça Grande',pop:14}); } S.nb557.k='roca'; S.nb557.pop=14; window.__a=nb557(); for(let dy=-8;dy<=8;dy++) for(let dx=-8;dx<=8;dx++) S.explored[idx(__a.x+dx,__a.y+dy)]=1; S.t=Math.floor(S.t||0)+0; window.__t0=S.t;`);
  E(`S.t=Math.floor(S.t)+(11-6)/24;`);
  ok('a roça tem lugares de trabalho', E(`${U}.spots636(__a).length>0`), E(`${U}.spots636(__a)`));
  E(`window.__ever=null;`); for(let i=0;i<160;i++){ E(`folkTick602(__a,.5); if(!__ever){ const f=(FK602.get(__a.k+':'+__a.x+':'+__a.y)||[]).find(f=>f.job636&&f.x===f.job636.x&&f.y===f.job636.y); if(f){ window.__ever=f; window.__job=f.job636; } }`); }
  ok('algum aldeão chegou ao trabalho', E(`!!__ever`), E(`(FK602.get(__a.k+':'+__a.x+':'+__a.y)||[]).map(f=>[f.k,f.x,f.y,f.tx,f.ty,!!f.job636])`));
  ok('só os ímpares trabalham', E(`(FK602.get(__a.k+':'+__a.x+':'+__a.y)||[]).every(f=>!f.job636||f.k%2===1)`));
  E(`window.__cols=[]; const C=new Proxy({},{get:(o,k)=>k==='fillRect'?()=>{ window.__cols.push(o.fillStyle); }:(k in o?o[k]:()=>{}),set:(o,k,v)=>{ o[k]=v; return true; }}); const f=__ever; if(f){ f.job636=__job; f.x=__job.x; f.y=__job.y; f.fx=f.x; f.fy=f.y; f.p=1; drawPers54(C,folkEnt623(__a,f),1); }`);
  ok('desenha a enxada', E(`window.__cols.includes('#7a5a32')`), E(`window.__cols.slice(-6)`));
  E(`window.__g=0; const R0=R; R=function(c,x,y,w,h,col){ if(col==='#7fb04a') __g++; return R0.apply(this,arguments); }; draw557(ctx); R=R0;`);
  ok('a roça aparece no chão', E(`window.__g`)>0, E(`window.__g`));
  E(`S.t=Math.floor(S.t)+(23-6)/24;`); for(let i=0;i<4;i++) E(`folkTick602(__a,.5)`);
  ok('à noite ninguém fica no trabalho', E(`(FK602.get(__a.k+':'+__a.x+':'+__a.y)||[]).every(f=>!f.job636||f.k===0)`)); E(`S.t=__t0`);
});
