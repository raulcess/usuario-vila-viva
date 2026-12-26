// Parte 631: contorno no que está embaixo do mouse. Uso: node test/contorno-631.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P631!=='undefined'&&!!window.__vila.u631`));
  const U='window.__vila.u631';
  ok('caixa em volta do desenho', JSON.stringify(E(`${U}.box631(2,3,false)`))===JSON.stringify({x:2*16+8-7.5,y:3*16+15-20,w:15,h:20}), E(`[${U}.box631(2,3,false),T]`));
  ok('chefe tem caixa maior', E(`${U}.box631(0,0,true).w>${U}.box631(0,0,false).w`));
  ok('vermelho para perigoso', JSON.stringify(E(`${U}.col631('hunt',true)`))==='[255,96,80]');
  E(`window.__a=mkAnimal('javali',__p.x+1,__p.y); __a.hp=5; S.animals.push(__a); animalGrid.set(idx(__a.x,__a.y),__a); mouse46.on=true; mouse46.h={kind:'hunt',x:__a.x,y:__a.y};
     window.__C=new Proxy({},{get:(o,k)=>k==='stroke'?()=>{ window.__s++; }:k==='strokeRect'?()=>{ window.__rect++; }:(k in o?o[k]:()=>{}),set:(o,k,v)=>{ o[k]=v; return true; }}); window.__s=0; window.__rect=0; mouseOK46=()=>true; hoverTick46=()=>{};`);
  ok('acha o bicho embaixo do mouse', E(`${U}.who631(mouse46.h).e===__a&&${U}.who631(mouse46.h).host`));
  E(`hover46Draw(__C,1)`);
  ok('desenha os cantos', E(`window.__s`)>=1, E(`window.__s`));
  ok('sem o quadrado antigo da casa', E(`window.__rect`)===0, E(`window.__rect`));
  E(`mouse46.h={kind:'gather',x:1,y:1,label:'x'}; window.__s=0;`); E(`hover46Draw(__C,1)`);
  ok('árvore continua com o destaque antigo', E(`window.__s`)===0&&E(`window.__rect`)>=1, E(`[window.__s,window.__rect]`));
});
