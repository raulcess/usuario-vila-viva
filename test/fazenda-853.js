// Parte 853: ferramentas de fazenda de mithril e luzita. Uso: node test/fazenda-853.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('as oito ferramentas existem com custo válido',J(`window.__vila.u853.K853.ids.every(k=>ITEMS[k]&&ITEMS[k].tier>=6&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]&&RES.includes(c)))`));
  ok('cada espaço de fazenda tem 2 a mais',J(`['enxada','regador','foice','pa'].every(s=>Object.values(ITEMS).filter(it=>it.slot===s&&it.tier>=6).length>=2)`));
  ok('a foice de mithril colhe mais que a dourada',J(`ITEMS.foice_mithril.b.harvest>ITEMS.foice_ouro.b.harvest`));
  ok('a ferramenta de luzita conta como tier 6',J(`(()=>{ const p=me(); giveItem(p,'pa_luzita'); p.equip.pa='pa_luzita'; return toolTier(p,'pa')>=6&&bonus(p,'dig')>=3; })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
