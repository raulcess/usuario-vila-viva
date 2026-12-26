// Parte 634: alvo travado. Uso: node test/alvo-634.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P634!=='undefined'&&!!window.__vila.u634`));
  const U='window.__vila.u634';
  ok('alcance por arma', E(`${U}.reach634('espada')===1&&${U}.reach634('lanca')===2&&${U}.reach634('arco')===5`));
  ok('diagonal conta no corpo a corpo', E(`${U}.inReach634(0,0,1,1,1)&&!${U}.inReach634(0,0,2,0,1)&&!${U}.inReach634(0,0,0,0,1)`));
  E(`window.__sp=(()=>{ for(let k=0;k<6000;k++){ const x=14+((Math.random()*(W-28))|0), y=14+((Math.random()*(H-28))|0); if(!walk(x,y)) continue; let okk=true; for(let dy=-6;dy<=6&&okk;dy++) for(let dx=-6;dx<=6;dx++){ if(bldAt(x+dx,y+dy)){ okk=false; break; } } if(!okk) continue; const g=S.ground[idx(x,y)]; for(let dy=-6;dy<=6;dy++) for(let dx=-6;dx<=6;dx++){ const i=idx(x+dx,y+dy); S.ground[i]=g; S.obj[i]=O.NONE; S.explored[i]=1; if(S.decB) S.decB[i]=0; } return [x,y]; } return null; })();
     __p.x=__sp[0]; __p.y=__sp[1]; __p.fx=__p.x; __p.fy=__p.y; __p.moveP=1; __p.face=[0,1]; __p.equip=__p.equip||{}; __p.equip.arma=null; __p.equip.arco=null;
     S.animals=S.animals.filter(a=>Math.hypot(a.x-__p.x,a.y-__p.y)>9); animalGrid=new Map();
     function mk(dx,dy){ const a=mkAnimal('javali',__p.x+dx,__p.y+dy); a.mode='wild'; a.hp=5; a.root257=1e15; S.animals.push(a); animalGrid.set(idx(a.x,a.y),a); return a; }
     window.__a=mk(1,0); window.__b=mk(-1,1); S.obj[idx(__p.x,__p.y+1)]=O.TREE;`);
  E(`click46(__b.x,__b.y)`);
  ok('clicar no bicho trava nele', E(`${U}.LK&&${U}.LK.a===__b`));
  ok('Espaço bate no travado, não no do lado nem na árvore', E(`(()=>{ const t=playerTarget(__p); return t&&t.kind==='hunt'&&t.x===__b.x&&t.y===__b.y; })()`), E(`playerTarget(__p)`));
  E(`animalGrid.delete(idx(__b.x,__b.y)); __b.x=__p.x-4; __b.y=__p.y; __b.fx=__b.x; __b.fy=__b.y; animalGrid.set(idx(__b.x,__b.y),__b); cw46=null; lastActAt=0; doAction();`);
  ok('longe: Espaço anda até ele', E(`!!cw46&&cw46.path.length>0`), E(`cw46`));
  E(`cw46=null; __b.hp=0;`);
  ok('caiu: destrava', E(`${U}.alive634()===null&&${U}.LK===null`));
  E(`${U}.lock634(__a); click46(__p.x+3,__p.y-3);`);
  ok('clicar no chão destrava', E(`${U}.LK===null`));
  E(`${U}.lock634(__a); ${U}.LK.t-=21000;`);
  ok('20 s sem bater: destrava', E(`${U}.alive634()===null`));
  E(`${U}.lock634(__a); window.__n=0; const C=new Proxy({},{get:(o,k)=>k==='ellipse'?()=>{ window.__n++; }:(k in o?o[k]:()=>{}),set:(o,k,v)=>{ o[k]=v; return true; }}); drawGraves(C);`);
  ok('anel no chão embaixo do alvo', E(`window.__n`)>=1);
});
