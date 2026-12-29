// Parte 859: material de cada festa e roupas de festa. Uso: node test/festa-859.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u859';
  ok('os quatro materiais e as quatro roupas existem',J(`Object.values(${U}.K859.mat).every(k=>LABEL[k]&&RES.includes(k))&&${U}.K859.ids.every(k=>ITEMS[k]&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]))`));
  ok('cada festa da estação tem material',J(`Object.values(FESTS).every(F=>${U}.K859.mat[F.k])`));
  ok('a festa dá o material dela',J(`(()=>{ const p=me(); p.bag={}; S.stock.frutas=999; S.stock.madeira=999; S.season=0; S.day=Math.max(S.day,5); festAnnounce(); if(!S.fest) return 'sem festa'; for(const k in S.fest.need) S.stock[k]=999; S.stock.pao=999; S.stock.peixe=999; try{ festResolve(); }catch(e){} return (p.bag.flor_festa|0)>=1; })()`)===true);
  ok('aparecem na alfaiataria',J(`craftHTML('alfaiataria',me(),{lvl:3}).includes('Manto das lanternas')`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
