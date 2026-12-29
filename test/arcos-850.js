// Parte 850: quatro arcos novos. Uso: node test/arcos-850.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('os quatro arcos existem no espaço de arco',J(`window.__vila.u850.K850.ids.every(k=>ITEMS[k]&&ITEMS[k].slot==='arco'&&ITEMS[k].b.bow>=4&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]&&RES.includes(c)))`));
  ok('agora há pelo menos 7 arcos',J(`Object.values(ITEMS).filter(it=>it.slot==='arco').length>=7`));
  ok('nenhum passa de 3 de alcance extra',J(`window.__vila.u850.K850.ids.every(k=>ITEMS[k].b.range<=3)`));
  ok('equipar dá força de arco',J(`(()=>{ const p=me(); const b0=bonus(p,'bow'); giveItem(p,'arco_brasa'); p.equip.arco='arco_brasa'; return bonus(p,'bow')>=b0+6; })()`));
  ok('aparecem na forja',J(`craftHTML('ferraria',me(),{lvl:3}).includes('Arco de quitina')`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
