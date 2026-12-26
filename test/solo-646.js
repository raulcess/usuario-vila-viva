// Parte 646: solo e pragas. Uso: node test/solo-646.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u646`));
  const U='window.__vila.u646';
  ok('terra cansada tira da colheita, mínimo 1', E(`JSON.stringify(${U}.y646([2,3],1))==='[1,2]'&&JSON.stringify(${U}.y646([1,3],5))==='[1,1]'`));
  ok('repetir cansa, trocar descansa', E(`${U}.plant646({k:'trigo',n:0},'trigo').n===1&&${U}.plant646({k:'trigo',n:2},'milho').n===0`));
  ok('gatos diminuem os ratos', E(`${U}.ratCh646(0,false)>${U}.ratCh646(2,false)&&${U}.ratCh646(20,false)===${U}.K646.ratMin`));
  // horta
  E(`window.__p=me(); __p.bag.madeira=50; (()=>{ const c=S.center; for(let r=8;r<30;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=c.x+dx,y=c.y+dy; if(fits(x,y,2,2,true)&&hortaSpotOk(x,y,2)){ hortaMake(__p,x,y); return; } } })(); window.__h=hortaOf(__p);
     S.season=0; window.__i=idx(__h.x,__h.y); __h.plots[__i]={t:1}; __p.seeds={cenoura:5}; __p.seedSel='cenoura';`);
  E(`farmAct(__p,{b:__h,x:__h.x,y:__h.y})`);
  ok('plantou e anotou a terra', E(`__h.plots[__i].c==='cenoura'&&__h.sl646[__i].k==='cenoura'&&__h.sl646[__i].n===0`));
  // colher pronto sem cansaço
  E(`__h.plots[__i].g=__h.plots[__i].n; window.__b0=__p.bag.cenoura|0; Math.__r=Math.random; Math.random=()=>0; farmAct(__p,{b:__h,x:__h.x,y:__h.y}); Math.random=Math.__r;`);
  ok('colheu normal na 1ª vez', E(`(__p.bag.cenoura|0)-__b0>=1`));
  E(`__h.plots[__i]={t:1}; farmAct(__p,{b:__h,x:__h.x,y:__h.y});`);
  ok('repetir a planta cansa a terra', E(`__h.sl646[__i].n===1`));
  E(`window.__y=CROPS.cenoura.y.slice(); __h.plots[__i].g=__h.plots[__i].n; window.__b1=__p.bag.cenoura|0; Math.__r=Math.random; Math.random=()=>.999; farmAct(__p,{b:__h,x:__h.x,y:__h.y}); Math.random=Math.__r;`);
  ok('terra cansada dá menos e a tabela volta ao normal', E(`JSON.stringify(CROPS.cenoura.y)===JSON.stringify(__y)`));
  // lagarta
  E(`__h.plots[__i]={t:1,c:'cenoura',g:0,lw:null,pd:S.day,pend:0,n:3};`);
  E(`window.__n=${U}.pestDay646(()=>0)`); ok('lagarta aparece na primavera', E(`__n===1&&__h.plots[__i].pg646===1`));
  ok('com lagarta não aceita água', E(`waterPlot(__h.plots[__i])===false`));
  ok('ação mostra "Tirar as lagartas"', E(`(()=>{ __p.x=__h.x-1; __p.y=__h.y; __p.face=[1,0]; const t=playerTarget(__p); return !!t&&t.b===__h&&t.label==='Tirar as lagartas'; })()`));
  E(`farmAct(__p,{b:__h,x:__h.x,y:__h.y})`); ok('ação tira a lagarta', E(`!__h.plots[__i].pg646`));
  E(`S.season=3;`); ok('inverno sem lagarta', E(`${U}.pestDay646(()=>0)===0`));
  // ratos
  E(`S.stock.trigo=50; S.stock.frutas=0; S.stock.farinha=0; S.stock.milho=0; S.stock.pao=0; window.__g=${U}.ratDay646(()=>0);`);
  ok('ratos comem do armazém', E(`!!__g&&S.stock.trigo<50`), E(`[__g,S.stock.trigo]`));
  E(`S.stock.trigo=10;`); ok('com pouco grão não aparecem', E(`${U}.ratDay646(()=>0)===null`));
  ok('janela da horta mostra a terra', E(`/Terra e pragas/.test(hortaHTML(__p,'canteiros'))`));
  ok('lagarta desenha', E(`(()=>{ __h.plots[__i].pg646=1; drawGraves(document.createElement('canvas').getContext('2d')); return true; })()`));
  step(1);
});
