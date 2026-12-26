// Parte 664: palafitas e píeres. Uso: node test/palafitas-664.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u664';
  ok('parte carregada', E(`!!${U}&&!!TOOLS559.pier`));
  ok('menu de terreno tem o píer', E(`/Píer de madeira/.test(html559(me()))`));
  // água rasa encostada na terra, 3 casas em linha
  E(`window.__w=(()=>{ for(let y=3;y<H-4;y++) for(let x=3;x<W-6;x++){ const g=i=>S.ground[i]; const a=idx(x,y),b=idx(x+1,y),c=idx(x+2,y),d=idx(x+3,y); if((g(a)===G.SAND||g(a)===G.GRASS)&&S.obj[a]===O.NONE&&g(b)===G.WATER&&g(c)===G.WATER&&g(d)===G.WATER&&S.obj[b]===O.NONE&&S.obj[c]===O.NONE&&S.obj[d]===O.NONE&&!bldAt(x,y)&&g(idx(x+2,y-1))<=G.WATER&&g(idx(x+2,y+1))<=G.WATER) return [x,y]; } return null; })();`);
  ok('achou água rasa na beira', E(`!!__w`));
  E(`window.__x=__w[0]+1; window.__y=__w[1];`);
  ok('água não é caminho antes do píer', E(`!walk(__x,__y)&&!canPlace(__x,__y)`));
  ok('longe da terra não dá', E(`!!${U}.can664(__x+1,__y)`));
  ok('na beira dá', E(`${U}.can664(__x,__y)===null`), E(`${U}.can664(__x,__y)`));
  ok('custa 3 tábuas', E(`cost559('pier').tabuas===3`));
  E(`${U}.put664(__x,__y);`);
  ok('vira píer: dá para andar e construir', E(`walk(__x,__y)&&canPlace(__x,__y)&&S.ground[idx(__x,__y)]===G.WATER`));
  ok('o próximo encosta no píer', E(`${U}.can664(__x+1,__y)===null&&!${U}.put664(__x+1,__y).err&&walk(__x+1,__y)`));
  ok('desenho do píer não quebra', E(`(${U}.draw664(gctx,__x,__y),drawGround(__x,__y),true)`));
  // ação de verdade com o jogador
  E(`const p=me(); p.x=__x+1; p.y=__y; p.face=[1,0]; p.bag.tabuas=10; window.__u=window.__vila.u559; __u.set({k:'pier'});`);
  ok('a ação faz píer e gasta tábuas', E(`(act559(me()), (me().bag.tabuas===7&&!!S.pf664[idx(__x+2,__y)]))`), E(`[me().bag.tabuas,S.pf664]`));
  E(`__u.set({k:'pier'}); me().x=__x+1; me().y=__y; me().face=[1,0];`);
  ok('a ação desmonta e devolve 2', E(`(act559(me()), (me().bag.tabuas===9&&!S.pf664[idx(__x+2,__y)]))`), E(`[me().bag.tabuas,S.pf664]`));
  E(`me().bag.tabuas=0; __u.set({k:'pier'}); me().face=[1,0];`);
  ok('sem tábuas avisa', E(`(act559(me()), !S.pf664[idx(__x+2,__y)])`));
  // casa sobre palafita
  E(`${U}.put664(__x+2,__y); for(let dy=1;dy<=2;dy++) for(let dx=0;dx<3;dx++){ const i=idx(__x+dx,__y+dy); if(S.ground[i]===G.WATER&&S.obj[i]===O.NONE) S.pf664[i]=1; }`);
  ok('casa toda no píer é palafita', E(`${U}.stilt664({x:__x,y:__y,w:1,h:1})&&!${U}.stilt664({x:__w[0],y:__w[1],w:1,h:1})`));
  ok('salvar guarda o píer', E(`(()=>{ const d=snapshot(); return d.pf664&&d.pf664[idx(__x,__y)]===1; })()`));
  E(`${U}.sync664();`);
  step(2);
});
