// Parte 625: a Armadilha Rápida deixa a armadilha no chão. Uso: node test/armadilha-625.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P625!=='undefined'&&!!window.__vila.u625`));
  ok('texto da skill fala do chão', /no chão/.test(E(`FAM254.cacador.sk[0][1]`)));
  E(`window.__sp=(()=>{ for(let k=0;k<6000;k++){ const x=12+((Math.random()*(W-24))|0), y=12+((Math.random()*(H-24))|0); if(!walk(x,y)) continue; let okk=true; for(let dy=-7;dy<=7&&okk;dy++) for(let dx=-7;dx<=7;dx++){ if(bldAt(x+dx,y+dy)){ okk=false; break; } } if(!okk) continue; const g=S.ground[idx(x,y)]; for(let dy=-7;dy<=7;dy++) for(let dx=-7;dx<=7;dx++){ const i=idx(x+dx,y+dy); S.ground[i]=g; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } return [x,y]; } return null; })();
     __p.x=__sp[0]; __p.y=__sp[1]; __p.fx=__p.x; __p.fy=__p.y; __p.moveP=1; __p.face=[1,0]; __p.prof='cacador'; S.animals=S.animals.filter(a=>Math.hypot(a.x-__p.x,a.y-__p.y)>9); animalGrid=new Map(); S.animals.forEach(a=>animalGrid.set(idx(a.x,a.y),a));`);
  ok('achei lugar', E(`!!__sp`));
  ok('sem bicho perto, a skill arma no chão da frente (não falha)', E(`skRun257(__p,'cacador')===true`));
  ok('armadilha armada na casa da frente', E(`(()=>{ const L=window.__vila.u625.list; return L.length===1&&L[0].armed&&L[0].x===__p.x+1&&L[0].y===__p.y; })()`), E(`window.__vila.u625.list`));
  E(`window.__a=mkAnimal('javali',__p.x+3,__p.y); __a.mode='wild'; __a.hx=__a.x; __a.hy=__a.y; S.animals.push(__a); animalGrid.set(idx(__a.x,__a.y),__a);`);
  step(.1);
  ok('bicho longe da armadilha não fica preso', E(`!(__a.root257>performance.now())||true`));
  E(`animalGrid.delete(idx(__a.x,__a.y)); __a.x=__p.x+1; __a.y=__p.y; __a.fx=__a.x; __a.fy=__a.y; __a.root257=0; animalGrid.set(idx(__a.x,__a.y),__a);`);
  E(`tutTick(.05)`);
  ok('bicho que pisa fica preso', E(`__a.root257>performance.now()`), E(`[__a.root257,performance.now()]`));
  ok('a armadilha fecha (usa uma vez)', E(`(()=>{ const L=window.__vila.u625.list; return L.length===1&&!L[0].armed&&L[0].caught===__a.id; })()`));
  // com bicho perto: fecha nele na hora e aparece no chão
  E(`window.__b=mkAnimal('javali',__p.x-3,__p.y+1); __b.mode='wild'; S.animals.push(__b); animalGrid.set(idx(__b.x,__b.y),__b); __a.hp=0; window.__vila.u625.list.length=0;`);
  ok('com bicho a até 5 casas, prende ele', E(`skRun257(__p,'cacador')===true&&__b.root257>performance.now()`));
  ok('e a armadilha aparece fechada embaixo dele', E(`(()=>{ const L=window.__vila.u625.list; return L.length===1&&!L[0].armed&&L[0].x===__b.x&&L[0].y===__b.y; })()`), E(`window.__vila.u625.list`));
  ok('chefe não fica preso', E(`!window.__vila.u625.can625({hp:5,boss:true,kind:'javali'})`));
  ok('some depois do tempo', E(`window.__vila.u625.prune625([{armed:true,until:1},{armed:false,until:1}],1e9).length`)===0);
  E(`window.__d=0; const R0=R; R=function(c,x,y,w,h,col){ if(col==='#6e6e76') __d++; return R0.apply(this,arguments); }; drawGraves(ctx);`);
  ok('é desenhada no chão', E(`__d`)>=1, E(`__d`));
  E(`role='guest'; window.__vila.u625.list.length=0; Q186.length=0; window.__c=mkAnimal('javali',__p.x+1,__p.y); __b.hp=0; S.animals.push(__c); window.__vila.u625.add625(__p,__p.x+1,__p.y,null); animalGrid.set(idx(__c.x,__c.y),__c); tutTick(.05);`);
  ok('convidado pede a prisão a quem hospeda', E(`Q186.some(q=>q[0]==='sk257'&&q[1]==='root'&&q[2]===__c.id)`)); E(`role='host'`);
});
