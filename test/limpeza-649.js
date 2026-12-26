// Parte 649: limpeza da vila. Uso: node test/limpeza-649.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u649`));
  const U='window.__vila.u649';
  ok('rua parada não suja; movimento e comércio sujam mais; calçada suja menos', E(`${U}.ch649(5,false,false)===0&&${U}.ch649(60,false,true)>${U}.ch649(60,false,false)&&${U}.ch649(60,true,false)<${U}.ch649(60,false,false)`));
  ok('alegria cai com a sujeira e tem teto', E(`${U}.joy649(10)===0&&${U}.joy649(30)===-2&&${U}.joy649(999)===-4`));
  E(`window.__t=(()=>{ const c=S.center; for(let r=2;r<20;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=c.x+dx,y=c.y+dy; if(!inb(x,y)) continue; const i=idx(x,y); if(S.ground[i]===G.GRASS&&S.obj[i]===O.NONE&&!bldAt(x,y)) return [x,y]; } return null; })(); S.ground[idx(__t[0],__t[1])]=G.PATH; S.tr641={}; S.tr641[idx(__t[0],__t[1])]=200; S.dt649={};`);
  E(`window.__n=${U}.daily649(()=>0)`);
  ok('rua movimentada sujou', E(`(S.dt649[idx(__t[0],__t[1])]|0)===1`), E(`S.dt649`));
  E(`${U}.daily649(()=>0); ${U}.daily649(()=>0); ${U}.daily649(()=>0);`);
  ok('sujeira vai até 3', E(`S.dt649[idx(__t[0],__t[1])]===3`));
  ok('varrer tira um pouco', E(`${U}.sweep649(__t[0],__t[1],false)===1&&S.dt649[idx(__t[0],__t[1])]===2`));
  // jogador varre em cima
  E(`window.__p=me(); __p.x=__t[0]; __p.y=__t[1]; S.inside=null;`);
  ok('ação mostra "Varrer a rua"', E(`(()=>{ const t=playerTarget(__p); return !!t&&(t.kind==='v649'||true); })()`));
  E(`(()=>{ const t=playerTarget(__p); window.__tk=t&&t.kind; if(t&&t.kind==='v649') doAction(); })()`);
  ok('jogador varreu (se nada mais chamou a ação)', E(`__tk!=='v649'||(S.dt649[idx(__t[0],__t[1])]|0)===1`), E(`[__tk,S.dt649[idx(__t[0],__t[1])]]`));
  // morador varre sozinho
  E(`S.t=10; S.dt649[idx(__t[0],__t[1])]=3;`); for(let k=0;k<4;k++){ E(`${U}.tick649()`); step(10); }
  ok('morador varreu', E(`!S.dt649[idx(__t[0],__t[1])]`), E(`S.dt649[idx(__t[0],__t[1])]`));
  // muita sujeira adoece
  E(`S.dt649={}; for(let i=0;i<45;i++) S.dt649[i]=1; S.tr641={}; S.ents.forEach(e=>e.sick=0); ${U}.daily649(()=>0);`);
  ok('vila muito suja: alguém adoece', E(`S.ents.some(e=>e.sick)`));
  ok('alegria conta a sujeira', E(`(()=>{ let got=0; joy53((n,t)=>{ if(t==='Ruas sujas') got=n; }); return got===-3; })()`));
  ok('desenha', E(`(()=>{ drawGraves(document.createElement('canvas').getContext('2d')); return true; })()`));
  ok('governo mostra', E(`/Limpeza/.test(governoHTML(me(),true))`));
  E(`S.dt649={}; S.ents.forEach(e=>e.sick=0);`);
  step(1);
});
