// Parte 632: alcance do arco à vista. Uso: node test/alcance-632.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P632!=='undefined'&&!!window.__vila.u632`));
  const U='window.__vila.u632';
  ok('alcance cresce com a puxada cheia', E(`${U}.reach632(5,.5)===5&&${U}.reach632(5,1)===8`));
  E(`S.animals=S.animals.filter(a=>Math.hypot(a.x-__p.x,a.y-__p.y)>10); __p.equip=__p.equip||{}; __p.equip.arma=null; __p.equip.arco=null;`);
  ok('sem arco, nada', E(`${U}.cand632(__p)===null`));
  E(`__p.equip.arma='arco_iniciante';`);
  ok('arco de mão sem bicho perto: nada', E(`${U}.cand632(__p)===null`));
  E(`window.__a=mkAnimal('javali',__p.x+3,__p.y); __a.hp=5; S.animals.push(__a); animalGrid.set(idx(__a.x,__a.y),__a);`);
  ok('arco de mão com bicho perto: círculo de 5', E(`(()=>{ const q=${U}.cand632(__p); return !!q&&q.R===5&&!q.pull; })()`), E(`${U}.cand632(__p)`));
  E(`__p.equip.arma=null; __p.equip.arco='arco_curto'; __p.bag.flecha=5; const B=window.__vila.u473.BW473; B.on=1; B.t0=performance.now()-5000; B.ready=0;`);
  ok('puxando a corda cheia: 3 casas a mais', E(`(()=>{ const q=${U}.cand632(__p); return !!q&&q.pull&&q.R===bowRange59(__p)+3; })()`), E(`[${U}.cand632(__p),bowRange59(__p)]`));
  E(`window.__n=0; const C=new Proxy({},{get:(o,k)=>k==='ellipse'?()=>{ window.__n++; }:(k in o?o[k]:()=>{}),set:(o,k,v)=>{ o[k]=v; return true; }}); drawGraves(C); window.__vila.u473.BW473.on=0;`);
  ok('desenha o círculo', E(`window.__n`)>=1, E(`window.__n`));
});
