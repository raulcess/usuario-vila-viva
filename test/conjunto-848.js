// Parte 848: conjunto do hardcore. Uso: node test/conjunto-848.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('as quatro peças existem e usam o estilhaço',J(`window.__vila.u848.K848.ids.every(k=>ITEMS[k]&&ITEMS[k].cost.estilhaco_abismo>0&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]))`));
  ok('a lâmina não passa de 7 de dano e fura casca',J(`ITEMS.lamina_abismo.b.dmg<=7&&ITEMS.lamina_abismo.b.fx464==='lamina_abismo'&&ITEMS.lamina_abismo.b.cat458==='espada'`));
  ok('o conjunto existe com três peças',J(`(()=>{ const S2=window.__vila.u468.SET468.abismo848; return !!S2&&S2.p.length===3&&ITEMS.couraca_abismo.b.set468==='abismo848'; })()`));
  ok('vestir as três dá o bônus do conjunto',J(`(()=>{ const p=me(); ['elmo_abismo','couraca_abismo','botas_abismo'].forEach(k=>giveItem(p,k)); p.equip.chapeu='elmo_abismo'; p.equip.roupa='couraca_abismo'; delete p.equip.botas; const d1=bonus(p,'luck'); p.equip.botas='botas_abismo'; const d2=bonus(p,'luck'); return d2-d1>=1&&window.__vila.u468.done468(p).includes('abismo848'); })()`));
  ok('aparecem na forja',J(`craftHTML('ferraria',me(),{lvl:3}).includes('Couraça do Abismo')`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
