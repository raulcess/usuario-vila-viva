// Parte 855: joias e peças de achados. Uso: node test/achados-855.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('as quatro peças existem com custo válido',J(`window.__vila.u855.K855.ids.every(k=>ITEMS[k]&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]&&RES.includes(c)))`));
  ok('geodo e fóssil entram em peça e o aço estelar em 3',J(`['geodo','fossil'].every(m=>Object.values(ITEMS).some(it=>it.cost&&it.cost[m]>0))&&Object.values(ITEMS).filter(it=>it.cost&&it.cost.aco_estelar>0).length>=3`));
  ok('a espada estelar tem eco e é espada',J(`ITEMS.espada_estelar.b.fx464==='espada_estelar'&&ITEMS.espada_estelar.b.cat458==='espada'&&ITEMS.espada_estelar.b.dmg<=6`));
  ok('a picareta estelar é tier 7',J(`(()=>{ const p=me(); giveItem(p,'picareta_estelar'); p.equip.picareta='picareta_estelar'; return toolTier(p,'picareta')===7; })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
