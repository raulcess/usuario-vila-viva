// Parte 602: aldeões com rotina e bichos que não atravessam parede. Uso: node test/vizinhos-602.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('a roda girando foi trocada', E(`String(draw557).includes('folk602')`));
  E(`window.__c=S.center; window.__a={k:'pesca',x:__c.x+30,y:__c.y,pop:16,n:'Aldeia teste',h:null}; for(let y=__a.y-8;y<=__a.y+8;y++) for(let x=__a.x-8;x<=__a.x+8;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } S.t=Math.floor(S.t)+0.4;`);
  E(`window.__L=__vila.u602.folkTick602(__a,.05); window.__p0=__L.map(f=>f.x+','+f.y).join(';'); for(let i=0;i<200;i++) __vila.u602.folkTick602(__a,.05);`);
  ok('aldeões andam pela aldeia', E(`__L.map(f=>f.x+','+f.y).join(';')`)!==E('__p0'));
  ok('ninguém dentro de cabana', E(`(()=>{ const H=huts557(__a); return __L.every(f=>!(walk(f.x,f.y)===false&&!f.in)); })()`));
  E(`S.t=Math.floor(S.t)+(22-6)/24; for(let i=0;i<600;i++) __vila.u602.folkTick602(__a,.05);`); ok('de noite entram em casa e um fica de vigia', E('__L.filter(f=>f.in).length')>=1&&E('__L.filter(f=>!f.in).length')<=2, E('__L.map(f=>f.in)'));
  // bicho de estimação: não atravessa parede
  E(`S.t=Math.floor(S.t)+0.4; __p.pet={k:'cao',n:'Bidu',lc:10}; window.__X=__c.x+20, window.__Y=__c.y+10; for(let y=__Y-4;y<=__Y+4;y++) for(let x=__X-4;x<=__X+4;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(Math.abs(b.x-__X)<7&&Math.abs(b.y-__Y)<7) delete S.blds[b.id]; __p.x=__X; __p.y=__Y; __p.fx=__X; __p.fy=__Y; __p.moveP=1; __p.face=[1,0];`);
  for(let k=0;k<20;k++) E(`petFrame(${(k*0.05).toFixed(2)}+10)`);
  E(`for(let y=__Y-3;y<=__Y+3;y++) S.obj[idx(__X+1,y)]=O.TREE; window.__bad=0; for(let k=0;k<6;k++){ __p.x=__X+2+ (k>2?1:0); __p.y=__Y+ (k<3?-4+0:0); }`);
  let bad=0; for(let k=0;k<60;k++){ E(`petFrame(${(11+k*0.05).toFixed(2)}); const f=FOL.get(__p.id+':pet'); if(f&&S.obj[idx(Math.round(f.x),Math.round(f.y))]===O.TREE) __bad++;`); }
  ok('o cão não fica dentro da árvore', E('__bad')===0, E('__bad'));
  // esconde atrás do dono quando aparece bicho
  E(`for(let y=__Y-3;y<=__Y+3;y++) S.obj[idx(__X+1,y)]=O.NONE; __p.x=__X; __p.y=__Y; window.__m=mkAnimal('urso',__X+3,__Y); __m.angry=5; S.animals=[__m];`);
  for(let k=0;k<30;k++) E(`petFrame(${(20+k*0.05).toFixed(2)})`); ok('com bicho perto, o cão se esconde atrás do dono', E(`FOL.get(__p.id+':pet').x`)<E('__X')+.3&&E(`!!FOL.get(__p.id+':pet').sc602`), E(`[FOL.get(__p.id+':pet').x-__X,FOL.get(__p.id+':pet').sc602]`));
  ok('versão', Number(E('VER214'))>=602);
});
