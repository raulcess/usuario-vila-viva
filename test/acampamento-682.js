// Parte 682: acampamento de viagem. Uso: node test/acampamento-682.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u682';
  ok('parte carregada', E(`!!${U}`));
  E(`const c=S.center; window.__cx=Math.min(W-8,c.x+24); window.__cy=c.y; for(let y=__cy-3;y<=__cy+3;y++) for(let x=__cx-3;x<=__cx+3;x++){ if(bldAt(x,y)) continue; S.ground[idx(x,y)]=G.GRASS; S.obj[idx(x,y)]=O.NONE; }
     const p=me(); p.cp682=null; DG=null; S.inside=null; p.bag.madeira=10; p.bag.pedra=10;`);
  ok('não monta dentro da vila', E(`(()=>{ const p=me(); p.x=S.center.x+2; p.y=S.center.y+2; return /vila/.test(${U}.pitch682(p)||''); })()`));
  ok('sem material não monta', E(`(()=>{ const p=me(); p.x=__cx; p.y=__cy; const m=p.bag.madeira; p.bag.madeira=1; const w=${U}.pitch682(p); p.bag.madeira=m; return /Faltam/.test(w||'')&&!p.cp682; })()`));
  ok('longe da vila monta e gasta material', E(`(()=>{ const p=me(); p.x=__cx; p.y=__cy; const w=${U}.pitch682(p); return w===null&&!!p.cp682&&p.bag.madeira===4&&p.bag.pedra===6; })()`));
  ok('Personagem mostra o acampamento', E(`/Acampamento/.test(${U}.html682(me()))&&/data-cp682="ir"/.test(${U}.html682(me()))`));
  ok('perto da barraca esquenta', E(`(()=>{ S.season=3; S.weather='nevasca'; const p=me(); p.x=__cx; p.y=__cy+1; return tgtTmp62(p)>=72; })()`));
  ok('descansando perto recupera vida', E(`(()=>{ const p=me(); p.hp=1; let g=0; for(let k=0;k<4;k++) g+=${U}.tick682(1); return g>0&&p.hp>1; })()`));
  ok('desmaiar perto do acampamento acorda nele', E(`(()=>{ const p=me(); p.x=__cx+8; p.y=__cy; p.hp=.5; applyHit(5,null); return Math.hypot(p.x-__cx,p.y-__cy)<=2; })()`), E(`[me().x,me().y,__cx,__cy]`));
  ok('ir para o acampamento uma vez por dia', E(`(()=>{ const p=me(); p.hp=hpMax(p); p.riding=null; p.x=S.center.x; p.y=S.center.y+2; p.cp682.u=0; const a=${U}.go682(p); const near=Math.hypot(p.x-__cx,p.y-__cy)<=2; p.x=S.center.x; p.y=S.center.y+2; const b=${U}.go682(p); return a===null&&near&&/hoje/.test(b||''); })()`));
  ok('muito ferido não viaja', E(`(()=>{ const p=me(); p.cp682.u=0; p.hp=.5; const w=${U}.go682(p); p.hp=hpMax(p); return /ferido/.test(w||''); })()`));
  ok('entra em Andar até', E(`places218(me()).some(l=>l.n==='Meu acampamento')`));
  ok('desmontar devolve madeira', E(`(()=>{ const p=me(); const m=p.bag.madeira; return ${U}.strike682(p)===null&&!p.cp682&&p.bag.madeira===m+3; })()`));
  ok('o acampamento fica na ficha salva do jogador', E(`PFIELDS.includes('cp682')&&OWN.includes('cp682')`));
  step(2);
});
