// Parte 846: peças de âmbar, lótus, obsidiana e coração de fogo. Uso: node test/raros-846.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('as quatro peças existem com custo válido',J(`window.__vila.u846.K846.ids.every(k=>ITEMS[k]&&ITEMS[k].cost&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]&&RES.includes(c)))`));
  ok('cada material raro entra em uma peça',J(`['ambar','lotus','obsidiana','coracao_fogo'].every(m=>Object.values(ITEMS).some(it=>it.cost&&it.cost[m]>0))`));
  ok('os materiais ainda saem dos chefes',J(`['ambar','lotus','obsidiana','coracao_fogo'].every(m=>Object.values(BOSS).some(b=>b.loot&&b.loot[m]>0))`));
  ok('aparecem na forja e na alfaiataria',J(`(()=>{ const p=me(); return craftHTML('ferraria',p,{lvl:3}).includes('Escudo de obsidiana')&&craftHTML('alfaiataria',p,{lvl:3}).includes('Coroa de lótus'); })()`));
  ok('equipar o amuleto dá sorte',J(`(()=>{ const p=me(); const b0=bonus(p,'luck'); giveItem(p,'amuleto_ambar'); p.equip.amuleto='amuleto_ambar'; return bonus(p,'luck')>b0; })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
