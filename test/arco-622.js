// Parte 622: arco que luta de longe. Uso: node test/arco-622.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P622!=='undefined'&&!!window.__vila.u622`));
  ok('arco de mão alcança 5 casas', E(`window.__vila.u458.CAT458.arco.reach`)===5);
  ok('texto da arma inicial fala de longe', /5 casas/.test(E(`W569.arco[2]`)));
  ok('linha entre pontas', JSON.stringify(E(`window.__vila.u622.line622(0,0,3,0)`))==='[[1,0],[2,0]]');
  E(`window.__sp=(()=>{ for(let k=0;k<6000;k++){ const x=12+((Math.random()*(W-24))|0), y=12+((Math.random()*(H-24))|0); if(!walk(x,y)) continue; let okk=true; for(let dy=-6;dy<=6&&okk;dy++) for(let dx=-6;dx<=6;dx++){ if(bldAt(x+dx,y+dy)||S.decB&&S.decB[idx(x+dx,y+dy)]){ okk=false; break; } } if(!okk) continue; const g=S.ground[idx(x,y)]; for(let dy=-6;dy<=6;dy++) for(let dx=-6;dx<=6;dx++){ const i=idx(x+dx,y+dy); S.ground[i]=g; S.obj[i]=O.NONE; } return [x,y]; } return null; })();
     __p.x=__sp[0]; __p.y=__sp[1]; __p.fx=__p.x; __p.fy=__p.y; __p.moveP=1; __p.face=[0,1]; for(let dy=-6;dy<=6;dy++) for(let dx=-6;dx<=6;dx++) S.explored[idx(__p.x+dx,__p.y+dy)]=1;
     S.animals=S.animals.filter(a=>Math.hypot(a.x-__p.x,a.y-__p.y)>8);
     window.__a=mkAnimal('javali',__p.x+3,__p.y-3); __a.mode='wild'; __a.hx=__a.x; __a.hy=__a.y; __a.fx=__a.x; __a.fy=__a.y; __a.moveP=1; __a.root257=1e15; S.animals.push(__a); animalGrid.set(idx(__a.x,__a.y),__a);
     ITEMS.arco_iniciante&&(__p.items=(__p.items||[]).concat(['arco_iniciante'])); __p.equip=__p.equip||{}; __p.equip.arma='arco_iniciante';`);
  ok('achei lugar aberto', E(`!!__sp`));
  ok('arma conta como arco de mão', E(`window.__vila.u622.ranged622(__p)`)==='mao', E(`[__p.equip, window.__vila.u458.wcat458(__p)]`));
  ok('Espaço mira no bicho na diagonal a 4 casas', E(`(()=>{ const t=playerTarget(__p); return t&&t.kind==='hunt'&&t.x===__a.x&&t.y===__a.y; })()`), E(`playerTarget(__p)`));
  E(`__a.x=__p.x+5; __a.y=__p.y+3; __a.fx=__a.x; __a.fy=__a.y; animalGrid.clear&&animalGrid.clear(); S.animals.forEach(a=>animalGrid.set(idx(a.x,a.y),a));`);
  ok('a mais de 5 casas não mira', E(`(()=>{ const t=playerTarget(__p); return !(t&&t.kind==='hunt'&&t.x===__a.x); })()`));
  E(`__a.x=__p.x+4; __a.y=__p.y; __a.fx=__a.x; __a.fy=__a.y; animalGrid.clear&&animalGrid.clear(); S.animals.forEach(a=>animalGrid.set(idx(a.x,a.y),a)); S.obj[idx(__p.x+2,__p.y)]=O.ROCK;`);
  ok('pedra no meio segura o tiro', E(`!window.__vila.u622.clear622(__p.x,__p.y,__a.x,__a.y)`));
  E(`S.obj[idx(__p.x+2,__p.y)]=O.NONE; window.__hp=__a.hp; lastActAt=0; __p.atk=0; click46(__a.x,__a.y);`);
  ok('clicar no bicho com arco não anda até ele', E(`!cw46`), E(`cw46&&cw46.path&&cw46.path.length`));
  step(1);
  ok('e o golpe sai de longe', E(`__a.hp<__hp||!S.animals.includes(__a)`), E(`[__hp,__a.hp]`));
  // arco com flechas
  E(`__p.equip.arma=null; __p.equip.arco='arco_curto'; __p.bag.flecha=10; __p.bowAt=0;`);
  ok('arco com flechas alcança pelo menos 5', E(`bowRange59(__p)>=5`), E(`bowRange59(__p)`));
  E(`__a.hp=__hp; __a.x=__p.x-3; __a.y=__p.y+2; __a.fx=__a.x; __a.fy=__a.y; animalGrid.clear&&animalGrid.clear(); S.animals.forEach(a=>animalGrid.set(idx(a.x,a.y),a)); __p.face=[0,-1];`);
  ok('a flecha mira no bicho na diagonal', E(`(()=>{ const r=bowScan59(__p); return r.hit===__a; })()`));
});
