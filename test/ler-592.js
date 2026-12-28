// Parte 592: bichos dão a volta em quem defende, preferem quem está fraco e perseguem arqueiro. Uso: node test/ler-592.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; window.__X=__c.x+24, window.__Y=__c.y; for(let y=__Y-8;y<=__Y+8;y++) for(let x=__X-10;x<=__X+10;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(Math.abs(b.x-__X)<13&&Math.abs(b.y-__Y)<11) delete S.blds[b.id]; S.t=Math.floor(S.t)+0.5;
     __p.x=__X; __p.y=__Y; __p.fx=__X; __p.fy=__Y; __p.moveP=1; __p.face=1; window.__a=mkAnimal('urso',__X+1,__Y); __a.hx=__a.x; __a.hy=__a.y; __a.mode='wild'; __a.hp=99; __a.angry=30; __a.sm592=1; __a.tgt=__p.id; S.animals=[__a];`);
  const U=E('__vila.u462'); ok('guarda existe', !!U);
  E(`__vila.u458.face458=()=>[1,0]; __vila.u462.DF462.on=true; __p.hp=1e6;`);
  step(2.5,i=>{ E('__p.x=__X; __p.y=__Y; __p.hp=1e6; __a.angry=30; __vila.u462.DF462.on=true;'); });
  ok('com a guarda levantada, o urso dá a volta', E('__a.x')<=E('__X'), E('[__a.x-__X,__a.y-__Y]'));
  E('__vila.u462.DF462.on=false;');
  // preferência por quem está com pouca vida
  E(`window.__q=S.ents.find(e=>e!==__p&&!PROF[e.prof].child); remoteCtrl.set(__q.id,{}); __q.x=__X+6; __q.y=__Y+1; __p.x=__X+4; __p.y=__Y; __a.x=__X+5; __a.y=__Y-1; __p.hp=hpMax(__p); __q.maxHp=10; __q.hp=1;`);
  ok('entre duas pessoas, vai em quem está fraco', E('nearFoe(__a,8)===__q'), E('nearFoe(__a,8)&&nearFoe(__a,8).name'));
  E(`remoteCtrl.delete(__q.id);`);
  E(`__p.sh592=performance.now();`); ok('arqueiro marcado', E('__vila.u592.archer592(__p)'));
  ok('versão', Number(E('VER214'))>=592);
});
