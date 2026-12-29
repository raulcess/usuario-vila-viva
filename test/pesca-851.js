// Parte 851: peças de peixe e marisco. Uso: node test/pesca-851.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('as três peças existem com custo válido',J(`window.__vila.u851.K851.ids.every(k=>ITEMS[k]&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]&&RES.includes(c)))`));
  ok('coral, ostra e enguia entram em peça',J(`['coral','ostra','enguia'].every(m=>Object.values(ITEMS).some(it=>it.cost&&it.cost[m]>0))`));
  ok('a vara pesca melhor',J(`(()=>{ const p=me(); giveItem(p,'vara_coral'); p.equip.vara='vara_coral'; return bonus(p,'fish')>=3; })()`));
  ok('aparecem na forja e na alfaiataria',J(`craftHTML('ferraria',me(),{lvl:3}).includes('Vara de coral')&&craftHTML('alfaiataria',me(),{lvl:3}).includes('Botas de pele de enguia')`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
