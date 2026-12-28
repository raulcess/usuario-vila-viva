// Parte 600: guarda esquiva, recua para se curar e luta em dupla. Uso: node test/guarda-600.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; S.t=Math.floor(S.t)+0.5; __p.x=__c.x-25; S.animals=[]; window.__G=S.ents.filter(e=>e!==__p&&!PROF[e.prof].child).slice(0,2); __G.forEach(g=>{ g.prof='guarda'; g.hp=hpMax(g); g.path=[]; g.moveP=1; g.state='idle'; });
     window.__g=__G[0]; window.__h=__G[1]; window.__X=__c.x+8; window.__Y=__c.y+8; for(let y=__Y-4;y<=__Y+4;y++) for(let x=__X-6;x<=__X+6;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(Math.abs(b.x-__X)<9&&Math.abs(b.y-__Y)<7) delete S.blds[b.id];
     __g.x=__X; __g.y=__Y; window.__a=mkAnimal('urso',__X+1,__Y); __a.hx=__a.x; __a.hy=__a.y; __a.hp=999; S.animals=[__a]; animalGrid=new Map(); animalGrid.set(idx(__a.x,__a.y),__a);`);
  E(`__a.wu246={at:performance.now()+500,t:__g.id}; guardStep(__g,.05);`); ok('guarda esquiva do golpe avisado', E('Math.abs(__g.x-__a.x)+Math.abs(__g.y-__a.y)')===2, E('[__g.x-__X,__g.y-__Y]'));
  E(`__a.wu246=null; __g.x=__X; __g.y=__Y; __g.moveP=1; __h.x=__X-8; __h.y=__Y; __h.gt594=null; __a.pr600=0; guardStep(__g,.05);`); ok('chama o colega', !!E('__h.gt594'), E('__h.gt594'));
  // dupla por lados opostos
  E(`__h.x=__X+1; __h.y=__Y-1; __h.moveP=1; __g.x=__X-1; __g.y=__Y; __g.moveP=1; __a.x=__X+1; __a.y=__Y; animalGrid=new Map(); animalGrid.set(idx(__a.x,__a.y),__a); __g.dg600=1e15;`);
  for(let i=0;i<10;i++){ E('__g.moveP=1; guardStep(__g,.05)'); }
  ok('dois guardas atacam por lados diferentes', E('Math.abs(__g.x-__a.x)+Math.abs(__g.y-__a.y)===1&&!(__g.x===__h.x&&__g.y===__h.y)'), E('[__g.x-__X,__g.y-__Y]'));
  // recuar
  E(`__g.x=__X; __g.y=__Y; __g.moveP=1; __g.path=[]; __g.hp=hpMax(__g)*.2;`); guard: { E('guardStep(__g,.05)'); } ok('com pouca vida recua', E('__g.rt600')===1);
  for(let i=0;i<300;i++){ E('__g.moveP=1; guardStep(__g,.1)'); } ok('chega perto da fogueira e se recupera', E('Math.hypot(__g.x-S.center.x,__g.y-S.center.y)')<=3&&E('hpOf(__g)/hpMax(__g)')>.5, E('[Math.hypot(__g.x-S.center.x,__g.y-S.center.y),hpOf(__g)/hpMax(__g)]'));
  ok('versão', Number(E('VER214'))>=600);
});
