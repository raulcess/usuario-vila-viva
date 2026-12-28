// Parte 589: bicho em paz se cura e lembra de quem bateu. Uso: node test/curar-589.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; window.__X=__c.x+24, window.__Y=__c.y; for(let y=__Y-8;y<=__Y+8;y++) for(let x=__X-10;x<=__X+10;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(Math.abs(b.x-__X)<13&&Math.abs(b.y-__Y)<11) delete S.blds[b.id]; S.t=Math.floor(S.t)+0.5;
     __p.x=__c.x; __p.y=__c.y+3; __p.fx=__p.x; __p.fy=__p.y; __p.moveP=1; window.__a=mkAnimal('javali',__X+5,__Y); __a.hx=__a.x; __a.hy=__a.y; __a.mode='wild'; S.animals=[__a];`);
  E(`__a.hp=1; __a.lh589=performance.now();`); step(3); const h1=E('__a.hp'); step(6); const h2=E('__a.hp');
  ok('não cura logo depois de apanhar, cura depois de um tempo em paz', h1<=1.01&&h2>1.5, [h1,h2]);
  ok('cura até o máximo, não passa', (step(20),E('__a.hp'))<=E('monMax(__a)'), E('[__a.hp,monMax(__a)]'));
  // memória: javali é manso (não ataca sozinho)
  E(`__a.mem589=null; __a.angry=0; __a.rv586=null; __p.x=__a.x-3; __p.y=__a.y; __p.fx=__p.x; __p.fy=__p.y;`); step(1); ok('javali manso ignora quem não bateu nele', E('__a.tgt')==null, E('__a.tgt'));
  E(`__a.mem589={id:__p.id,until:performance.now()+60000}; __a.angry=0;`); step(.6); ok('mas vem atrás de quem bateu antes', E('__a.tgt')===E('__p.id')||E('__a.angry')>0, E('[__a.tgt,__a.angry]'));
  E(`__p.x=__c.x; __p.y=__c.y+3; monHit(__p,__a,{x:__a.x,y:__a.y});`); ok('golpe grava a memória', E('!!(__a.mem589&&__a.mem589.id===__p.id)'));
  ok('versão', Number(E('VER214'))>=589);
});
