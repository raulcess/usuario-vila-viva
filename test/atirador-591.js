// Parte 591: atiradores recuam e procuram linha livre. Uso: node test/atirador-591.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; window.__X=__c.x+24, window.__Y=__c.y; for(let y=__Y-8;y<=__Y+8;y++) for(let x=__X-10;x<=__X+10;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(Math.abs(b.x-__X)<13&&Math.abs(b.y-__Y)<11) delete S.blds[b.id]; S.t=Math.floor(S.t)+0.9;
     __p.x=__X; __p.y=__Y; __p.fx=__X; __p.fy=__Y; __p.moveP=1; __p.hp=1e6; window.__a=mkAnimal('arqueiro',__X+1,__Y); __a.hx=__a.x; __a.hy=__a.y; __a.mode='wild'; __a.hp=99; __a.angry=30; S.animals=[__a];`);
  const kind=E('MON.arqueiro&&MON.arqueiro.rng'); ok('arqueiro existe e atira', kind>1, kind);
  step(.1); step(2.5,i=>{ if(i%4===0) E('__p.x=__X; __p.y=__Y; __p.hp=1e6; __a.angry=30;'); });
  const d=E('Math.abs(__a.x-__p.x)+Math.abs(__a.y-__p.y)'); ok('o arqueiro colado recua para atirar', d>=2, [d,E('[__a.x,__a.y]')]);
  // linha bloqueada por árvore: anda de lado
  E(`__a.x=__X+3; __a.y=__Y; __a.fx=__a.x; __a.fy=__a.y; __a.moveP=1; __a.kt591=0; S.obj[idx(__X+2,__Y)]=O.TREE; S.obj[idx(__X+1,__Y)]=O.TREE;`);
  ok('linha bloqueada pela árvore', !E('clear62(__a,__p)'));
  step(1.5,i=>{ E('__p.x=__X; __p.y=__Y; __p.hp=1e6; __a.angry=30;'); }); ok('anda até ter linha livre', E('clear62(__a,__p)'), E('[__a.x,__a.y]'));
  ok('versão', Number(E('VER214'))>=591);
});
