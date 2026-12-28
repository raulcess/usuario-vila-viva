// Parte 785: pedidos dos Luminos para o Abismo. Uso: node test/luminos-785.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u785', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.era=4; S.seed=17; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; CAD.ab761=null; CAD.lu785=null; 0`);
  ok('pedidos só com coisas do Abismo',J(`${V}.PA785.every(W=>Object.keys(W).every(k=>['osso_guarda','vidro_lago','cinza_coracao'].includes(k)))`));
  ok('quem nunca desceu não vê o pedido',J(`(()=>{ talk743(0); const o=document.getElementById('mb743'); return !!o&&!o.querySelector('.lu785'); })()`));
  E(`window.__vila.u761.seen761().v=[0]; 0`);
  ok('quem já desceu vê o pedido na conversa',J(`(()=>{ talk743(1); const o=document.getElementById('mb743'); return !!o&&!!o.querySelector('[data-lu785="1"]'); })()`));
  ok('levar gasta o pedido e dá moedas, esporo e amizade',J(`(()=>{ const p=me(), W=${V}.want785(1); for(const k in W) p.bag[k]=W[k]; const am=Q743().am, m=p.bag.moedas|0; const L=${V}.give785(1,p); return !!L&&(p.bag.moedas|0)===m+25&&(p.bag.esporo_luz|0)===2&&Q743().am>am&&Object.keys(W).every(k=>!(p.bag[k]>0)); })()`));
  ok('um pedido por Lumino por dia',J(`(()=>{ const p=me(), W=${V}.want785(1); for(const k in W) p.bag[k]=W[k]; return ${V}.give785(1,p)===null; })()`));
  ok('o clique no botão funciona',J(`(()=>{ const p=me(), W=${V}.want785(2); for(const k in W) p.bag[k]=W[k]; talk743(2); const b=document.querySelector('[data-lu785="2"]'); b.click(); return ${V}.lu785().d[2]===(S.day|0); })()`));
  ok('no dia seguinte vem outro pedido',J(`(()=>{ const a=JSON.stringify(${V}.want785(1,5)), b=JSON.stringify(${V}.want785(1,6)); return a!==b; })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('a vila segue sem erro',!err,err);
});
