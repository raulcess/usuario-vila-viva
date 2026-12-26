// Parte 681: maré. Uso: node test/mare-681.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u681';
  ok('parte carregada', E(`!!${U}`));
  ok('duas marés baixas por dia', E(`(()=>{ let n=0, prev=false; for(let h=0;h<24;h+=.25){ const l=${U}.low681(5,h); if(l&&!prev) n++; prev=l; } return n===2; })()`));
  ok('a hora da maré muda de um dia para o outro', E(`${U}.phase681(1,3)!==${U}.phase681(2,3)`));
  E(`window.__setLow=(low)=>{ const off=(S.day*${U}.K681.shift)%${U}.K681.per; const h=low?off+1:off+6; S.t=Math.floor(S.t)+(((h-6)%24+24)%24)/24; };`);
  E(`__setLow(true);`);
  ok('dá para pôr a maré baixa no teste', E(`${U}.lowNow681()`));
  E(`window.__vila.u681.reset(); window.__Tt=[...${U}.tide681()];`);
  ok('a praia tem casas de maré', E(`__Tt.length>10`), E(`__Tt.length`));
  ok('casas de maré são água rasa do mar encostada na areia', E(`__Tt.every(i=>S.ground[i]===G.WATER)`));
  ok('na maré baixa dá para andar no baixio', E(`walk(__Tt[0]%W,(__Tt[0]/W)|0)`));
  E(`__setLow(false);`);
  ok('na maré alta não dá', E(`!walk(__Tt[0]%W,(__Tt[0]/W)|0)`));
  ok('lago dentro da ilha não tem maré', E(`(()=>{ const c=S.center; const x=c.x+12, y=c.y+12; for(let yy=y-2;yy<=y+2;yy++) for(let xx=x-2;xx<=x+2;xx++){ if(!bldAt(xx,yy)){ S.ground[idx(xx,yy)]=(Math.abs(xx-x)<=1&&Math.abs(yy-y)<=1)?G.WATER:G.SAND; S.obj[idx(xx,yy)]=O.NONE; } } ${U}.reset(); return !${U}.tide681().has(idx(x,y)); })()`));
  // achados
  E(`__setLow(true); delete S.mr681; window.__h=${U}.host681();`);
  ok('a maré baixa espalha achados', E(`__h==='espalha'&&S.mr681.k.length>=4`), E(`[__h,S.mr681]`));
  ok('achados ficam na areia da maré', E(`S.mr681.k.every(f=>${U}.tideAt681(f.i))`));
  ok('não espalha de novo na mesma maré', E(`${U}.host681()===null`));
  E(`window.__f=S.mr681.k[0]; const p=me(); p.x=__f.i%W; p.y=(__f.i/W)|0; window.__b0=p.bag[__f.r]|0; window.__got=${U}.take681(p);`);
  ok('passar por cima pega o achado', E(`__got===__f.r&&(me().bag[__f.r]|0)>__b0&&!S.mr681.k.includes(__f)`), E(`[__got,__f]`));
  E(`__setLow(false);`);
  ok('a maré sobe e quem está no baixio volta para a praia', E(`${U}.push681(me())&&walk(Math.round(me().x),Math.round(me().y))`));
  ok('o mar leva o que ficou', E(`${U}.host681()==='leva'&&S.mr681.k.length===0`));
  ok('ficha mostra a maré', E(`/Maré (alta|baixa)/.test(${U}.info681())`));
  ok('save e limpeza', E(`(()=>{ const d=snapshot(); const c=${U}.clean681({c:1,k:[{i:5,r:'concha'},{i:-1,r:'concha'},{i:6,r:'ouro'}]}); return !!d.mr681&&c.k.length===1; })()`));
  step(2);
});
