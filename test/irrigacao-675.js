// Parte 675: irrigação na sua horta. Uso: node test/irrigacao-675.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u675', I='window.__vila.u674';
  ok('parte carregada', E(`!!${U}&&!!TOOLS559.vala`));
  ok('menu de terreno tem a vala', E(`/Vala de irrigação/.test(html559(me()))`));
  ok('vala é de graça', E(`Object.keys(cost559('vala')).length===0`));
  ok('canteiro sem rega hoje precisa', E(`${U}.needs675({c:'x',lw:1},2)&&!${U}.needs675({c:'x',lw:2},2)&&!${U}.needs675({},2)`));
  // horta do jogador a 4 casas de um lago
  E(`const c=S.center; for(let y=c.y+4;y<=c.y+14;y++) for(let x=c.x-8;x<=c.x+8;x++){ const i=idx(x,y); if(!bldAt(x,y)){ S.ground[i]=G.GRASS; S.obj[i]=O.NONE; } }
     for(let y=c.y+13;y<=c.y+14;y++) for(let x=c.x-8;x<=c.x+8;x++){ const i=idx(x,y); if(!bldAt(x,y)) S.ground[i]=G.WATER; }
     window.__hb=addBld('horta',c.x-1,c.y+6,true,'player'); __hb.own=me().id; __hb.plots={}; window.__ck=Object.keys(CROPS).find(k=>CROPS[k].s&&CROPS[k].s.includes(S.season))||Object.keys(CROPS)[0];
     for(let y=__hb.y;y<__hb.y+__hb.h;y++) for(let x=__hb.x;x<__hb.x+__hb.w;x++) __hb.plots[idx(x,y)]={c:__ck,g:0,lw:null};`);
  ok('horta longe da água não é irrigada', E(`${U}.irrigated675(__hb).length===0`), E(`[__hb.x,__hb.y,__hb.w,__hb.h]`));
  // vala da horta até a água, pela ferramenta de verdade
  E(`window.__vx=__hb.x+__hb.w; for(let y=__hb.y;y<=S.center.y+12;y++){ const r=apply559('vala',__vx,y,me()); }`);
  ok('a vala ficou ligada à água', E(`${I}.wetVala674(idx(__vx,__hb.y))`));
  ok('canteiros perto da vala são irrigados', E(`${U}.irrigated675(__hb).length>0`));
  E(`window.__n=${U}.day675();`);
  ok('a irrigação rega sozinha de manhã', E(`__n>0&&${U}.irrigated675(__hb).every(pl=>pl.lw===S.day)`), E(`[__n,Object.values(__hb.plots)]`));
  ok('não rega duas vezes no dia', E(`${U}.day675()===0`));
  ok('usar de novo desmonta', E(`(apply559('vala',__vx,__hb.y,me()), !${I}.vala674(idx(__vx,__hb.y)))`));
  ok('janela da horta fala da irrigação', E(`(()=>{ const p=me(); const old=window.hortaOf; return /rrigação/.test(hortaHTML(p,'canteiros')); })()`), E(`hortaHTML(me(),'canteiros').slice(0,600)`));
  step(2);
});
