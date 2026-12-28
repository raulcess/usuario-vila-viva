// Parte 594: morador mordido foge e grita, guarda vem, Corajoso enfrenta. Uso: node test/reagir-594.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; S.t=Math.floor(S.t)+0.5; __p.x=__c.x-20; __p.y=__c.y; window.__TC=TRAITS.findIndex(t=>t.n==='Corajoso'); window.__TN=TRAITS.findIndex(t=>t.n==='Trabalhador');
     window.__v=S.ents.find(e=>e!==__p&&!PROF[e.prof].child&&!isGuard(e)); __v.trait=__TN; __v.hp=hpMax(__v); __v.x=__c.x+6; __v.y=__c.y+3; __v.path=[]; __v.state='idle'; __v.moveP=1;
     window.__g=S.ents.find(e=>e!==__p&&e!==__v&&!PROF[e.prof].child); __g.prof='guarda'; __g.x=__c.x-4; __g.y=__c.y; __g.path=[]; __g.state='idle'; __g.moveP=1;
     window.__a=mkAnimal('javali',__v.x+1,__v.y); __a.hx=__a.x; __a.hy=__a.y; __a.hp=99; S.animals=[__a];`);
  E('biteEnt(__a,__v)'); ok('morador mordido marca o susto', !!E('__v.fl594'), E('__v.fl594'));
  ok('para o que fazia e sai correndo', E('__v.path.length')>0, E('[__v.state,__v.path.length]'));
  ok('o grito chama o guarda', !!E('__g.gt594'), E('isGuard(__g)'));
  const d0=E('Math.hypot(__v.x-__a.x,__v.y-__a.y)'); step(2); ok('foge do bicho', E('Math.hypot(__v.x-__a.x,__v.y-__a.y)')>d0, [d0,E('[__v.x,__v.y,__a.x,__a.y]')]);
  // Corajoso
  E(`__v.trait=__TC; __v.fl594=null; __v.hp=hpMax(__v); __v.path=[]; __v.state='idle'; __a.x=__v.x+1; __a.y=__v.y; __a.moveP=1; __a.hp=99; S.al594=null;`);
  E('biteEnt(__a,__v)'); ok('o Corajoso enfrenta', !!E('__v.br594')&&!E('__v.fl594'), E('[__v.br594,__v.fl594]'));
  const h0=E('__a.hp'); step(3,()=>E('__v.hp=hpMax(__v)')); ok('e bate no bicho', E('__a.hp')<h0, [h0,E('__a.hp')]);
  E(`__v.hp=1; __a.x=__v.x+1; __a.y=__v.y;`); step(1); ok('com pouca vida o Corajoso desiste e foge', !E('__v.br594'), E('[__v.br594,__v.fl594&&1]'));
  ok('versão', Number(E('VER214'))>=594);
});
