// Parte 692: tirolesa. Uso: node test/tirolesa-692.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u692';
  ok('parte carregada', E(`!!${U}`));
  ok('reta sem buracos', E(`(()=>{ const L=${U}.line692(0,0,5,2); return L.length===6&&L[0]+''==='0,0'&&L[5]+''==='5,2'&&L.every((q,i)=>!i||Math.max(Math.abs(q[0]-L[i-1][0]),Math.abs(q[1]-L[i-1][1]))===1); })()`));
  E(`const c=S.center; window.__mx=c.x+18; window.__my=c.y-12; for(let y=__my-4;y<=__my+4;y++) for(let x=__mx-4;x<=__mx+4;x++){ if(!inb(x,y)||bldAt(x,y)) continue; const i=idx(x,y); S.obj[i]=O.NONE; S.ground[i]=G.MOUNT; }
     S.tz692=[]; const p=me(); p.x=__mx; p.y=__my; p.face=[0,1]; p.cl691=1; p.riding=null; p.bag.corda=0; p.bag.barras=0;`);
  ok('sem material não estica', E(`/Faltam materiais/.test(${U}.can692(me(),'vila'))`), E(`${U}.can692(me(),'vila')`));
  E(`const p=me(); p.bag.corda=12; p.bag.barras=4; window.__w=${U}.build692(p,'vila');`);
  ok('estica o cabo até perto da vila', E(`__w===null&&S.tz692.length===1&&walk(S.tz692[0].b[0],S.tz692[0].b[1])&&Math.hypot(S.tz692[0].b[0]-S.center.x,S.tz692[0].b[1]-S.center.y)<Math.hypot(__mx-S.center.x,__my-S.center.y)`), E(`[__w,S.tz692]`));
  ok('gastou 6 cordas e 2 barras', E(`me().bag.corda===6&&me().bag.barras===2`));
  ok('não estica dois cabos no mesmo lugar', E(`/Já tem uma tirolesa/.test(${U}.can692(me(),'vila'))`));
  E(`const p=me(); let best=null,bd=1e9; for(let y=__my-25;y<=__my+25;y++) for(let x=__mx-25;x<=__mx+25;x++){ if(!inb(x,y)) continue; const g=S.ground[idx(x,y)]; if((g===G.GRASS||g===G.SAND||g===G.PATH)&&walk(x,y)){ const d=Math.hypot(x-__mx,y-__my); if(d>=3&&d<bd){ bd=d; best={x,y}; } } } p.x=best?best.x:__mx-5; p.y=best?best.y:__my;`); // chão comum perto da serra (5 casas ao lado às vezes ainda era serra)
  ok('fora da serra não estica', E(`/Suba na serra/.test(${U}.can692(me(),'vila'))`));
  E(`const p=me(); p.x=__mx; p.y=__my;`);
  ok('em pé no começo, a ação é descer', E(`(playerTarget(me())||{}).kind==='zip692'`), E(`playerTarget(me())`));
  E(`const p=me(); window.__z=S.tz692[0]; ${U}.ride692(p,__z); stepTo(p,__mx+1,__my,.2); window.__blk=(p.x===__mx&&p.y===__my); for(let k=0;k<200&&${U}.riding();k++) ${U}.step692();`);
  ok('durante a descida o teclado não mexe o personagem', E(`__blk`));
  ok('chegou no fim do cabo', E(`me().x===__z.b[0]&&me().y===__z.b[1]&&!${U}.riding()`), E(`[me().x,me().y,__z.b]`));
  E(`window.__w=${U}.strike692(me(),__z.id);`);
  ok('desmontar devolve 3 cordas', E(`__w===null&&!S.tz692.length&&me().bag.corda===9`));
  ok('limpeza do save', E(`${U}.clean692([{a:[1,2],b:[3,4],o:5,on:'<b>x',id:'abc'},{a:[1]},null]).length===1`));
  ok('desenho e Personagem não quebram', E(`${U}.draw692({fillRect(){},set fillStyle(v){}},1,0,0,W-1,H-1)>=0&&/Tirolesa/.test(${U}.html692(me()))`));
  step(1);
});
