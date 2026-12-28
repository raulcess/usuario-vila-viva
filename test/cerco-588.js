// Parte 588: bichos cercam em vez de fazer fila; sem caminho, desistem. Uso: node test/cerco-588.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; window.__X=__c.x+24, window.__Y=__c.y; for(let y=__Y-8;y<=__Y+8;y++) for(let x=__X-10;x<=__X+10;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(Math.abs(b.x-__X)<13&&Math.abs(b.y-__Y)<11) delete S.blds[b.id]; S.t=Math.floor(S.t)+0.5;
     __p.x=__X; __p.y=__Y; __p.fx=__X; __p.fy=__Y; __p.moveP=1; __p.hp=1e6; S.animals=[]; for(let k=0;k<3;k++){ const a=mkAnimal('urso',__X+4+k,__Y); a.hx=a.x; a.hy=a.y; a.mode='wild'; a.hp=999; a.angry=60; S.animals.push(a); } window.__A=S.animals;`);
  let adj=0; step(7,i=>{ if(i%5===0) E(`__p.x=__X; __p.y=__Y; __p.hp=1e6; S.animals.forEach(a=>a.angry=60)`); if(i>60) adj=Math.max(adj,E('__A.filter(a=>Math.abs(a.x-__p.x)+Math.abs(a.y-__p.y)===1).length')); });
  ok('três ursos cercam a pessoa por lados diferentes', adj>=3, E('__A.map(a=>[a.x-__p.x,a.y-__p.y])'));
  ok('cada um num lugar', new Set(E('__A.map(a=>a.x+","+a.y)')).size===3);
  // rio sem passagem entre o bicho e a pessoa
  E(`for(let y=0;y<H;y++){ S.ground[idx(__X+3,y)]=G.WATER; } S.animals=[]; window.__b=mkAnimal('urso',__X+5,__Y); __b.hx=__b.x; __b.hy=__b.y; __b.mode='wild'; __b.hp=999; __b.angry=6; S.animals=[__b]; window.__bf=0; const b0=bfs; bfs=function(){ __bf++; return b0.apply(this,arguments); };`);
  step(3); ok('do outro lado do rio, o urso desiste', E('!!(__b.gu588&&__b.gu588>performance.now())')||E('__b.tgt')==null, E('[__b.tgt,__b.gu588,__b.f588]'));
  ok('e a busca não roda a cada quadro', E('__bf')<25, E('__bf'));
  ok('versão', Number(E('VER214'))>=588);
});
