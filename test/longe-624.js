// Parte 624: bichos nascem longe da vila. Uso: node test/longe-624.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P624!=='undefined'&&!!window.__vila.u624`));
  const U='window.__vila.u624';
  ok('vila pequena: pelo menos 18 casas', E(`${U}.radius624([2,4,6])`)===18);
  ok('vila grande: raio segue os prédios + margem', E(`${U}.radius624([5,10,20,24,26,27,28,30,31,32])`)===41, E(`${U}.radius624([5,10,20,24,26,27,28,30,31,32])`));
  ok('teto de 46', E(`${U}.radius624([80,90,100])`)===46);
  E(`function near(){ const c=S.center; for(let r=2;r<8;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=c.x+dx,y=c.y+dy; if(Math.max(Math.abs(dx),Math.abs(dy))===r&&walk(x,y)&&!bldAt(x,y)&&!animalGrid.get(idx(x,y))&&S.obj[idx(x,y)]===O.NONE) return [x,y]; } return null; }
     const s1=near(); window.__w=mkAnimal('javali',s1[0],s1[1]); __w.mode='wild'; __w.hx=__w.x; __w.hy=__w.y; S.animals.push(__w); animalGrid.set(idx(__w.x,__w.y),__w);
     const s2=near(); window.__r=mkAnimal('javali',s2[0],s2[1]); __r.mode='hunt'; S.animals.push(__r); animalGrid.set(idx(__r.x,__r.y),__r);
     const gk=Object.keys(GAME)[0]; const s3=near(); window.__g=mkAnimal(gk,s3[0],s3[1]); S.animals.push(__g); animalGrid.set(idx(__g.x,__g.y),__g);
     window.__b=mkAnimal('javali',s1[0],s1[1]+1); __b.mode='wild'; __b.boss=true;`);
  E(`window.__r0=[__r.x,__r.y];`);
  step(.2);
  ok('monstro solto nascido dentro da vila foi para longe', E(`Math.hypot(__w.x-S.center.x,__w.y-S.center.y)>=${U}.vr624()`), E(`[__w.x,__w.y,S.center,${U}.vr624()]`));
  ok('e longe dos prédios', E(`!blds().some(b=>Math.max(Math.max(b.x-__w.x,0,__w.x-(b.x+b.w-1)),Math.max(b.y-__w.y,0,__w.y-(b.y+b.h-1)))<7)`));
  ok('a casa dele mudou junto', E(`__w.hx===__w.x&&__w.hy===__w.y`));
  ok('bicho de caça também vai para longe', E(`Math.hypot(__g.x-S.center.x,__g.y-S.center.y)>=${U}.vr624()`));
  ok('bicho de ataque (investida) não é mudado', E(`!${U}.wild624(__r)`));
  ok('chefe não é mudado', E(`!${U}.wild624(__b)`));
  ok('o novo lugar é andável', E(`walk(__w.x,__w.y)&&!bldAt(__w.x,__w.y)`));
  ok('monSpot já escolhe longe', E(`(()=>{ let bad=0,n=0; for(let i=0;i<30;i++){ const sp=monSpot('esqueleto'); if(!sp) continue; n++; if(${U}.bad624(sp.x,sp.y)) bad++; } return n===0||bad<=Math.ceil(n*.2); })()`));
  E(`role='guest'; window.__w2=mkAnimal('javali',S.center.x+2,S.center.y); __w2.mode='wild'; S.animals.push(__w2);`); step(.2);
  ok('convidado não muda bicho (quem hospeda decide)', E(`__w2.x===S.center.x+2`)); E(`role='host';`);
});
