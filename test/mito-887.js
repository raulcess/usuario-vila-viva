// Parte 887: ato IV da mitologia própria. Uso: node test/mito-887.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const OLD='/Tainá|Caetano|Naiá|Matinta|Saci|Olavo|Lumiar|Filhos da Maré|Círculo|Dormente|Cobra|cobra|\\belo\\b|\\bElo\\b|\\belos\\b|corrente|mula|Mula|Boitatá|Mãe-do-Ouro|serpente|Povo da Maré|Olho de Fogo/';
  const IDS="['c16a','c16e','c16d','c16f','c17a','c17b','c17c','c18d','c18h','lodo1','lodo2','boi1','c20a','m6','tn17','tn18','tn19','tn20','cae16','tba','tbb','tbc','gel4','gel5','gel6','gel7','boi658']";
  const BAD=J(`(()=>{ const bad=[]; ${IDS}.forEach(id=>{ const t=SC404[id].t+' '+scLines404(id,'Ana').map(l=>l[1]).join(' '); const m=t.match(${OLD}); if(m) bad.push(id+':'+m[0]); }); return bad; })()`); ok('cenas do ato IV sem folclore',BAD.length===0,BAD);
  ok('capítulos do ato IV com nome novo',J(`['c16','c17','c18','c19','c20'].map(k=>CH403.find(c=>c.id===k).t).join('|')`)==='O Bicho do Sol|O Marechal do Norte|Brasas na Lama e na Areia|A Fornalha Viva|A Confissão do Ferreiro');
  const B2=J(`(()=>{ const t=JSON.stringify(['c16','c17','c18','c19','c20'].map(k=>{ const c=CH403.find(c=>c.id===k); return [c.x,c.g.map(g=>[g.t,g.h])]; }))+JSON.stringify(['c16','c17','c18','c19','c20'].map(k=>[CORD404[k],HD404[k]]))+JSON.stringify(['dragao','norte','esc4v','esc4r','esc4c','carta7','carta8','carta9','boitata','carta10','bras','adv4','sabemos4'].map(k=>PG403[k])); const m=t.match(${OLD}); return m?m[0]:''; })()`); ok('metas, cordéis, manchetes e páginas sem folclore',!B2,B2);
  ok('a Fornalha Viva no lugar do Boitatá',J(`BOSS.boitata425.n==='A Fornalha Viva'&&MON.boitata425.n==='A Fornalha Viva'&&SPK404.boitata().name==='Fornalha Viva'&&LABEL.escama_boitata==='Lasca da Fornalha'`));
  ok('desenho novo da Fornalha Viva sem erro',J(`(()=>{ const c=document.createElement('canvas').getContext('2d'); try{ MONX.boitata425(c,{kind:'boitata425',id:1,hp:50,max:190,ph425:1},10,10,true,1); MONX.boitata425(c,{kind:'boitata425',id:2,hp:190,max:190},10,10,false,-1); return true; }catch(e){ return String(e); } })()`)===true);
  ok('textos gravados do ato IV trocados',J(`window.__vila.u880.txt880('O 6º Elo da Corrente, tirado dos punhos do Titã, foi para a prefeitura.')==='A 6ª brasa, tirada dos punhos do Titã, foi para a prefeitura.'`));
  ok('título da cena do Guardião sonhando',J(`SC404.m6.t==='O Guardião sonha: as três luzes'`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
