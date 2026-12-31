// Parte 888: ato V da mitologia própria. Uso: node test/mito-888.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const OLD='/Tainá|Caetano|Naiá|Matinta|Saci|Olavo|Lumiar|Filhos|Círculo|Dormente|Cobra|\\belo\\b|\\bElo\\b|\\belos\\b|corrente|mula|Mula|Boitatá|Mãe-do-Ouro|Boto|boto cor|encantad|Olho de Fogo|Iraci|Capela da Maré/';
  const IDS="['c21a','c21b','b1','c22b','lm5d','lm5m','c23d','c23m','lm1e']";
  const BAD=J(`(()=>{ const bad=[]; ${IDS}.forEach(id=>{ const t=SC404[id].t+' '+scLines404(id,'Ana').map(l=>l[1]).join(' '); const m=t.match(${OLD}); if(m) bad.push(id+':'+m[0]); }); return bad; })()`); ok('cenas do ato V sem folclore',BAD.length===0,BAD);
  ok('capítulos 21 a 23 com nome novo',J(`['c21','c22','c23'].map(k=>CH403.find(c=>c.id===k).t).join('|')`)==='As Torres Sobem|A Baleia Velha|A Cidade por Dentro');
  const B2=J(`(()=>{ const t=JSON.stringify(['c21','c22','c23'].map(k=>{ const c=CH403.find(c=>c.id===k); return [c.x,c.g.map(g=>[g.t,g.h])]; }))+JSON.stringify(['c21','c22','c23'].map(k=>[CORD404[k],HD404[k]]))+JSON.stringify(['carta11','carta12','carta13','cantiga3','lumiar23'].map(k=>PG403[k])); const m=t.match(${OLD}); return m?m[0]:''; })()`); ok('metas, cordéis, manchetes e páginas sem folclore',!B2,B2);
  ok('chefes e quem fala com nome novo',J(`BOSS.lm_corina.n==='Corina, a Agulha'&&BOSS.lm_tiburcio.n==='Tibúrcio, o Dedal'&&SPK404.tiburcio().name==='Tibúrcio, o Dedal'&&SPK404.boto().name==='Baleia Velha'&&ITEMS.xale_mare.n==='Xale da Agulha'`));
  ok('textos gravados do ato V trocados',J(`window.__vila.u880.txt880('Os Filhos da Maré entregaram à vila o sino verde da Capela da Maré.')==='Corina entregou à vila o sino verde do Grande Templo.'`));
  ok('créditos com o título novo',J(`(()=>{ try{ window.__vila.u659.roll659(); const o=document.getElementById('roll659'); const ok=!!o&&/A Estrela de Baixo/.test(o.innerHTML); if(o) o.remove(); return ok; }catch(e){ return String(e); } })()`)===true);
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
