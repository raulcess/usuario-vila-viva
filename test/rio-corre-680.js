// Parte 680: o rio corre. Uso: node test/rio-corre-680.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u680';
  ok('parte carregada', E(`!!${U}`));
  ok('direção segue o leito', E(`(()=>{ const D=${U}.dirs680({R:[{t:[idx(10,10),idx(11,10),idx(11,11)]}]}); const a=D.get(idx(10,10)), b=D.get(idx(11,10)), c=D.get(idx(11,11)); return a[0]===1&&a[1]===0&&b[0]===0&&b[1]===1&&c[0]===0&&c[1]===1; })()`));
  E(`newWorld(3333); S.ctrl=S.ents[0].id; delete S.rv679; window.__vila.u679.make679(); window.__r=S.rv679.R[0];`);
  ok('a ilha tem rio', E(`!!__r`));
  ok('a correnteza desenha nas casas de rio na tela', E(`${U}.flow680({fillRect(){}},1.5,0,0,W-1,H-1)>0`));
  ok('fora da ilha (dentro de casa) não desenha', E(`(()=>{ S.inside={}; const n=${U}.flow680({fillRect(){}},1,0,0,W-1,H-1); S.inside=null; return n===0; })()`));
  E(`window.__src=${U}.src680(__r); const p=me(); const x=__src%W, y=(__src/W)|0; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]) if(walk(x+dx,y+dy)){ p.x=x+dx; p.y=y+dy; break; } DG=null; S.inside=null; sheetOpen=false;`);
  ok('perto da nascente', E(`${U}.nearSrc680(me())===__r`), E(`[me().x,me().y,__src%W,(__src/W)|0]`));
  E(`const p=me(); p.thi=20; window.__h0=hpOf(p); eat62();`);
  ok('beber na nascente mata quase toda a sede', E(`me().thi>=75`), E(`me().thi`));
  ok('nascente entra em Andar até quando já foi vista', E(`(()=>{ S.explored[__src]=1; return places218(me()).some(l=>l.n==='Nascente do '+__r.n); })()`));
  ok('longe da nascente bebe como antes', E(`(()=>{ const p=me(); p.x=S.center.x; p.y=S.center.y+3; return ${U}.nearSrc680(p)===null; })()`));
  step(2);
});
