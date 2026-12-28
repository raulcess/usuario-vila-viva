// Parte 596: moradores cortam quinas, desviam de quem está parado e acham outro caminho. Uso: node test/andar-596.js <vila-viva.html>
let __got=false;
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; window.__X=__c.x+24, window.__Y=__c.y; for(let y=__Y-8;y<=__Y+8;y++) for(let x=__X-10;x<=__X+10;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(Math.abs(b.x-__X)<13&&Math.abs(b.y-__Y)<11) delete S.blds[b.id]; S.t=Math.floor(S.t)+0.5; S.animals=[]; __p.x=__c.x-20;
     window.__v=S.ents.find(e=>e!==__p&&!PROF[e.prof].child); __v.x=__X-5; __v.y=__Y-5; __v.moveP=1; __v.path=[]; __v.state='idle';`);
  const P=E(`(()=>{ const r=bfs(__v.x,__v.y,(x,y)=>x===__X+5&&y===__Y+5?{x,y}:null,9000); setPath(__v,r,{kind:'test596'}); return JSON.stringify([r.path.length,__v.path.length]); })()`);
  const [n4,n8]=JSON.parse(P); ok('o caminho corta as quinas (menos passos)', n8<n4&&n8<=11, [n4,n8]);
  ok('termina no mesmo lugar', E('JSON.stringify(__v.path[__v.path.length-1])')===E('JSON.stringify([__X+5,__Y+5])'));
  ok('passo na diagonal leva mais tempo', E(`(()=>{ const o={x:0,y:0,face:[1,0]}; stepTo(o,1,1,.36); return o.speed; })()`)>.5);
    E(`S.obj[idx(__X+1,__Y)]=O.TREE;`); ok('quina com árvore fica', E(`__vila.u596.smooth596(__X,__Y,[[__X,__Y+1],[__X+1,__Y+1]]).length`)===2&&E(`__vila.u596.smooth596(__X,__Y,[[__X+1,__Y],[__X+1,__Y+1]]).length`)===2); E(`S.obj[idx(__X+1,__Y)]=O.NONE;`);
  ok('sem árvore vira um passo', E(`__vila.u596.smooth596(__X,__Y,[[__X,__Y+1],[__X+1,__Y+1]]).length`)===1);
  // alguém parado no caminho: desvia
  E(`__v.x=__X-3; __v.y=__Y; __v.moveP=1; __v.state='go'; __v.job={kind:'test596'}; __v.path=[[__X-2,__Y],[__X-1,__Y],[__X,__Y],[__X+1,__Y]]; window.__o=__p; __o.x=__X-1; __o.y=__Y; __o.fx=__o.x; __o.fy=__o.y; __o.moveP=1; __o.path=[]; window.__pass=false;`);
  E("window.__mx=-1e9"); for(let i=0;i<70;i++){ step(.05); E(`__mx=Math.max(__mx,__v.x); if(__v.x===__o.x&&__v.y===__o.y) __pass=true; __o.x=__X-1; __o.y=__Y; __o.fx=__o.x; __o.fy=__o.y; __o.path=[]; __o.moveP=1;`); }
  ok('não atravessa quem está parado', !E('__pass'), E('[__v.x,__v.y]')); ok('e segue em frente', E('__mx')>=E('__X'), E('[__mx,__v.x,__v.y]'));
  // bloqueio novo no meio do caminho
  E(`__o.x=__c.x-20; __v.x=__X-3; __v.y=__Y+3; __v.moveP=1; __v.state='go'; __v.job={kind:'test596'}; __v.path=[[__X-2,__Y+3],[__X-1,__Y+3],[__X,__Y+3],[__X+1,__Y+3]]; S.obj[idx(__X-1,__Y+3)]=O.TREE;`);
  __got=false; step(5,()=>{ if(E('__v.x===__X+1&&__v.y===__Y+3')) __got=true; }); ok('acha outro caminho até o mesmo lugar', __got, E('[__v.x-__X,__v.y-__Y,__v.state]'));
  ok('versão', Number(E('VER214'))>=596);
});
