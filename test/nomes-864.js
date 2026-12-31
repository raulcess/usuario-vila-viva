// Parte 864: nomes repetidos e Escama do Boitatá nos recursos. Uso: node test/nomes-864.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('nenhum nome de peça repetido',J(`(()=>{ const m={}; for(const k in ITEMS){ const n=ITEMS[k].n; if(m[n]) return k+' = '+m[n]; m[n]=k; } return true; })()`)===true);
  ok('a peça do Colosso de Engrenagem tem nome próprio',J(`ITEMS.punho_colosso_eng.n==='Punhos do Colosso de Engrenagem'`));
  ok('a Lasca da Fornalha é recurso com peso e valor',J(`RES.includes('escama_boitata')&&WEIGHT.escama_boitata>0&&VALUE.escama_boitata>0&&LABEL.escama_boitata==='Lasca da Fornalha'`));
  ok('todo material usado em peça está na lista de recursos',J(`(()=>{ for(const k in ITEMS){ const c=ITEMS[k].cost||{}; for(const m in c) if(m!=='moedas'&&!RES.includes(m)) return k+':'+m; } return true; })()`)===true);
  ok('a mochila nova já tem a escama',J(`emptyBag().escama_boitata===0`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
