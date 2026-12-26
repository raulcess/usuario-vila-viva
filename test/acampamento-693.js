// Parte 693: bancada e baú no acampamento. Uso: node test/acampamento-693.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u693';
  ok('parte carregada', E(`!!${U}&&LABEL.peixe_brasa==='Peixe na brasa'&&NUT62.carne_brasa[0]>NUT62.carne[0]`));
  // acampamento longe da vila
  E(`const c=S.center, p=me(); let t=null; for(let r=20;r<40&&!t;r++) for(let a=0;a<24&&!t;a++){ const x=Math.round(c.x+Math.cos(a/24*6.28)*r), y=Math.round(c.y+Math.sin(a/24*6.28)*r); if(!window.__vila.u682.can682(p,x,y)) t={x,y}; }
     window.__t=t; p.x=t.x; p.y=t.y; p.bag.madeira=20; p.bag.pedra=20; p.cp682=null; p.bx693={}; window.__w=window.__vila.u682.pitch682(p);`);
  ok('montou o acampamento de teste', E(`__w===null&&!!me().cp682`), E(`[__w,__t]`));
  ok('perto da barraca aparece a bancada', E(`/Bancada do acampamento/.test(${U}.html693(me()))`));
  E(`const p=me(); p.x=__t.x+8; p.y=__t.y;`);
  ok('longe da barraca não aparece', E(`${U}.html693(me())===''&&/Chegue perto/.test(${U}.put693(me()))`));
  E(`const p=me(); p.x=__t.x; p.y=__t.y+1; p.bag.peixe=3; p.bag.carne=4; p.bag.peixe_brasa=0; p.bag.carne_brasa=0; window.__w=${U}.cook693(p);`);
  ok('assa até 5 de cada vez', E(`__w===null&&me().bag.peixe_brasa+me().bag.carne_brasa===5&&me().bag.peixe+me().bag.carne===2`), E(`[__w,me().bag.peixe_brasa,me().bag.carne_brasa]`));
  E(`const p=me(); p.bag.flecha=0; window.__w=${U}.arrows693(p);`);
  ok('faz 4 flechas', E(`__w===null&&me().bag.flecha===4`));
  E(`const p=me(); p.equip.machado='machado_ferro'; p.dur=p.dur||{}; p.dur.machado_ferro=5; window.__w=${U}.fix693(p);`);
  ok('conserta até 60%', E(`__w===null&&me().dur.machado_ferro===Math.round(durMax('machado_ferro')*.6)`), E(`[__w,me().dur.machado_ferro]`));
  ok('acima de 60% não conserta de novo', E(`/acima de 60%/.test(${U}.fix693(me())||'')`));
  E(`const p=me(); for(const k in p.bag) if(k!=='moedas') p.bag[k]=0; p.bag.pedra=4; p.bag.madeira=2; window.__w=${U}.put693(p);`);
  ok('o baú guarda até 20 de peso', E(`__w===null&&${U}.boxW693(me().bx693)<=20&&${U}.boxW693(me().bx693)>=5&&(me().bag.pedra|0)+(me().bx693.pedra|0)===4`), E(`[__w,me().bx693,me().bag.pedra]`));
  E(`window.__w=${U}.take693(me());`);
  ok('pega de volta', E(`__w===null&&!Object.keys(me().bx693).length&&me().bag.pedra===4&&me().bag.madeira===2`), E(`[__w,me().bx693,me().bag.pedra]`));
  E(`const p=me(); const c=p.cp682; p.x=c.x; p.y=c.y+1; p.face=[0,-1];`);
  ok('virado para a barraca, a ação abre o acampamento', E(`(playerTarget(me())||{}).kind==='camp693'`), E(`playerTarget(me())`));
  ok('limpeza do baú corta o que passa de 20', E(`(()=>{ const o=${U}.clean693({pedra:500,moedas:9,xx:3}); return !o.moedas&&!o.xx&&!o.pedra; })()`));
  step(1);
});
