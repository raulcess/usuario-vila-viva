// Parte 882: bichos do mundo da mitologia própria. Uso: node test/mito-882.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('nomes novos dos bichos',J(`MON.saci.n==='Furta-brasa'&&MON.curupira.n==='Geada Rasteira'&&MON.boto.n==='Garça-lanterna'&&MON.mula_sc.n==='Lebre-Cometa'&&MON.lobisomem.n==='Lobo de Geada'&&BOSS.lobisomem.n==='Alfa de Geada'`));
  ok('peças e materiais com nome novo',J(`ITEMS.amuleto_curupira.n==='Amuleto de geada'&&ITEMS.botas_brasa.n==='Botas de cometa'&&ITEMS.garra_alfa.n==='Garra do Alfa de Geada'&&LABEL.ferradura_brasa==='Brasa de cometa'&&LABEL.semente_encantada==='Semente de geada'`));
  ok('desenhos novos de 16 pontos',J(`['saci','curupira','boto','mula_sc','lobisomem'].every(k=>SPR202[k]&&SPR202[k].f.every(fr=>fr.length===16&&fr.every(r=>r.length===16))&&MONX[k]===draw202)`));
  ok('o desenho grande do alfa é o novo',J(`(()=>{ const s=document.documentElement.innerHTML; return !s.includes('"lobisomem":{"p":{"o":"#100c0a"'); })()`));
  ok('nenhum texto dos bichos fala do folclore',J(`!/Saci|curupira|Curupira|Boto-cor|mula-sem|Mula-sem|Lobisomem|lobisomem\\./.test([MON.saci.n,MON.curupira.n,MON.boto.n,MON.mula_sc.n,MON.lobisomem.n,BOSS.lobisomem.n].join(' '))`));
  ok('textos antigos gravados são trocados',J(`window.__vila.u880.txt880('Ana pegou o Saci-redemoinho. A Garra do Lobisomem Alfa caiu.')==='Ana pegou o Furta-brasa. A Garra do Alfa de Geada caiu.'`));
  ok('desenha cada bicho sem erro',J(`(()=>{ const c=document.createElement('canvas').getContext('2d'); try{ ['saci','curupira','boto','mula_sc','lobisomem'].forEach((k,i)=>{ const a={kind:k,id:i,angry:0,boss:k==='lobisomem'}; MONX[k](c,a,10,10,true,1); }); return true; }catch(e){ return String(e); } })()`)===true);
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
