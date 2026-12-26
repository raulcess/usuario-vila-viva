// Parte 633: o Guardião no minimapa e na borda da tela. Uso: node test/guardiao-mapa-633.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P633!=='undefined'&&!!window.__vila.u633`));
  const U='window.__vila.u633';
  ok('dentro da tela: sem seta', E(`${U}.edge633(0,0,3,2,10,6,1)===null`));
  ok('fora: seta na borda', E(`(()=>{ const e=${U}.edge633(0,0,30,0,10,6,1); return !!e&&Math.abs(e.x-9)<1e-9&&e.y===0&&Math.round(e.d)===30; })()`));
  E(`window.__done=false; trProg566=p=>({v:__done?1:0,n:1}); __p.tr566=trClean566({s:1,d:S.day|0}); tr566(__p).old=0; tr566(__p).s=1;`);
  ok('durante a missão: nada', E(`${U}.want633()===null`));
  E(`__done=true;`);
  ok('missão cumprida: aponta para o Guardião', E(`(()=>{ const w=${U}.want633(), h=home566(); return !!w&&Math.abs(w.x-(h[0]-.5))<=1; })()`));
  ok('minimapa usa o Guardião como objetivo', E(`(()=>{ const g=goalPick(__p); const t=goalTarget(g); const w=${U}.want633(); return !!t&&t.x===w.x&&t.y===w.y; })()`), E(`[goalPick(__p),goalTarget(goalPick(__p))]`));
  E(`__p.x=Math.min(W-3,home566()[0]+40|0); __p.y=home566()[1]|0; cam.x=__p.x+.5; cam.y=__p.y+.5; window.__n=0; const C=new Proxy({},{get:(o,k)=>k==='fillText'?()=>{ window.__n++; }:(k in o?o[k]:()=>{}),set:(o,k,v)=>{ o[k]=v; return true; }}); drawDanger206(C);`);
  ok('longe: seta na beirada com a distância', E(`window.__n`)>=1, E(`window.__n`));
});
