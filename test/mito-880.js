// Parte 880: base da mitologia própria (nomes de gente, tabela de nomes, troca dos textos gravados). Uso: node test/mito-880.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u880';
  ok('moradoras sem Iara nem Yara',J(`!NAMES_F.includes('Iara')&&!NAMES_F.includes('Yara')&&NAMES_F.length>=29`));
  ok('Primeiros com nomes novos',J(`window.__vila.u782.NM782.join(',')==='Ezir,Tolvi,Rezol,Delir,Gozel,Virel,Otiz,Liroz,Zedil,Ivel'`));
  ok('aldeia sem Mestre Jaci',J(`!JSON.stringify(NB557).includes('Jaci')`));
  ok('troca o texto antigo',J(`${U}.txt880('O nome de Guaraci, guardião do Abismo, foi gravado no Memorial.')==='O nome de Liroz, guardião do Abismo, foi gravado no Memorial.'`));
  ok('migra registro e Crônica uma vez',J(`(()=>{ S.mt880=0; S.log.unshift({d:1,txt:'O nome de Moema, guardião do Abismo, foi gravado.',c:'x'}); S.cr765=[{d:1,k:'marco',t:'O nome de Araci, guardião do Abismo'}]; const n=${U}.migrate880(); const a=S.log[0].txt.includes('Virel')&&S.cr765[0].t.includes('Gozel'); return n>=2&&a&&S.mt880===${U}.MITO880.v&&${U}.migrate880()===0; })()`));
  ok('marca da migração vai no save',J(`META.includes('mt880')`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
