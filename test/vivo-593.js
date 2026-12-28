// Parte 593: fuga para perto de um parente, revide no guarda, caça de cervo e medo do fogo. Uso: node test/vivo-593.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; window.__X=__c.x+26, window.__Y=__c.y; for(let y=__Y-8;y<=__Y+8;y++) for(let x=__X-12;x<=__X+12;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(Math.abs(b.x-__X)<15&&Math.abs(b.y-__Y)<11) delete S.blds[b.id]; S.t=Math.floor(S.t)+0.5;
     __p.x=__c.x; __p.y=__c.y+2; __p.fx=__p.x; __p.fy=__p.y; __p.moveP=1;`);
  // fuga para o parente
  E(`window.__a=mkAnimal('javali',__X,__Y); window.__b=mkAnimal('javali',__X+9,__Y); [__a,__b].forEach(a=>{ a.hx=a.x; a.hy=a.y; a.mode='wild'; }); __a.hp=1; __a.fl500=performance.now()+4000; __a.mem589={id:__p.id,until:performance.now()+60000}; S.animals=[__a,__b];`);
  const d0=E('Math.abs(__a.x-__b.x)'); step(3.5); const d1=E('Math.abs(__a.x-__b.x)+Math.abs(__a.y-__b.y)');
  ok('quem foge corre para perto do parente', d1<d0, [d0,d1]); ok('e chama ajuda', E('!!(__b.rv586&&__b.rv586.id===__p.id&&__b.angry>0)')||E('__a.hl593')===1, E('[__a.hl593,__b.rv586]'));
  // caça de cervo
  E(`S.animals=[]; window.__u=mkAnimal('urso',__X,__Y); __u.hx=__u.x; __u.hy=__u.y; __u.mode='wild'; window.__d=mkAnimal('cervo',__X+5,__Y); S.animals=[__u,__d]; __p.x=__c.x; __p.y=__c.y+2;`);
  step(14); ok('o urso caça o cervo', !E('S.animals.includes(__d)'), E('[__u.x,__u.y,__d.x,__d.y,S.animals.includes(__d)]'));
  // medo do fogo de noite
  E(`S.t=Math.floor(S.t)+22/24; window.__f={id:999991,type:'fogueira',x:__X,y:__Y,w:1,h:1,done:true}; S.blds[999991]=__f; window.__e=mkAnimal('javali',__X+5,__Y); __e.hx=__e.x; __e.hy=__e.y; S.animals=[__e];`);
  ok('perto da fogueira é assustador de noite', E('__vila.u593.scary593(__X+2,__Y)')==='fogo'&&E('__vila.u593.scary593(__X+5,__Y)')==='');
  E(`MS593=__e; moveAnimal(__e,__X+3,__Y,.3); MS593=null;`); ok('não pisa perto da fogueira', E('__e.x')===E('__X')+5, E('__e.x'));
  E(`delete S.blds[999991]; S.t=Math.floor(S.t)+0.5;`);
  // guarda
  E(`window.__g=S.ents.find(e=>!PROF[e.prof].child&&e!==__p); __g.x=__X; __g.y=__Y; window.__m=mkAnimal('urso',__X+1,__Y); __m.hx=__m.x; __m.hy=__m.y; __m.hp=99; S.animals=[__m]; __g.gcd=0;`);
  E(`(()=>{ const c=S.center; S.center={x:__X,y:__Y}; try{ guardStep(__g,.1); }finally{ S.center=c; } })()`);
  ok('bicho que apanha do guarda revida nele', E('!!(__m.gd593&&__m.gd593.id===__g.id)')&&E('nearFoe(__m,4)===__g'), E('[__m.hp,__m.gd593]'));
  ok('versão', Number(E('VER214'))>=593);
});
