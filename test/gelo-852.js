// Parte 852: escama prateada (pesca no gelo) e corrente de naufrágio. Uso: node test/gelo-852.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u852';
  ok('os materiais e as peças existem',J(`['escama_prateada','corrente_naufragio'].every(k=>LABEL[k]&&RES.includes(k))&&${U}.K852.ids.every(k=>ITEMS[k]&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]))`));
  ok('pescar truta no gelo dá escama prateada',J(`(()=>{ const p=me(); p.bag={}; ${U}.CTX852[p.id]=true; const R=Math.random; Math.random=()=>.01; try{ fishLand(p,'truta',2,1); } finally{ Math.random=R; } return (p.bag.escama_prateada|0)===1; })()`));
  ok('fora do gelo não dá',J(`(()=>{ const p=me(); p.bag={}; ${U}.CTX852[p.id]=false; const R=Math.random; Math.random=()=>.01; try{ fishLand(p,'truta',2,1); } finally{ Math.random=R; } return !(p.bag.escama_prateada>0); })()`));
  ok('mergulhar no naufrágio pode dar corrente',J(`(()=>{ const p=me(); p.bag={}; DG={nv:{d:1},loot:{},px:2,py:2,mon:[]}; const R=Math.random; Math.random=()=>.01; try{ gift742('wreck'); } finally{ Math.random=R; } const n=p.bag.corrente_naufragio|0; DG=null; return n>=1; })()`));
  ok('barril não dá corrente',J(`(()=>{ const p=me(); p.bag={}; DG={nv:{d:1},loot:{},px:2,py:2,mon:[]}; const R=Math.random; Math.random=()=>.01; try{ gift742('barrel'); } finally{ Math.random=R; } const n=p.bag.corrente_naufragio|0; DG=null; return n===0; })()`));
  ok('o contexto da pesca marca o gelo',J(`(()=>{ const p=me(); fishCtx(p,p.x|0,p.y|0); return ${U}.CTX852[p.id]===false; })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
