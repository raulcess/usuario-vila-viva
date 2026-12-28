// Parte 590: bichos da caverna contornam parede, não veem através dela e ouvem a luta. Uso: node test/caverna-590.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step,w)=>{
  // sala de teste 20x12 com uma parede em x=6 e uma passagem embaixo (y=10)
  E(`window.__mk=function(){ const D={ci:{t:'pedra',floors:1,x:0,y:0},floor:1,loot:{},spd:.27,w:20,h:12,t:new Uint8Array(240),obj:new Map(),mon:[],px:9,py:5,moveP:1,face:[1,0],lit:new Uint8Array(240)}; for(let y=1;y<11;y++) for(let x=1;x<19;x++) D.t[y*20+x]=1; for(let y=1;y<10;y++) D.t[y*20+6]=0; DG=D; const m={kind:'aranha',x:3,y:5,fx:3,fy:5,moveP:1,speed:.3,cd:0,bite:0,hp:9,dmg:1,face:1,angry:0}; D.mon.push(m); return m; };`);
  const run=(sec)=>{ for(let i=0;i<sec*20;i++){ w.__clk(w.__clk()+50); E('dgMonsters(__p,.05)'); } };
  E('window.__m=__mk()');
  ok('sem linha livre a parede esconde você', E('__vila.u590.los590(3,5,9,5)')===false&&E('__vila.u590.los590(7,5,9,5)')===true);
  run(4); ok('sem ver nem ouvir, a aranha não caça', !E('__m.ls590'), E('__m.ls590'));
  const dBefore=E('Math.abs(__m.x-DG.px)+Math.abs(__m.y-DG.py)');
  E('DG.noise590={t:performance.now(),x:DG.px,y:DG.py}; __m.x=3; __m.y=5; __m.moveP=1; __m.cd=0;');
  let reached=false; for(let i=0;i<200&&!reached;i++){ w.__clk(w.__clk()+50); E('DG.noise590.t=performance.now(); dgMonsters(__p,.05)'); reached=E('Math.abs(__m.x-DG.px)+Math.abs(__m.y-DG.py)')===1; }
  ok('ouviu a luta e contornou a parede pela passagem', reached, E('[__m.x,__m.y]'));
  ok('caminho até o lado da pessoa existe', Array.isArray(E('__vila.u590.path590(Object.assign({},__m,{x:3,y:5}),9,5)')));
  // sem a parede, com linha livre, ela vê e vem
  E('window.__m=__mk(); for(let y=1;y<10;y++) DG.t[y*20+6]=1; __m.x=4; DG.px=9;');
  let r2=false; for(let i=0;i<120&&!r2;i++){ w.__clk(w.__clk()+50); E('dgMonsters(__p,.05)'); r2=E('Math.abs(__m.x-DG.px)+Math.abs(__m.y-DG.py)')<=1; }
  ok('com linha livre ela vê e chega', r2, E('[__m.x,__m.y]'));
  E('DG=null'); ok('versão', Number(E('VER214'))>=590);
});
