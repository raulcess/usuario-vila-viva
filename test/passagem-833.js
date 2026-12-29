// Parte 833: prédio cercado ganha passagem. Uso: node test/passagem-833.js public/vila-viva.html
require('./_ia586')(process.argv[2],(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`lobby=false; auto=true; S.explored.fill(1); { let best=null; for(let y=8;y<H-12&&!best;y++) for(let x=8;x<W-12&&!best;x++){ if(Math.hypot(x-S.center.x,y-S.center.y)<12) continue; let g=1; for(let j=-1;j<6&&g;j++) for(let i=-1;i<7;i++){ const k=idx(x+i,y+j); if(S.ground[k]!==G.GRASS||bldAt(x+i,y+j)) { g=0; break; } } if(g&&[[-2,0],[7,0]].some(([a])=>flood282()[idx(x+a,y+2)])) best=[x,y]; } window.Q=best; const [x,y]=best; for(let j=0;j<5;j++) for(let i=0;i<6;i++){ const k=idx(x+i,y+j); S.obj[k]=O.NONE; } window.CB=addBld('casa',x+2,y+2,true,'vila',true); for(let j=0;j<6;j++) for(let i=0;i<6;i++) if(!bldAt(x+i,y+j)&&(j===0||j===5||i===0||i===5)){ const k=idx(x+i,y+j); S.obj[k]=O.TREE; S.amt[k]=5; } } 0`);
  ok('a casa ficou cercada',J(`shut833(CB.x,CB.y,3).some(b=>b.id===CB.id)`)); ok('acha o caminho com menos mato',J(`way833(CB,flood282()).length`)<=2);
  ok('abre e a porta fica livre',J(`(()=>{ const n=open833(5); return n>=1&&!shut833(CB.x,CB.y,3).some(b=>b.id===CB.id); })()`)); ok('quem está livre não perde árvore',J(`(()=>{ const a=forest831().at.length; open833(5); open833(5); return a-forest831().at.length; })()`)<=8);
  ok('cercada por água ou prédio não quebra',J(`(()=>{ const m=new Uint8Array(N); return way833(CB,m)===null; })()`)); step(3);
});
