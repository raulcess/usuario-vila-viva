// Parte 690: gelo do lago. Uso: node test/gelo-690.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u690', G='window.__vila.u686';
  ok('parte carregada', E(`!!${U}&&LABEL.bloco_gelo==='Bloco de gelo'`));
  ok('10 blocos tiram 10%, 30 tiram 30%, não passa de 30%', E(`${U}.spoil690(9)===1&&Math.abs(${U}.spoil690(10)-.9)<1e-9&&Math.abs(${U}.spoil690(35)-.7)<1e-9&&Math.abs(${U}.spoil690(99)-.7)<1e-9`));
  ok('não derrete no inverno; derrete mais no verão e menos com caixa de gelo', E(`${U}.melt690(3,20,false)===0&&${U}.melt690(1,20,false)===5&&${U}.melt690(0,20,false)===3&&${U}.melt690(1,20,true)===3&&${U}.melt690(0,2,false)===1`));
  E(`const c=S.center; window.__lx=c.x+14; window.__ly=c.y+12; for(let y=__ly-3;y<=__ly+3;y++) for(let x=__lx-3;x<=__lx+3;x++){ if(bldAt(x,y)) continue; S.obj[idx(x,y)]=O.NONE; S.ground[idx(x,y)]=(Math.abs(x-__lx)<=1&&Math.abs(y-__ly)<=1)?G.WATER:G.GRASS; }
     ${G}.reset(); S.season=3; S.day=SEASON_DAYS*3+3; est53().sev=1; ${G}.reset();
     const p=me(); p.x=__lx-2; p.y=__ly; p.face=[1,0]; p.bt132=0; p.bag.bloco_gelo=0; delete p.equip.picareta;`);
  ok('lago congelado no teste', E(`${G}.frozen686(idx(__lx-1,__ly))`));
  ok('sem picareta continua sendo pesca', E(`(playerTarget(me())||{}).kind==='fish'`), E(`playerTarget(me())`));
  E(`me().equip.picareta='picareta_pedra';`);
  ok('com picareta, da margem, a ação é cortar gelo', E(`(playerTarget(me())||{}).kind==='gelo690'`), E(`playerTarget(me())`));
  E(`const p=me(); for(let k=0;k<14;k++){ const t=playerTarget(p); if(t&&t.kind==='gelo690') ${U}.cut690(p,t); }`);
  ok('corta até 12 por dia', E(`me().bag.bloco_gelo===12&&${U}.left690(me())===0`), E(`[me().bag.bloco_gelo]`));
  E(`const p=me(); p.x=__lx-1; p.y=__ly; p.face=[1,0];`);
  ok('em cima do gelo volta a ser pesca', E(`(playerTarget(me())||{}).kind==='fish'`), E(`playerTarget(me())`));
  E(`S.stock.bloco_gelo=0; window.__d=${U}.day690();`);
  ok('moradores cortam gelo no dia de lago congelado', E(`__d.cut>=1&&S.stock.bloco_gelo===__d.cut`), E(`__d`));
  E(`S.stock.bloco_gelo=20; S.season=1; S.stock.caixa_gelo=0; window.__d=${U}.day690();`);
  ok('no verão o gelo derrete', E(`__d.melt===5&&S.stock.bloco_gelo===15`), E(`[__d,S.stock.bloco_gelo]`));
  // estrago: compara com e sem gelo
  E(`S.season=1; S.stock.peixe=100; S.stock.bloco_gelo=0; stockDaily62(); window.__a=100-S.stock.peixe; S.stock.peixe=100; S.stock.bloco_gelo=30; stockDaily62(); window.__b=100-S.stock.peixe;`);
  ok('com 30 blocos estraga menos peixe', E(`__b<__a`), E(`[__a,__b]`));
  ok('armazém fala do gelo', E(`(()=>{ const a=blds().find(b=>b.type==='armazem'&&b.done)||blds().find(b=>b.type==='armazem'); return !a||/Gelo no armazém: 30 blocos/.test(bldPanel(Object.assign({},a,{done:true}),me())); })()`));
  E(`S.season=0; ${G}.reset();`);
  step(1);
});
