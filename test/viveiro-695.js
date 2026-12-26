// Parte 695: viveiro de peixes. Uso: node test/viveiro-695.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u695';
  ok('parte carregada', E(`!!${U}&&!!BD.viveiro`));
  ok('pares dão filhotes; filhotes viram adultos em 3 dias', E(`(()=>{ const v={a:{carpa:4,truta:1},f:[]}; const r=${U}.day695v(v,10,()=>0); const ok1=r.born===2&&v.f.length===1&&v.f[0].n===2&&v.f[0].k==='carpa'; ${U}.day695v(v,12,()=>1); const ok2=v.a.carpa===4; ${U}.day695v(v,13,()=>1); return ok1&&ok2&&v.a.carpa===6&&!v.f.length; })()`));
  ok('não passa de 16 adultos (filhote espera)', E(`(()=>{ const v={a:{peixe:15},f:[{k:'peixe',n:3,d:0}]}; ${U}.day695v(v,5,()=>1); return v.a.peixe===16&&v.f.length===1&&v.f[0].n===2; })()`));
  ok('tirar guarda pelo menos 4', E(`(()=>{ const v={a:{carpa:3,peixe:2},f:[]}; const o=${U}.harvest695(v,5); return (o.carpa|0)===1&&${U}.adults695(v)===4; })()`));
  ok('limpeza do save', E(`(()=>{ const o=${U}.clean695({a:{carpa:30,atum:4},f:[{k:'truta',n:50,d:2},{k:'x',n:1}]}); return o.a.carpa===16&&!o.a.atum&&o.f.length===1&&o.f[0].n===12; })()`));
  // lago perto da vila e o plano
  E(`const c=S.center; window.__lx=c.x+12; window.__ly=c.y+9; for(let y=__ly-4;y<=__ly+4;y++) for(let x=__lx-4;x<=__lx+4;x++){ if(!inb(x,y)||bldAt(x,y)) continue; S.obj[idx(x,y)]=O.NONE; S.ground[idx(x,y)]=(Math.abs(x-__lx)<=1&&Math.abs(y-__ly)<=1)?G.WATER:G.GRASS; }
     S.era=2; blds().filter(b=>b.type==='viveiro').forEach(b=>{ delete S.blds[b.id]; }); Object.assign(S.stock,{pedra:200,tabuas:200}); window.__b=${U}.plan695();`);
  ok('a vila cava o viveiro na beira da água', E(`!!__b&&__b.type==='viveiro'&&${U}.water695(__b.x,__b.y,2,2)`), E(`__b&&[__b.x,__b.y]`));
  E(`completeBld(__b); const p=me(); p.bag.carpa=5; p.bag.atum=2; window.__w=${U}.put695(__b,p,'carpa'); window.__w2=${U}.put695(__b,p,'atum');`);
  ok('solta peixe de água doce, recusa peixe do mar', E(`__w===null&&__b.vv695.a.carpa===5&&me().bag.carpa===0&&!!__w2&&me().bag.atum===2`), E(`[__w,__w2]`));
  E(`const p=me(); p.bag.carpa=0; for(let k=0;k<5;k++) ${U}.take695(__b,p);`);
  ok('pegar respeita os 4 que ficam', E(`me().bag.carpa===1&&__b.vv695.a.carpa===4`), E(`[me().bag.carpa,__b.vv695]`));
  E(`__b.vv695={a:{carpa:10},f:[]}; S.stock.carpa=0; window.__g=${U}.day695();`);
  ok('com o tanque cheio os pescadores tiram para o armazém', E(`__g>=2&&S.stock.carpa>=2`), E(`[__g,S.stock.carpa]`));
  ok('painel não quebra', E(`/peixes adultos/.test(bldPanel(__b,me()))`));
  ok('desenho não quebra', E(`(${U}.draw695({fillRect(){},set fillStyle(v){}},__b,0,0),true)`));
  step(1);
});
