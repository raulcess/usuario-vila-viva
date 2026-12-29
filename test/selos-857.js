// Parte 857: lanterna de luzita bruta e Coroa dos Quatro Selos. Uso: node test/selos-857.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('as duas peças existem com custo válido',J(`window.__vila.u857.K857.ids.every(k=>ITEMS[k]&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]&&RES.includes(c)))`));
  ok('luzita bruta e os quatro selos entram em peça',J(`['luzita','selo_mata','selo_rio','selo_cristal','selo_ruina'].every(m=>Object.values(ITEMS).some(it=>it.cost&&it.cost[m]>0))`));
  ok('a coroa pede um selo de cada',J(`['selo_mata','selo_rio','selo_cristal','selo_ruina'].every(k=>ITEMS.coroa_selos.cost[k]===1)`));
  ok('aparecem na forja',J(`craftHTML('ferraria',me(),{lvl:3}).includes('Coroa dos Quatro Selos')&&craftHTML('ferraria',me(),{lvl:1}).includes('Lanterna de luzita bruta')`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
