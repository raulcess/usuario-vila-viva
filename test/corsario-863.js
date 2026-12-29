// Parte 863: peças de corsário dos naufrágios. Uso: node test/corsario-863.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('o material e as três peças existem',J(`!!LABEL.madeira_naufragio&&RES.includes('madeira_naufragio')&&window.__vila.u863.K863.ids.every(k=>ITEMS[k]&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]&&RES.includes(c)))`));
  ok('o naufrágio dá madeira de naufrágio',J(`(()=>{ const p=me(); p.bag={}; DG={nv:{d:1},loot:{},px:2,py:2,mon:[]}; const R=Math.random; Math.random=()=>.01; try{ gift742('wreck'); } finally{ Math.random=R; } const n=p.bag.madeira_naufragio|0; DG=null; return n>=2; })()`));
  ok('o sabre é espada e não passa de 5',J(`ITEMS.sabre_corsario.b.cat458==='espada'&&ITEMS.sabre_corsario.b.dmg<=5`));
  ok('aparecem na forja e na alfaiataria',J(`craftHTML('ferraria',me(),{lvl:3}).includes('Sabre de corsário')&&craftHTML('alfaiataria',me(),{lvl:3}).includes('Chapéu de capitão')`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
