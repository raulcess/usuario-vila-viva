// Parte 623: aldeia vizinha com casas e gente iguais às da vila. Uso: node test/aldeia-623.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P623!=='undefined'&&!!window.__vila.u623`));
  E(`S.day=3; if(!S.nb557){ const sp=place557(); if(sp){ S.nb557=clean557?clean557({k:'pesca',x:sp[0],y:sp[1],n:'Porto Azul',pop:12}):null; } } window.__a=nb557(); if(__a){ __a.pop=12; for(let dy=-6;dy<=6;dy++) for(let dx=-6;dx<=6;dx++) S.explored[idx(__a.x+dx,__a.y+dy)]=1; }`);
  ok('aldeia existe', E(`!!__a`), E(`S.nb557`));
  E(`window.__calls={casa:0,pers:0}; const b0=drawBldBody56; drawBldBody56=function(c,b){ if(b&&b.nb623) __calls.casa++; return b0.apply(this,arguments); }; const p0=drawPers54; drawPers54=function(c,e,t){ if(e&&e.nb623) __calls.pers++; return p0.apply(this,arguments); };
     window.__rect=0; const R0=R; R=function(c,x,y,w,h,col){ if(w===26&&h===18) __rect++; return R0.apply(this,arguments); };`);
  step(3); E(`for(let i=0;i<20;i++) draw557(ctx);`);
  ok('cabanas desenhadas como casas da vila', E(`__calls.casa`)>=20, E(`__calls`));
  ok('aldeões desenhados como moradores', E(`__calls.pers`)>0, E(`__calls`));
  ok('o desenho novo não falhou (sem volta ao antigo)', !E(`draw557.w623`), E(`draw557.w623`));
  ok('o mesmo aldeão tem sempre a mesma cara', E(`(()=>{ const f={k:2,x:1,y:1,fx:1,fy:1,p:1}; const a=folkEnt623(__a,f), b=folkEnt623(__a,f); return a===b&&!!a.skin&&!!a.hair&&!!PROF[a.prof]; })()`));
  ok('ofício pela aldeia', E(`folkEnt623({k:'mina',x:1,y:1},{k:0,x:1,y:1,fx:1,fy:1,p:1}).prof`)==='mineiro');
  ok('virar para onde anda', JSON.stringify(E(`folkEnt623(__a,{k:3,x:5,y:1,fx:4,fy:1,p:.5}).face`))==='[1,0]');
  ok('cabanas não entram na lista de prédios', E(`!blds().some(b=>b.nb623)`));
});
