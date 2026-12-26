// Parte 686: lago que congela. Uso: node test/gelo-686.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u686';
  ok('parte carregada', E(`!!${U}`));
  ok('só congela no inverno, do 2º dia, e não no Ameno', E(`${U}.level686(3,1,1)===1&&${U}.level686(3,2,2)===2&&${U}.level686(3,0,3)===0&&${U}.level686(3,3,0)===0&&${U}.level686(2,3,3)===0`));
  // um lago dentro da ilha
  E(`const c=S.center; window.__lx=c.x+14; window.__ly=c.y+12; for(let y=__ly-3;y<=__ly+3;y++) for(let x=__lx-3;x<=__lx+3;x++){ if(bldAt(x,y)) continue; S.obj[idx(x,y)]=O.NONE; S.ground[idx(x,y)]=(Math.abs(x-__lx)<=1&&Math.abs(y-__ly)<=1)?G.WATER:G.GRASS; }
     window.__sea=S.ground.findIndex((g,i)=>g===G.WATER&&i%W>0&&!${U}.inner686().L.has(i)); ${U}.reset();`);
  E(`S.season=2; S.day=SEASON_DAYS*2+3; ${U}.reset(); ${U}.tick686();`);
  ok('fora do inverno o lago é água', E(`!walk(__lx,__ly)`));
  E(`S.season=3; S.day=SEASON_DAYS*3+3; est53().sev=1; ${U}.reset();`);
  ok('no inverno rigoroso o lago congela e dá para andar', E(`${U}.frozen686(idx(__lx,__ly))&&walk(__lx,__ly)`));
  ok('o mar não congela', E(`__sea<0||!${U}.frozen686(__sea)`));
  E(`const p=me(); p.x=__lx-2; p.y=__ly; p.bt132=0; ${U}.tick686(); window.__ctx=fishCtx(p,__lx,__ly);`);
  ok('pesca no gelo é de água fria', E(`__ctx.hab==='frio'&&__ctx.gelo===1`), E(`__ctx`));
  ok('desenho do gelo não quebra', E(`${U}.draw686({fillRect(){},set fillStyle(v){}},1,0,0,W-1,H-1)>=9`));
  E(`const p=me(); p.x=__lx; p.y=__ly; S.season=0; S.day=SEASON_DAYS*4+1; window.__t=${U}.tick686();`);
  ok('na primavera o gelo derrete e quem está em cima vai para a margem', E(`__t==='derrete'&&!walk(__lx,__ly)&&walk(Math.round(me().x),Math.round(me().y))`), E(`[__t,me().x,me().y]`));
  step(1);
});
