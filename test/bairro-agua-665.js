// Parte 665: bairro na água. Uso: node test/bairro-agua-665.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u665', P='window.__vila.u664';
  ok('parte carregada', E(`!!${U}`));
  ok('teto cresce na Pequena cidade', E(`${U}.cap665(1)===48&&${U}.cap665(4)===64`));
  ok('precisa quando falta chão', E(`${U}.need665(true,false,false,0,1)&&!${U}.need665(true,true,false,0,1)`));
  ok('cais pede um píer pequeno', E(`${U}.need665(false,true,true,0,2)&&!${U}.need665(false,true,true,12,2)&&!${U}.need665(false,true,true,0,1)`));
  ok('para no teto', E(`!${U}.need665(true,false,true,48,1)`));
  // um lago raso perto do centro (o mapa é sorteado)
  E(`(()=>{ const c=S.center; for(let y=c.y+8;y<c.y+14;y++) for(let x=c.x-4;x<c.x+4;x++){ const i=idx(x,y); if(bldAt(x,y)) continue; S.obj[i]=O.NONE; S.ground[i]=G.WATER; } for(let x=c.x-4;x<c.x+4;x++){ const i=idx(x,c.y+7); if(!bldAt(x,c.y+7)&&S.ground[i]<=G.WATER){ S.ground[i]=G.GRASS; S.obj[i]=O.NONE; } } })();`);
  E(`window.__b=${U}.block665();`);
  ok('acha um bloco de água rasa na beira', E(`!!__b&&__b.t.length>0`), E(`__b`));
  E(`S.pb665=__b; S.stock.tabuas=200;`);
  ok('primeiro pedaço encosta na terra', E(`(()=>{ const s=${U}.next665(__b); return !!s&&${P}.can664(s.x,s.y)===null; })()`));
  E(`for(let k=0;k<30;k++){ const s=${U}.next665(__b); if(!s) break; ${U}.build665(s.x,s.y); }`);
  ok('o bloco virou píer e gastou tábuas', E(`__b.t.every(i=>${P}.deck664(i))&&S.stock.tabuas===200-3*__b.t.length`), E(`[S.stock.tabuas,__b.t.length]`));
  E(`S.stock.tabuas=16;`); ok('guarda tábuas no armazém', E(`!${U}.build665(0,0)`));
  // casa sem chão vai para o píer
  ok('acha lugar de casa em cima do píer', E(`(()=>{ const s=${U}.deckSpot665(2,2); return !!s&&${P}.deck664(idx(s.x,s.y)); })()`), E(`${U}.deckSpot665(2,2)`));
  E(`window.__fs=findSpot; window.__s2=${U}.deckSpot665(2,2);`);
  ok('findSpot usa o píer quando não há chão', E(`(()=>{ const f0=fits; fits=function(x0,y0,w,h,m){ for(let y=y0;y<y0+h;y++) for(let x=x0;x<x0+w;x++) if(!${P}.deck664(idx(x,y))) return false; return f0.apply(this,arguments); }; const r=findSpot(2,2); fits=f0; return !!r&&${P}.deck664(idx(r.x,r.y)); })()`));
  // pescador em palafita
  E(`window.__f=S.ents.find(e=>e.id!==S.ctrl&&!PROF[e.prof].child); __f.prof='pescador'; window.__hb={id:9999,type:'casa',x:__s2.x,y:__s2.y,w:2,h:2,done:true}; S.blds[9999]=__hb; __f.homeId=9999;`);
  ok('pescador de palafita pesca mais rápido', E(`(()=>{ const a=workTime(__f,2,'pescador'); delete __f.homeId; const b=workTime(__f,2,'pescador'); __f.homeId=9999; return a<b; })()`));
  ok('governo mostra o bairro na água', E(`/Bairro na água/.test(governoHTML(me(),true))`));
  E(`delete S.blds[9999]; delete __f.homeId; S.pb665=null; S.stock.tabuas=200;`);
  E(`${U}.tick665();`);
  step(3);
});
