// Parte 637: área protegida da vila. Uso: node test/area-637.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P637!=='undefined'&&!!window.__vila.u637`));
  const U='window.__vila.u637';
  ok('torre 9, poste 4', E(`${U}.rad637('torre')===9&&${U}.rad637('poste')===4&&${U}.rad637('casa')===0`));
  ok('dentro do círculo', E(`${U}.inCircles637(3,4,[[0,0,5]])&&!${U}.inCircles637(6,0,[[0,0,5]])`));
  E(`window.__R=vr624(); const c=S.center; window.__tx=c.x+Math.round(__R)+6; window.__ty=c.y; for(let y=__ty-2;y<=__ty+2;y++) for(let x=__tx-2;x<=__tx+2;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; } const b=addBld('torre',__tx,__ty,true,'vila'); window.__b=b; window.__vila.u637.circles637&&(()=>{})();`);
  ok('torre criada fora da vila', E(`!!__b&&Math.hypot(__tx-S.center.x,__ty-S.center.y)>__R`));
  E(`window.__vila.u637.circles637(); `); E(`(()=>{ const x=__tx+3, y=__ty; window.__pt=[x,y]; })()`);
  step(4.2);
  ok('perto da torre, bicho não nasce', E(`bad624(__pt[0],__pt[1])`));
  ok('longe da torre e da vila, pode nascer', E(`(()=>{ for(let k=0;k<500;k++){ const x=(Math.random()*W)|0, y=(Math.random()*H)|0; if(!bad624(x,y)) return true; } return false; })()`));
  E(`window.__n=0; MAPG145={ox:0,oy:0,Z:4,sz:W}; const cv=document.getElementById('mapCanvas'); const C=new Proxy({},{get:(o,k)=>k==='arc'?()=>{ window.__n++; }:(k in o?o[k]:()=>{}),set:(o,k,v)=>{ o[k]=v; return true; }}); cv.getContext=()=>C; window.__vila.u637.mapDraw637();`);
  ok('desenha a área e o círculo da torre no mapa', E(`window.__n`)>=2, E(`window.__n`));
});
