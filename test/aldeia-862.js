// Parte 862: material de cada aldeia vizinha. Uso: node test/aldeia-862.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u862';
  ok('os três materiais existem',J(`Object.values(${U}.K862.mat).every(k=>LABEL[k]&&RES.includes(k)&&VALUE[k]>0)`));
  ok('cada povo vende o seu',J(`Object.entries(${U}.K862.mat).every(([k,m])=>NB557[k].spec.includes(m))`));
  ok('as três peças existem com custo válido',J(`${U}.K862.ids.every(k=>ITEMS[k]&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]&&RES.includes(c)))`));
  ok('cada material entra em peça',J(`Object.values(${U}.K862.mat).every(m=>Object.values(ITEMS).some(it=>it.cost&&it.cost[m]>0))`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
