// Parte 843: noite com luzes guardadas e vila grande que chega sem travar. Uso: node test/leve-843.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u843', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('blocos fora do pedaço desenhado na hora',J(`(()=>{ const L=${V}.blocks843(32,32,0,0,15,15); return L.length===12&&!L.some(([x,y])=>x<16&&y<16); })()`));
  // vila grande: muita gente e casas
  E(`lobby=false; auto=false; while(S.ents.length<34) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); 0`);
  ok('a vila conta como grande',J(`${V}.big843()`));
  // noite: quantos degradês novos por quadro
  E(`window.__rg843=0; [lctx,ctx].forEach(c=>{ if(c&&c.createRadialGradient&&!c.__rg843){ const f=c.createRadialGradient; c.__rg843=1; c.createRadialGradient=function(){ window.__rg843++; return f.apply(this,arguments); }; } }); S.t=DAY*0.95; 0`);
  step(.1); E(`__rg843=0; 0`); step(.5);
  ok('à noite os buracos de luz não criam degradê novo por luz',J(`darkness()>0&&__rg843<40`),J(`[darkness(),__rg843]`));
  // chegada da vila grande: desenha em volta e o resto aos poucos
  E(`S.t=DAY*0.4; save(); window.__raw843=localStorage.getItem(KEY); 0`);
  ok('ler a vila grande deixa o resto do mapa na fila',J(`(()=>{ const n0=window.__vila.u394.abertura(); loadFrom(__raw843); return rdQ91.length>20&&window.__vila.u394.abertura()>n0; })()`),J('rdQ91.length'));
  for(let i=0;i<40&&J('rdQ91.length')>0;i++) step(.5);
  ok('a fila termina sozinha',J('rdQ91.length')===0,J('rdQ91.length'));
  E(`window.__h1=(()=>{ const d=gctx.getImageData(0,0,W*T,H*T).data; let h=0; for(let i=0;i<d.length;i+=97) h=(h*31+d[i])|0; return h; })(); window.__noSoft843=1; drawAll(); window.__h2=(()=>{ const d=gctx.getImageData(0,0,W*T,H*T).data; let h=0; for(let i=0;i<d.length;i+=97) h=(h*31+d[i])|0; return h; })(); window.__noSoft843=0; 0`);
  ok('depois da fila, o mapa fica igual ao desenhado de uma vez',J('__h1===__h2'),J('[__h1,__h2]'));
});
