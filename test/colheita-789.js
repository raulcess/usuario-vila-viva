// Parte 789: colher só redesenha o mapa quando a coisa muda. Uso: node test/colheita-789.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  // conta os redesenhos de verdade: chamadas menos as que a Parte 789 pulou
  E(`window.__rd0=0; { const r=redrawArea; redrawArea=function(){ __rd0++; return r.apply(this,arguments); }; } Object.defineProperty(window,'__rd789',{get(){ return __rd0-window.__vila.u789.R789.skip; },set(v){ __rd0=v+window.__vila.u789.R789.skip; },configurable:true}); 0`);
  const put=(o,amt)=>`(()=>{ const c=S.center; for(let r=4;r<30;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=c.x+dx,y=c.y+dy; if(!inb(x,y)) continue; const i=idx(x,y); if(S.obj[i]===O.NONE&&S.ground[i]===G.GRASS&&!S.bmap[i]&&!(S.dec136||{})[i]){ S.obj[i]=${o}; S.amt[i]=${amt}; return [x,y]; } } return null; })()`;
  const t=J(put('O.TREE',5));
  ok('achou lugar para a árvore',!!t,t);
  const a=J(`(()=>{ __rd789=0; const r=harvest(${t[0]},${t[1]},1,1); return {r:!!r,rd:__rd789,obj:S.obj[idx(${t[0]},${t[1]})],amt:S.amt[idx(${t[0]},${t[1]})]}; })()`);
  ok('colher um pouco da árvore dá madeira e não redesenha',a.r&&a.rd===0&&a.obj===J('O.TREE')&&a.amt===4,a);
  const b=J(`(()=>{ __rd789=0; S.amt[idx(${t[0]},${t[1]})]=1; harvest(${t[0]},${t[1]},1,1); return {rd:__rd789,obj:S.obj[idx(${t[0]},${t[1]})]}; })()`);
  ok('a árvore que vira toco é redesenhada',b.rd>=1&&b.obj===J('O.STUMP'),b);
  const u=J(put('O.BUSH',3));
  const c=J(`(()=>{ __rd789=0; harvest(${u[0]},${u[1]},1,1); const r1=__rd789; S.amt[idx(${u[0]},${u[1]})]=1; harvest(${u[0]},${u[1]},1,1); return {r1,r2:__rd789-r1,obj:S.obj[idx(${u[0]},${u[1]})]}; })()`);
  ok('arbusto: tirar fruta não redesenha, ficar sem fruta redesenha',c.r1===0&&c.r2>=1&&c.obj===J('O.BUSHE'),c);
  const h=J(put('O.HIVE',2));
  ok('colmeia continua redesenhando (o desenho muda com o mel)',J(`(()=>{ __rd789=0; harvest(${h[0]},${h[1]},1,1); return __rd789>=1; })()`)===true);
  ok('fora da colheita o redesenho continua igual',J(`(()=>{ __rd789=0; redrawArea(${t[0]},${t[1]},${t[0]},${t[1]}); return __rd789===1&&window.__vila.u789.R789.cur===null; })()`)===true);
  // a árvore colhida continua com a mesma cara na tela
  ok('a árvore colhida fica igual na tela',J(`(()=>{ const x=${t[0]}+0, y=${t[1]}+0; const t2=${put('O.TREE',5)}; const g=()=>Array.from(octx.getImageData(t2[0]*T-T,t2[1]*T-T*3,T*3,T*5).data).join(); redrawArea(t2[0],t2[1],t2[0],t2[1]); const a=g(); harvest(t2[0],t2[1],1,1); window.__vila.u789.K789.on=false; const b0=g(); redrawArea(t2[0],t2[1],t2[0],t2[1]); const b=g(); window.__vila.u789.K789.on=true; return a===b0&&b0===b; })()`)===true);
  // na vila modelo, moradores colhendo quase não redesenham
  E(`mySala101=()=>'praca'; window.__vila.u729.build729(); window.__vila.u789.R789.skip=0; __rd789=0; 0`);
  step(20);
  const m=J(`({skip:window.__vila.u789.R789.skip,rd:__rd789})`);
  ok('na vila modelo a colheita deixou de redesenhar à toa',m.skip>5,m);
  let err=null; for(let i=0;i<10;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
