// Parte 620: o Guardião fala e espera na fogueira. Uso: node test/guardiao-620.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P620!=='undefined'&&!!window.__vila.u620`));
  E(`window.__nx=0; const n0=next566; next566=function(p){ __nx++; __done=false; }; window.__done=false; trProg566=p=>({v:__done?1:0,n:1});
     __p.tr566=trClean566({s:1,d:S.day|0}); window.__T=tr566(__p); __T.old=0; __T.pul=0; __T.s=1;
     var hh=home566(); window.__hx=hh[0]; window.__hy=hh[1];
     function spot(r0,r1){ for(let r=r0;r<=r1;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=Math.round(__hx)+dx, y=Math.round(__hy)+dy; if(Math.max(Math.abs(dx),Math.abs(dy))===r&&walk(x,y)&&!bldAt(x,y)) return [x,y]; } return null; }
     window.__far=spot(10,16); window.__near=spot(1,2); __p.x=__far[0]; __p.y=__far[1]; __p.fx=__p.x; __p.fy=__p.y; __p.moveP=1; G566.x=__p.x; G566.y=__p.y-1;`);
  ok('achei lugar longe e perto', E(`!!__far&&!!__near`), E(`[__far,__near]`));
  step(4);
  ok('durante a missão o Guardião volta para casa', E(`G566.mode==='fica'&&atHome620()`), E(`[G566.mode,G566.x,G566.y,__hx,__hy]`));
  ok('não segue o jogador', E(`Math.hypot(G566.x-__p.x,G566.y-__p.y)>5`));
  E(`__done=true`); step(2);
  ok('missão cumprida longe dele não fecha sozinha', E(`__nx===0`), E(`__nx`));
  ok('a seta aponta para o Guardião', E(`!!G566.arrow&&Math.abs(G566.arrow.x-(__hx-.5))<=1&&Math.abs(G566.arrow.y-__hy)<=1`), E(`G566.arrow`));
  ok('o cartão do topo diz para voltar', E(`goalPick(__p).t.indexOf('Volte ao Guardião')===0`), E(`goalPick(__p)`));
  E(`__p.x=__near[0]; __p.y=__near[1]; __p.fx=__p.x; __p.fy=__p.y;`); step(1);
  ok('chegando perto, entrega a missão', E(`__nx===1`), E(`__nx`));
  E(`__done=false; DLG404=null;`); step(.5);
  ok('perto dele, Espaço vira falar com o Guardião', E(`(playerTarget(__p)||{}).kind`)==='g620', E(`playerTarget(__p)`));
  ok('o mouse em cima dele mostra o Guardião', E(`(hover46(Math.round(G566.x-.5),Math.round(G566.y))||{}).kind`)==='g620', E(`[G566.x,G566.y]`));
  E(`window.__talk=0; const t0=talk566; talk566=function(k){ if(k==='dica620') __talk++; return true; }; lastActAt=0; doAction();`);
  ok('Espaço perto dele mostra a dica', E(`__talk`)===1, E(`__talk`));
  E(`__T.s=0; G566.ola=true;`); ok('stay620 só vale nas missões', E(`!stay620(__p,{s:0})&&stay620(__p,{s:2})`));
});
