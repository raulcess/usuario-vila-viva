// Parte 881: cosmologia da mitologia própria (atos, Brecha, aberturas, lenda). Uso: node test/mito-881.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('atos com nomes novos',J(`ATO403[1]==='Ato I: O Inverno Fora de Hora'&&ATO403[5]==='Ato V: A Brecha'&&ATO403.length===6`));
  ok('anel virou a Brecha',J(`hsRingSVG403(2).includes('A Brecha no céu')&&!hsRingSVG403(2).includes('Cobra')&&RING403[0]==='Bem aberta'`));
  ok('aberturas sem cobra nem escamas',J(`[0,1,2,3,4,5].every(a=>{ const t=JSON.stringify(SC404['narr'+a].l); return t.length>20&&!/cobra|escama|Cobra/.test(t); })`));
  ok('página do anel sem cobra',J(`!/cobra/i.test(PG403.anel)&&/estrela/.test(PG403.anel)`));
  ok('lenda entra na Crônica',J(`(()=>{ const H=hs403(); H.c=Math.max(1,H.c); H.pg=H.pg.filter(x=>x[0]!=='lenda881'); hsPage403(H,'lenda881'); return H.pg.some(x=>x[0]==='lenda881')&&!!PG403.lenda881; })()`));
  ok('a Crônica abre',J(`(()=>{ try{ const h=hsHTML403(); return h.length>100&&!h.includes('Anel da Cobra'); }catch(e){ return String(e); } })()`)===true);
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
