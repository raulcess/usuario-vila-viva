// Parte 860: peças a vapor que gastam carvão. Uso: node test/vapor-860.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('as três peças existem e usam engrenagem',J(`window.__vila.u860.K860.ids.every(k=>ITEMS[k]&&ITEMS[k].cost.engrenagem>0&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]))`));
  ok('com carvão a broca rende tudo, sem carvão rende menos',J(`(()=>{ const p=me(); giveItem(p,'broca_vapor'); p.equip.picareta='broca_vapor'; p.bag.carvao=5; const a=bonus(p,'stone'); p.bag.carvao=0; const b=bonus(p,'stone'); return a-b===5; })()`));
  ok('minerar com a broca gasta carvão às vezes',J(`(()=>{ const p=me(); p.bag.carvao=5; p.equip.picareta='broca_vapor'; const R=Math.random; Math.random=()=>.01; try{ wear(p,'picareta'); } finally{ Math.random=R; } return p.bag.carvao===4; })()`));
  ok('as botas de mola gastam 1 carvão por dia',J(`(()=>{ const p=me(); giveItem(p,'botas_mola'); p.equip.botas='botas_mola'; p.bag.carvao=3; try{ newDay(); }catch(e){} return p.bag.carvao===2; })()`));
  ok('aparecem na forja',J(`craftHTML('ferraria',me(),{lvl:3}).includes('Broca a vapor')`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
