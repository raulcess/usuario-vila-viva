// Parte 621: mirar e clicar pelo desenho. Uso: node test/mira-621.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P621!=='undefined'&&!!window.__vila.u621`));
  const U='window.__vila.u621';
  ok('acerta pela cabeça e pelo pé', E(`${U}.hit621(10.5,9.6,10,10,false)>=0&&${U}.hit621(10.5,11,10,10,false)>=0`));
  ok('não acerta longe', E(`${U}.hit621(12.2,10,10,10,false)<0&&${U}.hit621(10.5,8.3,10,10,false)<0`));
  ok('chefe tem área maior', E(`${U}.hit621(11.4,10,10,10,true)>=0&&${U}.hit621(11.4,10,10,10,false)<0`));
  // um lugar aberto com uma árvore na frente
  E(`window.__sp=(()=>{ for(let k=0;k<4000;k++){ const x=10+((Math.random()*(W-20))|0), y=10+((Math.random()*(H-20))|0); let okk=true; for(let dy=-2;dy<=2&&okk;dy++) for(let dx=-2;dx<=2;dx++){ if(!walk(x+dx,y+dy)||bldAt(x+dx,y+dy)||animalGrid.get(idx(x+dx,y+dy))||S.ents.some(e=>e!==__p&&Math.abs(e.x-x-dx)+Math.abs(e.y-y-dy)<1)){ okk=false; break; } } if(okk) return [x,y]; } return null; })();
     __p.x=__sp[0]; __p.y=__sp[1]; __p.fx=__p.x; __p.fy=__p.y; __p.moveP=1; __p.face=[0,1]; S.obj[idx(__p.x,__p.y+1)]=O.TREE; S.amt[idx(__p.x,__p.y+1)]=5;
     for(let dy=-3;dy<=3;dy++) for(let dx=-3;dx<=3;dx++) S.explored[idx(__p.x+dx,__p.y+dy)]=1;
     window.__a=mkAnimal('javali',__p.x+1,__p.y+1); __a.mode='wild'; __a.hx=__a.x; __a.hy=__a.y; __a.fx=__a.x; __a.fy=__a.y; __a.moveP=1; S.animals.push(__a); animalGrid.set(idx(__a.x,__a.y),__a);`);
  ok('achei lugar', E(`!!__sp`));
  ok('com bicho na diagonal e árvore na frente, Espaço mira o bicho', E(`(playerTarget(__p)||{}).kind`)==='hunt', E(`playerTarget(__p)`));
  ok('o alvo é o bicho', E(`(()=>{ const t=playerTarget(__p); return t.x===__a.x&&t.y===__a.y; })()`));
  E(`__a.hp=0;`); ok('sem bicho vivo, volta a cortar a árvore', E(`(playerTarget(__p)||{}).kind`)==='gather', E(`playerTarget(__p)`)); E(`__a.hp=MON.javali.hp||5;`);
  // mouse na cabeça do bicho (a casa de cima) ainda pega o bicho
  E(`cam.x=__p.x+.5; cam.y=__p.y+.5; window.__tp=tilePx(); window.__sx=VW/2+(__a.x+.5-cam.x)*__tp; window.__sy=VH/2+(__a.y-.45-cam.y)*__tp;`);
  ok('mouse na cabeça do bicho cai na casa de cima', E(`(()=>{ const r=tileOfMouse46(__sx,__sy); return r[1]===__a.y-1&&r[0]===__a.x; })()`), E(`[tileOfMouse46(__sx,__sy),__a.x,__a.y]`));
  ok('e o alvo do mouse é o bicho', E(`(()=>{ const r=tileOfMouse46(__sx,__sy); const h=hover46(r[0],r[1]); return !!h&&h.kind==='hunt'&&h.x===__a.x&&h.y===__a.y; })()`), E(`(()=>{ const r=tileOfMouse46(__sx,__sy); return hover46(r[0],r[1]); })()`));
  // morador andando entre duas casas
  E(`window.__q=S.ents.find(e=>e!==__p&&!PROF[e.prof].child); __q.state='walk'; __q.inHome=false; __q.x=__p.x-2; __q.y=__p.y; __q.fx=__p.x-1; __q.fy=__p.y; __q.moveP=.5; S.explored[idx(__q.x,__q.y)]=1; S.explored[idx(__q.fx,__q.y)]=1;
     window.__mx=VW/2+(__p.x-1.5+.5-cam.x)*__tp; window.__my=VH/2+(__p.y-.3-cam.y)*__tp;`);
  ok('morador entre duas casas: clicar no corpo pega ele', E(`(()=>{ const r=tileOfMouse46(__mx,__my); const h=hover46(r[0],r[1]); return !!h&&h.kind==='person'&&h.e===__q; })()`), E(`(()=>{ const r=tileOfMouse46(__mx,__my); const h=hover46(r[0],r[1]); return [r,h&&h.kind,h&&h.e&&h.e.name,__q.name]; })()`));
  ok('clicar em si mesmo continua abrindo a ficha', E(`(()=>{ const sx=VW/2+(__p.x+.5-cam.x)*__tp, sy=VH/2+(__p.y+.5-cam.y)*__tp; const r=tileOfMouse46(sx,sy); const h=hover46(r[0],r[1]); return h&&h.kind; })()`)==='self');
  step(1);
});
