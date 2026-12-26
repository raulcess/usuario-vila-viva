// Parte 641: ruas de pedra. Uso: node test/ruas-641.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u641`));
  const U='window.__vila.u641';
  ok('quer cascalho com movimento', E(`${U}.want641(0,30,1)===1&&${U}.want641(0,5,1)===0`));
  ok('pedra só do Vilarejo em diante', E(`${U}.want641(1,80,2)===0&&${U}.want641(1,80,3)===2`));
  ok('piso de jogador não é mexido', E(`${U}.want641(-1,500,5)===0`));
  ok('barro só na chuva e em terra', E(`${U}.mud641('chuva',G.PATH,null)&&!${U}.mud641('sol',G.PATH,null)&&!${U}.mud641('chuva',G.PATH,['cascalho',0,0])`));
  ok('alegria cresce e tem teto', E(`${U}.joy641(10)===0&&${U}.joy641(50)===2&&${U}.joy641(999)===4`));
  // uma casa de rua perto do centro
  E(`window.__t=(()=>{ const c=S.center; for(let r=2;r<20;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=c.x+dx,y=c.y+dy; if(!inb(x,y)) continue; const i=idx(x,y); if(S.ground[i]===G.GRASS&&S.obj[i]===O.NONE&&!bldAt(x,y)&&!(S.dec136||{})[i]) return [x,y]; } return null; })(); S.ground[idx(__t[0],__t[1])]=G.PATH; window.__i=idx(__t[0],__t[1]);`);
  E(`for(let k=0;k<25;k++) footstep(__t[0],__t[1]);`);
  ok('passos contam na rua', E(`(S.tr641[__i]|0)>=25`));
  E(`S.stock.pedra=100; S.stock.cascalho=0;`);
  ok('acha a rua para calçar', E(`(()=>{ const s=${U}.spot641(); return !!s; })()`), E(`${U}.spot641()`));
  E(`S.era=1;`); ok('calça com cascalho e gasta pedra', E(`${U}.put641(__t[0],__t[1],1)&&S.dec136[__i].f[0]==='cascalho'&&S.stock.pedra===99`), E(`[S.dec136[__i],S.stock.pedra]`));
  ok('conta calçada', E(`${U}.count641().c>=1`));
  ok('não vira pedra antes do Vilarejo', E(`!${U}.put641(__t[0],__t[1],2)`));
  E(`S.era=3;`); ok('vira pedra no Vilarejo', E(`${U}.put641(__t[0],__t[1],2)&&S.dec136[__i].f[0]==='estrada_pedra'&&S.stock.pedra===97`));
  E(`S.weather='chuva';`); ok('rua de pedra não perde a pressa na chuva', E(`road159(__t[0],__t[1])<1`));
  E(`S.dec136[__i].f=null; dec136Rebuild();`); ok('rua de terra na chuva vira barro', E(`road159(__t[0],__t[1])===1`));
  E(`S.weather='sol';`); ok('rua de terra com sol continua rápida', E(`road159(__t[0],__t[1])<1`));
  E(`S.dec136[__i].f=['cascalho',0,0];`); ok('piso de jogador não é trocado', E(`!${U}.put641(__t[0],__t[1],2)`));
  E(`S.tr641={1:2,2:50}; ${U}.daily641();`); ok('movimento esfria de um dia para o outro', E(`!S.tr641[1]&&S.tr641[2]===30`));
  ok('governo mostra as ruas', E(`/Ruas calçadas/.test(governoHTML(me(),true))`));
  step(1);
});
