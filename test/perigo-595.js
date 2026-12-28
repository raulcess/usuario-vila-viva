// Parte 595: quem vê o bicho avisa; crianças e idosos entram. Uso: node test/perigo-595.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; S.t=Math.floor(S.t)+0.5; __p.x=__c.x-20; __p.y=__c.y; window.__TN=TRAITS.findIndex(t=>t.n==='Trabalhador');
     window.__v=S.ents.find(e=>e!==__p&&!PROF[e.prof].child&&!isGuard(e)); __v.trait=__TN; __v.age=30; __v.hp=hpMax(__v); __v.x=__c.x+8; __v.y=__c.y+2; __v.path=[]; __v.state='idle'; __v.moveP=1;
     window.__o=S.ents.find(e=>e!==__p&&e!==__v&&!PROF[e.prof].child&&!isGuard(e)); __o.age=70; __o.trait=__TN; __o.hp=hpMax(__o); __o.x=__c.x+6; __o.y=__c.y+4; __o.path=[]; __o.state='idle'; __o.moveP=1;
     window.__a=mkAnimal('urso',__v.x+5,__v.y); __a.hx=__a.x; __a.hy=__a.y; __a.hp=99; S.animals=[__a]; window.__said=[]; const ns=npcSay; npcSay=function(e,t){ __said.push(e.name+': '+t); return ns.apply(this,arguments); };`);
  ok('urso conta como perigo, javali manso não', E('__vila.u595.scary595(__a)')&&!E(`__vila.u595.scary595(mkAnimal('javali',0,0))`));
  E(`__v.sc595=0; aiStep(__v,.05,false)`); ok('quem vê o bicho avisa a vila', E('__said.some(s=>/bicho/i.test(s))'), E('__said'));
  ok('a idosa perto vai para casa', !!E('__o.fl594')&&E('__o.path.length')>0, E('[__o.fl594,__o.path.length]'));
  ok('o adulto longe do bicho não larga o trabalho', !E('__v.fl594'), E('__v.fl594'));
  E(`__said.length=0; __v.sc595=0; aiStep(__v,.05,false)`); ok('não repete o aviso logo em seguida', !E('__said.length'), E('__said'));
  E(`__a.x=__v.x+2; __v.sc595=0; __v.path=[]; aiStep(__v,.05,false)`); ok('com o bicho perto demais, o adulto se afasta', !!E('__v.fl594'), E('__v.fl594'));
  ok('versão', Number(E('VER214'))>=595);
});
