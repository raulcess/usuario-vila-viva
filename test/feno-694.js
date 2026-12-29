// Parte 694: feno e palheiro. Uso: node test/feno-694.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u694';
  ok('parte carregada', E(`!!${U}&&LABEL.feno==='Feno'&&FARM_B.celeiro.feed.includes('feno')`));
  ok('palheiros juntam 6 por dia, nada no inverno, até 120', E(`${U}.gain694(0,2,0)===12&&${U}.gain694(3,2,0)===0&&${U}.gain694(1,1,118)===2&&${U}.gain694(1,0,0)===0`));
  ok('feno vai para os abrigos em ordem enquanto dá', E(`(()=>{ const L=[{id:1,an:[{k:'vaca'},{k:'cabra'}]},{id:2,an:[{k:'galinha'}]}]; const a=${U}.winter694(L,2), b=${U}.winter694(L,3), c=${U}.winter694(L,1); return a.ok.has(1)&&!a.ok.has(2)&&a.used===2&&b.ok.size===2&&b.used===3&&c.ok.has(2)&&!c.ok.has(1)&&c.used===1; })()`));
  E(`const c=S.center; window.__cb=null; for(let r=6;r<30&&!__cb;r++) for(let dy=-r;dy<=r&&!__cb;dy++) for(let dx=-r;dx<=r&&!__cb;dx++){ const x=c.x+dx,y=c.y+dy; if(Math.max(Math.abs(dx),Math.abs(dy))===r&&fits(x,y,2,2,true)){ clear282(x,y,2,2); __cb=addBld('celeiro',x,y,true,'vila'); } }
     __cb.an=[{k:'vaca',n:'Mimosa',bd:10},{k:'ovelha',n:'Nuvem',bd:10}]; __cb.fd=20; __cb.out={};`);
  ok('celeiro de teste', E(`!!__cb`));
  E(`Object.assign(S.stock,{madeira:200,tabuas:200}); window.__p=${U}.plan694();`);
  ok('a vila planeja um palheiro perto dos bichos', E(`!!__p&&__p.type==='palheiro'&&Math.hypot(__p.x-__cb.x,__p.y-__cb.y)<10`));
  E(`completeBld(__p); S.season=1; S.stock.feno=0; window.__g=${U}.day694();`);
  ok('no verão o palheiro junta feno', E(`__g===6&&S.stock.feno===6`));
  E(`S.season=3; S.stock.feno=0; farmDaily(); window.__L=${U}.last();`);
  ok('no inverno sem feno o abrigo fica na metade', E(`__L.half>=1&&__L.ok===0`), E(`__L`));
  E(`S.stock.feno=10; window.__f0=S.stock.feno; farmDaily(); window.__L=${U}.last();`);
  ok('com feno os bichos ficam quentes e o feno é gasto', E(`__L.half===0&&__L.ok>=1&&S.stock.feno<=__f0-2`), E(`[__L,S.stock.feno]`));
  ok('o multiplicador volta ao normal depois do dia', E(`guestMul(__cb).m>=1`));
  // capim (procura um lugar em que nada mais, como o quadro de missões, fique na frente do capim)
  E(`S.season=1; const p=me(); p.equip.foice='foice_cobre'; let t=null; for(let r=8;r<30&&!t;r++) for(let a=0;a<16&&!t;a++){ const x=Math.round(S.center.x+Math.cos(a/16*6.28)*r), y=Math.round(S.center.y+Math.sin(a/16*6.28)*r); if(inb(x,y)&&S.ground[idx(x,y)]===G.GRASS&&S.obj[idx(x,y)]===O.NONE&&!bldAt(x,y)&&inb(x-1,y)&&walk(x-1,y)){ p.x=x-1; p.y=y; p.face=[1,0]; const q=playerTarget(p); if(q&&q.kind==='feno694') t={x,y}; } } p.x=t.x-1; p.y=t.y; p.face=[1,0]; p.bag.feno=0; window.__t=t;`);
  ok('com foice, virado para a grama, corta capim', E(`(playerTarget(me())||{}).kind==='feno694'`), E(`[playerTarget(me()),__t]`));
  E(`const p=me(); for(let k=0;k<25;k++){ const t=playerTarget(p); if(t&&t.kind==='feno694') ${U}.cut694(p,t); }`);
  ok('até 20 feno por dia', E(`me().bag.feno===20`));
  ok('painéis não quebram', E(`/Feno no armazém/.test(bldPanel(__p,me()))&&/Feno/.test(governoHTML(me(),false))`));
  ok('desenho não quebra', E(`(${U}.draw694({fillRect(){},set fillStyle(v){}},__p,0,0),true)`));
  step(1);
});
