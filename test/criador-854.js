// Parte 854: peças do criador. Uso: node test/criador-854.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('as quatro peças existem com custo válido',J(`window.__vila.u854.K854.ids.every(k=>ITEMS[k]&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]&&RES.includes(c)))`));
  ok('cera, lã fina e ovo dourado entram em peça',J(`['cera','la_fina','ovo_dourado'].every(m=>Object.values(ITEMS).some(it=>it.cost&&it.cost[m]>0))`));
  ok('aparecem na alfaiataria',J(`craftHTML('alfaiataria',me(),{lvl:3}).includes('Luvas enceradas')&&craftHTML('alfaiataria',me(),{lvl:3}).includes('Avental do criador')`));
  ok('o avental dá colheita',J(`(()=>{ const p=me(); const h0=bonus(p,'harvest'); giveItem(p,'avental_criador'); p.equip.roupa='avental_criador'; return bonus(p,'harvest')>h0; })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
