// Parte 845: peças com os materiais dos chefes do folclore, cavernas e mar. Uso: node test/chefes-845.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const M=['pelo_mapinguari','escama_iara','erva_cuca','osso_seco','escama_boiuna','dente_verme','chapeu_fungo','po_catacumba','cristal_basilisco','dente_devorador','pinca_rei','tinta_kraken'];
  ok('as doze peças existem com custo válido',J(`window.__vila.u845.K845.ids.every(k=>ITEMS[k]&&ITEMS[k].cost&&ITEMS[k].slot&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]&&RES.includes(c)))`));
  ok('cada material de chefe entra em uma peça',J(`${JSON.stringify(M)}.every(m=>Object.values(ITEMS).some(it=>it.cost&&it.cost[m]>0))`));
  ok('cada material ainda sai do seu chefe',J(`${JSON.stringify(M)}.every(m=>Object.values(BOSS).some(b=>b.loot&&b.loot[m]>0)||Object.values(MON).some(b=>b.loot&&b.loot[m]>0))`));
  ok('nenhuma arma nova passa de 6 de dano',J(`window.__vila.u845.K845.ids.every(k=>!(ITEMS[k].b.dmg>6))`));
  ok('adaga e martelo com a categoria certa',J(`ITEMS.adaga_devorador.b.cat458==='adaga'&&ITEMS.martelo_pinca.b.cat458==='martelo'`));
  ok('a adaga faz sangrar',J(`ITEMS.adaga_devorador.b.fx464==='adaga_devorador'`));
  ok('a capa ganha peso de armadura',J(`!!ITEMS.capa_kraken_tinta.b.peso468`));
  ok('aparecem na forja e na alfaiataria',J(`(()=>{ const p=me(); const a=craftHTML('ferraria',p,{lvl:3}), b=craftHTML('alfaiataria',p,{lvl:3}); return a.includes('Adaga do Devorador')&&a.includes('Vara de escama da Iara')&&b.includes('Capa de tinta de Kraken')&&b.includes('Bolsa de fungo-rainha'); })()`));
  ok('equipar dá o bônus',J(`(()=>{ const p=me(); const b0=bonus(p,'carry'); giveItem(p,'bolsa_fungo'); p.equip.bolsa='bolsa_fungo'; return bonus(p,'carry')-b0>=10; })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
