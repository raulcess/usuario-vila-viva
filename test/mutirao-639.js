// Parte 639: mutirão de espaço. Uso: node test/mutirao-639.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P639!=='undefined'&&!!window.__vila.u639`));
  const U='window.__vila.u639';
  ok('conta vizinhos no anel de 2', E(`${U}.nb639(5,5,2,2,(x,y)=>x===8&&y===5)===1&&${U}.nb639(5,5,2,2,(x,y)=>x===10)===0`));
  // monta dois prédios colados num lugar aberto
  E(`window.__sp=(()=>{ for(let k=0;k<6000;k++){ const x=14+((Math.random()*(W-28))|0), y=14+((Math.random()*(H-28))|0); if(!walk(x,y)) continue; let okk=true; for(let dy=-12;dy<=12&&okk;dy++) for(let dx=-12;dx<=12;dx++){ if(!inb(x+dx,y+dy)||bldAt(x+dx,y+dy)){ okk=false; break; } } if(!okk) continue; const g=G.GRASS; for(let dy=-12;dy<=12;dy++) for(let dx=-12;dx<=12;dx++){ const i=idx(x+dx,y+dy); S.ground[i]=g; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } return [x,y]; } return null; })();
     window.__b1=addBld('taverna',__sp[0],__sp[1],true,'vila'); window.__b2=addBld('mercado',__sp[0]+(__b1.w||3)+1,__sp[1],true,'vila'); S.stock.madeira=999; S.stock.pedra=999; S.stock.tabuas=999; S.stock.barras=999; S.stock.telhas=999;`);
  ok('prédios montados colados', E(`!!__b1&&!!__b2&&${U}.crowdedList639().some(o=>o.b===__b1||o.b===__b2)`), E(`[__b1&&__b1.type,__b2&&__b2.type]`));
  E(`window.__xy=[[__b1.x,__b1.y],[__b2.x,__b2.y]]; window.__moved=${U}.run639();`);
  ok('o mutirão mudou um deles', E(`!!__moved&&(__moved.x!==__xy[__moved===__b1?0:1][0]||__moved.y!==__xy[__moved===__b1?0:1][1])`), E(`[__moved&&__moved.type,__xy,[__b1.x,__b1.y],[__b2.x,__b2.y]]`));
  ok('agora com rua de 2 em volta', E(`!crowd627(__moved.x,__moved.y,__moved.w,__moved.h)`));
  ok('mapa de prédios certo', E(`(()=>{ for(let yy=0;yy<__moved.h;yy++) for(let xx=0;xx<__moved.w;xx++){ const i=idx(__moved.x+xx,__moved.y+yy); if(S.obj[i]!==O.BLD||S.bmap[i]!==__moved.id) return false; } return true; })()`));
  ok('o lugar antigo ficou livre', E(`(()=>{ const o=__xy[__moved===__b1?0:1]; let free=0; for(let yy=0;yy<__moved.h;yy++) for(let xx=0;xx<__moved.w;xx++){ const i=idx(o[0]+xx,o[1]+yy); if(S.bmap[i]!==__moved.id) free++; } return free===__moved.w*__moved.h; })()`));
  ok('saiu no diário', E(`(S.log||[]).some(l=>/Mutirão de espaço/.test(typeof l==='string'?l:(l.t||l.m||JSON.stringify(l))))`)||E(`JSON.stringify(S.log||[]).includes('Mutirão de espaço')`));
  E(`__b1.own=__p.id;`); ok('prédio de jogador não muda', E(`!${U}.crowdedList639().some(o=>o.b===__b1)`));
  E(`${U}.T639.day=S.day|0; ${U}.T639.n=3; ${U}.T639.t=0;`); step(.2); ok('no máximo 3 por dia', E(`${U}.T639.n===3`));
  E(`role='guest'; ${U}.T639.n=0; ${U}.T639.t=0;`); step(.2); ok('convidado não muda nada', E(`${U}.T639.n===0`)); E(`role='host'`);
});
