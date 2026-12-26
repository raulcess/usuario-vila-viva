// Parte 674: irrigação de verdade. Uso: node test/irrigacao-674.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u674';
  ok('parte carregada', E(`!!${U}`));
  ok('irrigada cresce na seca, a outra não', E(`${U}.grow674(0,false,true,false,true)===1&&${U}.grow674(0,false,true,false,false)===0`));
  ok('irrigada cresce mais rápido', E(`${U}.grow674(0,false,false,false,true)===2&&${U}.grow674(0,false,false,false,false)===1`));
  ok('inverno para tudo', E(`${U}.grow674(1,true,false,true,true)===1`));
  // fazenda a 6 casas de um lago
  E(`const c=S.center; for(let y=c.y-14;y<=c.y-4;y++) for(let x=c.x-10;x<=c.x+10;x++){ const i=idx(x,y); if(!bldAt(x,y)){ S.ground[i]=G.GRASS; S.obj[i]=O.NONE; } }
     for(let y=c.y-14;y<=c.y-12;y++) for(let x=c.x-10;x<=c.x+10;x++){ const i=idx(x,y); if(!bldAt(x,y)) S.ground[i]=G.WATER; }
     window.__fz=addBld('fazenda',c.x,c.y-6,true,'vila'); __fz.amt=0; S.era=2;`);
  ok('fazenda longe da água não é irrigada', E(`!${U}.irrig674(__fz)`));
  ok('planeja a vala até a água', E(`(()=>{ const p=${U}.plan674(); return p&&p.t.length>0&&p.t.length<=14; })()`), E(`S.pl674`));
  E(`S.pl674.t.forEach(i=>${U}.put674(i));`);
  ok('a vala leva água até a fazenda', E(`${U}.irrig674(__fz)&&S.pl674.t.every(i=>${U}.wetVala674(i))`));
  ok('vala solta não tem água', E(`(()=>{ const i=idx(S.center.x+9,S.center.y-5); ${U}.put674(i); return !${U}.wetVala674(i); })()`));
  ok('anda por cima e não constrói em cima', E(`(()=>{ const i=S.pl674.t[0], x=i%W, y=(i/W)|0; return walk(x,y)&&!canPlace(x,y); })()`));
  E(`S.drought=true; __fz.amt=0; ${U}.day674();`);
  ok('na seca a fazenda irrigada cresce', E(`__fz.amt===1`));
  E(`S.drought=false; __fz.amt=0; ${U}.day674();`);
  ok('em dia comum ganha um a mais', E(`__fz.amt===1`));
  ok('desenho não quebra', E(`(drawGround(S.pl674.t[0]%W,(S.pl674.t[0]/W)|0),true)`));
  ok('governo mostra a irrigação', E(`/Irrigação/.test(governoHTML(me(),true))&&/1 de 1 fazenda irrigada/.test(governoHTML(me(),true))`), E(`governoHTML(me(),true).match(/Irrigação.{0,200}/)`));
  ok('salvar guarda as valas', E(`(()=>{ const d=snapshot(); return d.ir674&&d.ir674[S.pl674.t[0]]===1; })()`));
  E(`${U}.tick674();`);
  step(2);
});
