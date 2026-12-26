// Parte 684: marcos naturais. Uso: node test/marcos-684.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u684';
  ok('parte carregada', E(`!!${U}`));
  E(`window.__res=[]; for(const sd of [222,3333,44444,555555,77]){ newWorld(sd); S.ctrl=S.ents[0].id; delete S.rv679; delete S.tk683; delete S.mk684; window.__vila.u679.make679(); window.__vila.u683.make683(); const L=${U}.make684()||[];
     __res.push({sd,ks:L.map(o=>o.k).sort().join(','), far:L.every(o=>Math.hypot(o.x-S.center.x,o.y-S.center.y)>=${U}.K684.far), step:L.filter(o=>o.k!=='anciã').every(o=>walk(o.x,o.y)), tree:L.filter(o=>o.k==='anciã').every(o=>S.obj[idx(o.x,o.y)]===O.TREE)}); }`);
  ok('toda ilha ganha pelo menos 4 marcos', E(`__res.every(r=>r.ks.split(',').length>=4)`), E(`__res`));
  ok('fonte termal, ninho, árvore anciã e navio em quase todas', E(`__res.filter(r=>['termal','ninho','anciã','naufragio'].every(k=>r.ks.includes(k))).length>=4`));
  ok('cachoeira onde tem rio', E(`__res.filter(r=>r.ks.includes('cachoeira')).length>=3`));
  ok('marcos longe da vila', E(`__res.every(r=>r.far)`));
  ok('dá para pisar nos marcos (menos a árvore)', E(`__res.every(r=>r.step&&r.tree)`));
  ok('não sorteia de novo', E(`${U}.make684()===null`));
  // visitar cada um
  E(`window.__go=k=>{ const o=${U}.at684(k); if(!o) return null; const p=me(); DG=null; S.inside=null; if(k==='anciã'){ for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) if(walk(o.x+dx,o.y+dy)){ p.x=o.x+dx; p.y=o.y+dy; break; } } else { p.x=o.x; p.y=o.y; } ${U}.reset(); return o; };`);
  E(`window.__o=__go('naufragio'); window.__t0=me().bag.tabuas|0; window.__g=${U}.tick684(1);`);
  ok('achar o navio marca o achado e dá tábuas', E(`!!__o.f&&(me().bag.tabuas|0)>=__t0+6`), E(`[__o,__g,me().bag.tabuas,__t0]`));
  ok('o registro conta o achado', E(`JSON.stringify(S.log).includes('navio encalhado')`));
  E(`${U}.reset(); window.__g2=${U}.tick684(1);`);
  ok('na mesma semana o navio não dá de novo', E(`__g2==='perto'`), E(`__g2`));
  E(`__go('ninho'); window.__pn=me().bag.pena_rara|0; ${U}.tick684(1);`);
  ok('ninho dá pena de águia', E(`(me().bag.pena_rara|0)===__pn+1`));
  E(`__go('anciã'); window.__mn=me().bag.madeira_negra|0; ${U}.tick684(1);`);
  ok('árvore anciã deixa madeira negra', E(`(me().bag.madeira_negra|0)>=__mn+2`));
  ok('árvore anciã dá madeira mas não cai', E(`(()=>{ const o=${U}.at684('anciã'); let r=null; for(let k=0;k<15;k++) r=harvest(o.x,o.y,3,1)||r; return !!r&&S.obj[idx(o.x,o.y)]===O.TREE; })()`));
  E(`__go('termal'); S.season=3; S.weather='nevasca'; const p=me(); p.hp=1; ${U}.tick684(1); ${U}.tick684(1); window.__th=${U}.tick684(1);`);
  ok('fonte termal esquenta e cura', E(`tgtTmp62(me())>=78&&me().hp>1`), E(`[tgtTmp62(me()),me().hp,__th]`));
  ok('cachoeira melhora a pesca rara', E(`(()=>{ const o=${U}.at684('cachoeira'); if(!o) return true; const w=o.w; return fishCtx(me(),w%W,(w/W)|0).cach===1; })()`));
  ok('marcos achados entram em Andar até', E(`places218(me()).some(l=>l.n==='Navio encalhado')`));
  ok('save e limpeza', E(`(()=>{ const d=snapshot(); const c=${U}.clean684({L:[{k:'termal',x:5,y:5},{k:'vulcao',x:1,y:1}]}); return !!d.mk684&&c.L.length===1; })()`));
  step(2);
});
