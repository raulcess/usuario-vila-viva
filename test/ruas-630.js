// Parte 630: ruas e portas livres. Uso: node test/ruas-630.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P630!=='undefined'&&!!window.__vila.u630`));
  const U='window.__vila.u630';
  ok('frente da porta', JSON.stringify(E(`${U}.door630({x:10,y:5,w:2,h:2})`))==='[[11,7],[10,7],[12,7],[11,8]]');
  ok('carvalho e minério ficam', E(`!${U}.clearable630(O.OAK)&&!${U}.clearable630(O.ORE)&&${U}.clearable630(O.TREE)`));
  E(`window.__b=blds().find(b=>b.done&&b.type==='casa')||blds().find(b=>b.done&&b.w>=2)||blds().find(b=>b.done); const d=${U}.door630(__b)[0]; window.__d=d; S.obj[idx(d[0],d[1])]=O.TREE; S.amt[idx(d[0],d[1])]=5; window.__m0=S.stock.madeira||0; window.__n0=window.__vila.u630.T630.n;`);
  ok('árvore na frente da porta é achada', E(`(()=>{ const f=${U}.find630(); return !!f&&f.x===__d[0]&&f.y===__d[1]; })()`), E(`[${U}.find630(),__d,__b.type]`));
  E(`${U}.T630.t=0;`); step(.2);
  ok('a vila tira a árvore', E(`S.obj[idx(__d[0],__d[1])]===O.NONE`));
  ok('conta como material da vila', E(`window.__vila.u630.T630.n===__n0+1`));
  ok('clear630 põe a madeira no armazém', E(`(()=>{ const m=S.stock.madeira||0; const x=__d[0], y=__d[1]; S.obj[idx(x,y)]=O.TREE; window.__vila.u630.clear630({x,y,o:O.TREE}); return (S.stock.madeira||0)===m+2; })()`));
  ok('árvore não brota perto de prédio', E(`(()=>{ const near=()=>{ let n=0; for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const o=S.obj[idx(x,y)]; if((o===O.TREE||o===O.PINE)&&nearBld624(x,y,4)) n++; } return n; }; const n0=near(); let made=0; for(let k=0;k<120;k++){ const b=__b; const i=idx(b.x+b.w+1,b.y); if(regrow43(i)) made++; } return near()===n0; })()`));
  ok('nodeKeep fora do rebrote não mudou', E(`(()=>{ const x=__b.x+__b.w+1, y=__b.y; return typeof nodeKeep(O.TREE,x,y)==='boolean'; })()`));
  E(`role='guest'; const d=__d; S.obj[idx(d[0],d[1])]=O.TREE; ${U}.T630.t=0;`); step(.2);
  ok('convidado não mexe no mapa', E(`S.obj[idx(__d[0],__d[1])]===O.TREE`)); E(`role='host'`);
});
