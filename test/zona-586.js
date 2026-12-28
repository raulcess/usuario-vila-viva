// Parte 586: quem bate de dentro da vila leva revide. Uso: node test/zona-586.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  // abre caminho livre a leste da fogueira
  E(`window.__c=S.center; for(let y=__c.y-3;y<=__c.y+3;y++) for(let x=__c.x+1;x<=__c.x+22;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(b.y<=__c.y+3&&b.y+b.h>=__c.y-3&&b.x+b.w>__c.x+1&&b.x<=__c.x+22) delete S.blds[b.id]; S.t=Math.floor(S.t)+0.5;`);
  E(`__p.x=__c.x+5; __p.y=__c.y; __p.fx=__p.x; __p.fy=__p.y; __p.moveP=1; __p.hp=__p.maxHp||10; window.__a=mkAnimal('urso',__c.x+13,__c.y); __a.hx=__a.x; __a.hy=__a.y; __a.mode='wild'; __a.hp=50; __a.fd500=1; S.animals=[__a]; if(window.__vila.u624) window.__vila.u624.SEEN624.add(__a); /* Parte 624: este urso chegou andando, não nasceu aqui */`);
  step(2); ok('sem revide, o urso ignora quem está na vila', E('__a.x')>=__c_x(E)-0+11, E('[__a.x,__a.y,__c.x]'));
  E(`monHit(__p,__a,{x:__a.x,y:__a.y})`); ok('marca o revide', E('!!(__a.rv586&&__a.rv586.id===__p.id)'));
  const d0=E('Math.abs(__a.x-__p.x)+Math.abs(__a.y-__p.y)'); step(4); const d1=E('Math.abs(__a.x-__p.x)+Math.abs(__a.y-__p.y)');
  ok('o urso entra na vila atrás de quem bateu', d1<d0&&E('Math.hypot(__a.x-__c.x,__a.y-__c.y)')<11, [d0,d1,E('[__a.x,__a.y]')]);
  E(`__a.rv586.until=0;`); step(.8); ok('o revide acaba', !E('__a.rv586'));
  E(`__a.rv586={id:__p.id,until:performance.now()+5000};`); ok('dentro de casa continua a salvo', E('(()=>{ const s=S.inside; S.inside={id:-1}; const r=nearFoe(__a,8); S.inside=s; return r!==__p; })()')); ok('versão', E('VER214')==='586'||Number(E('VER214'))>586);
});
function __c_x(E){ return E('__c.x'); }
