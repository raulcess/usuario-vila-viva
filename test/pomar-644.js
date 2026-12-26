// Parte 644: pomar. Uso: node test/pomar-644.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u644`));
  const U='window.__vila.u644';
  ok('fases da árvore', E(`${U}.stage644(0)===0&&${U}.stage644(3)===1&&${U}.stage644(6)===2`));
  ok('época: manga no verão, laranja no inverno, banana sempre', E(`${U}.inSeason644('manga',1)&&!${U}.inSeason644('manga',3)&&${U}.inSeason644('laranja',3)&&${U}.inSeason644('banana',0)`));
  ok('rendimento só de adulta na época', E(`${U}.yield644([{k:'manga',d:0},{k:'manga',d:8},{k:'banana',d:0},{k:'maca',d:0}],10,1)===3`));
  ok('acampamento não planta; pomar cresce com a era', E(`${U}.want644(0)===0&&${U}.want644(1)===4&&${U}.want644(9)===16`));
  ok('espécie que falta primeiro', E(`${U}.next644k([{k:'laranja'}])==='manga'`));
  E(`S.era=2; S.stock.frutas=80; S.stock.madeira=80;`);
  E(`window.__sp=${U}.spot644();`); ok('acha lugar para o pomar longe do centro', E(`!!__sp&&Math.hypot(__sp.x-S.center.x,__sp.y-S.center.y)>=7`), E(`__sp`));
  ok('planta e paga', E(`${U}.plant644(__sp.x,__sp.y,'manga')&&S.stock.frutas===77&&S.stock.madeira===79`));
  ok('árvore registrada', E(`${U}.trees644().length===1&&${U}.trees644()[0].k==='manga'`));
  ok('árvore não fecha a passagem', E(`walk(__sp.x,__sp.y)`));
  E(`window.__sq=${U}.spot644();`); ok('próxima muda fica a 2 casas (em fila)', E(`!!__sq&&Math.max(Math.abs(__sq.x-__sp.x),Math.abs(__sq.y-__sp.y))===2`), E(`[__sp,__sq]`));
  // adulta no verão
  E(`S.pm644[idx(__sp.x,__sp.y)].d=S.day-10; window.__f0=S.stock.frutas|0; window.__seOld=S.day; S.day=SEASON_DAYS+1+((S.day/ (SEASON_DAYS*4))|0)*SEASON_DAYS*4;`);
  ok('estamos no verão', E(`season()===1`), E(`[S.day,season()]`));
  E(`S.pm644[idx(__sp.x,__sp.y)].d=S.day-10; window.__n=${U}.daily644();`);
  ok('mangueira adulta dá 2 frutas no verão', E(`__n===2&&S.stock.frutas===__f0+2`), E(`[__n,S.stock.frutas,__f0]`));
  ok('desenho de todas as fases', E(`(()=>{ const c=document.createElement('canvas').getContext('2d'); [0,4,9].forEach(a=>Object.keys(${U}.SP644).forEach(k=>${U}.draw644(c,{k,d:S.day-a},0,16,1))); piece136(c,'arvore_peq',7,__sp.x*16,__sp.y*16,1,0); piece136(c,'arvore_peq',7,0,0,1,0); return true; })()`));
  ok('governo mostra o pomar', E(`/Pomar/.test(governoHTML(me(),true))`));
  E(`S.t=10;`); for(let k=0;k<4;k++){ E(`${U}.tick644()`); step(12); }
  ok('moradores plantam sozinhos', E(`${U}.trees644().length>=2`), E(`${U}.trees644().length`));
  step(1);
});
