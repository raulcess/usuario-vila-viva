// Parte 645: estufa na horta. Uso: node test/estufa-645.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u645`));
  const U='window.__vila.u645';
  ok('pura: estufa cresce fora de época', E(`${U}.grows645([1],3,true)&&!${U}.grows645([1],3,false)&&${U}.grows645([1],1,false)`));
  // horta do jogador
  E(`window.__p=me(); __p.bag.madeira=50; (()=>{ const c=S.center; for(let r=8;r<30;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=c.x+dx,y=c.y+dy; if(fits(x,y,2,2,true)&&hortaSpotOk(x,y,2)){ hortaMake(__p,x,y); return; } } })(); window.__h=hortaOf(__p);`);
  ok('horta criada', E(`!!__h`));
  E(`S.season=3; window.__i=idx(__h.x,__h.y); __h.plots[__i]={t:1}; __p.seeds={tomate:3}; __p.seedSel='tomate'; __p.skills=__p.skills||{};`);
  ok('tomate é de verão: no inverno não cresce sem estufa', E(`!inSeason('tomate')`));
  E(`(()=>{ const lv=lvlOf; window.__lv=lvlOf; })()`);
  // forçar nível de fazendeiro
  E(`window.__fz=fzLv; `);
  ok('estufa pede nível 8', E(`!!${U}.build645(__p)`));
  E(`(function(){ const x=__p; x.xp=x.xp||{}; for(let k=0;k<200&&fzLv(x)<10;k++) gainXP(x,'fazendeiro',50); })(); __p.bag.vidro=6; __p.bag.tabuas=10; __p.bag.barras=2;`);
  ok('nível de fazendeiro chegou', E(`fzLv(__p)>=8`), E(`fzLv(__p)`));
  E(`farmCmd(__p,'gh645')`);
  ok('horta virou estufa e pagou', E(`__h.gh645===1&&__p.bag.vidro===0&&__p.bag.tabuas===0`));
  ok('janela da horta mostra a estufa', E(`/Estufa/.test(hortaHTML(__p,'canteiros'))`));
  // plantar tomate no inverno debaixo do vidro
  E(`farmAct(__p,{b:__h,x:__h.x,y:__h.y})`);
  ok('plantou tomate no inverno', E(`__h.plots[__i]&&__h.plots[__i].c==='tomate'`), E(`__h.plots[__i]`));
  E(`__h.plots[__i].lw=null; waterPlot(__h.plots[__i]);`);
  ok('regada faz crescer (pend 1) mesmo no inverno', E(`__h.plots[__i].pend===1`));
  ok('fora da horta a época continua valendo', E(`!inSeason('tomate')`));
  ok('chuva não rega a estufa (não quebra)', E(`(()=>{ farmTick(__p,5); return true; })()`));
  ok('telhado desenha', E(`(()=>{ drawGraves(document.createElement('canvas').getContext('2d')); return true; })()`));
  step(1);
});
