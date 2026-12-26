// Parte 635: cada povo vizinho com a sua cara. Uso: node test/povos-635.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P635!=='undefined'&&!!window.__vila.u635`));
  const U='window.__vila.u635';
  ok('telhado por povo', E(`${U}.roof635('pesca')===1&&${U}.roof635('mina')===3&&${U}.roof635('roca')===2&&${U}.roof635('x')===0`));
  ok('chapéu por povo', E(`${U}.hat635('pesca').length&&${U}.hat635('mina').length&&${U}.hat635('roca').length&&!${U}.hat635('x').length`));
  ok('cabana ganha o telhado do povo', E(`hutB623({k:'mina'},1,1,0).v===3`));
  ok('aldeão sabe o povo', E(`folkEnt623({k:'roca',x:3,y:3},{k:1,x:1,y:1,fx:1,fy:1,p:1}).k635==='roca'`));
  E(`window.__cols=[]; const C=new Proxy({},{get:(o,k)=>k==='fillRect'?()=>{ window.__cols.push(o.fillStyle); }:(k in o?o[k]:()=>{}),set:(o,k,v)=>{ o[k]=v; return true; }}); drawPers54(C,folkEnt623({k:'mina',x:3,y:3},{k:2,x:1,y:1,fx:1,fy:1,p:1}),1);`);
  ok('desenha o capacete do mineiro', E(`window.__cols.includes('#e2b21a')`), E(`window.__cols.slice(-5)`));
  E(`S.day=3; if(!S.nb557){ const sp=place557(); if(sp) S.nb557=clean557({k:'pesca',x:sp[0],y:sp[1],n:'Porto Azul',pop:12}); } const a=nb557(); if(a) for(let dy=-6;dy<=6;dy++) for(let dx=-6;dx<=6;dx++) S.explored[idx(a.x+dx,a.y+dy)]=1; window.__v=[]; const b0=drawBldBody56; drawBldBody56=function(c,b){ if(b&&b.nb623) __v.push(b.v); return b0.apply(this,arguments); }; draw557(ctx);`);
  ok('aldeia desenha as cabanas com telhado do povo', E(`window.__v.length>0&&window.__v.every(v=>v===${U}.roof635(nb557().k))`), E(`[window.__v,nb557()&&nb557().k]`));
});
