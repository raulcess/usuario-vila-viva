// Parte 587: ritmo na mordida. Uso: node test/ritmo-587.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; window.__X=__c.x+20, window.__Y=__c.y; for(let y=__Y-4;y<=__Y+4;y++) for(let x=__X-6;x<=__X+6;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(Math.abs(b.x-__X)<9&&Math.abs(b.y-__Y)<7) delete S.blds[b.id]; S.t=Math.floor(S.t)+0.5;
     __p.x=__X; __p.y=__Y; __p.fx=__X; __p.fy=__Y; __p.moveP=1;  window.__a=mkAnimal('javali',__X+1,__Y); __a.hx=__a.x; __a.hy=__a.y; __a.mode='wild'; __a.hp=99; __a.angry=6; S.animals=[__a]; window.__hits=0; const ah=applyHit; applyHit=function(){ __hits++; return ah.apply(this,arguments); }; __p.hp=1e6;`);
  const ws=[]; for(let i=0;i<40;i++) ws.push(E('wuMs246(__a)')); ok('a preparação varia', new Set(ws).size>5&&Math.min(...ws)>=370&&Math.max(...ws)<=655, [Math.min(...ws),Math.max(...ws)]);
  ok('chefe mantém o tempo', E(`(()=>{ __a.boss=true; const v=wuMs246(__a); __a.boss=false; return v; })()`)===650);
  // finta
  E(`Math.random=()=>0.01;`); E(`__a.wu246=null; __a.bite=0; MS246=__a; try{ biteEnt(__a,__p); }finally{ MS246=null; }`); ok('finta marcada', E('!!(__a.wu246&&__a.wu246.f587)'), E('__a.wu246'));
  E(`__a.wu246.at=performance.now()-1; window.__hp0=__hits;`); step(.05); ok('finta não morde e prepara o golpe curto', E('__hits')===E('__hp0')&&E('!!(__a.wu246&&__a.wu246.d587)'), E('__a.wu246'));
  E(`Math.random=()=>0.99;`); step(.4); ok('depois da finta o golpe sai', E('__hits')>E('__hp0'), [E('__hits'),E('__hp0')]);
  // golpe duplo (javali é rápido)
  E(`Math.random=()=>0.01; __a.wu246=null; __a.dl587=0; window.__hp1=__hits; MS246='go'; try{ biteEnt(__a,__p); }finally{ MS246=null; }`); ok('golpe duplo engatilhado', E('!!(__a.wu246&&__a.wu246.d587)'));
  E(`Math.random=()=>0.99;`); step(.35); ok('segunda mordida acerta', E('__hits')>E('__hp1'), [E('__hits'),E('__hp1')]);
  // avanço depois de esquivar
  E(`__a.x=__X+1; __a.y=__Y; __a.moveP=1; __p.x=__X-1; __p.fx=__p.x; __a.wu246={at:performance.now()-1,t:__p.id}; Math.random=()=>0.01;`); step(.05);
  ok('quem esquivou leva um avanço', E('__a.x')===E('__X')&&E('!!(__a.wu246&&__a.wu246.l587)'), E('[__a.x,__a.wu246]'));
  ok('versão', Number(E('VER214'))>=587);
});
