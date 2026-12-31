// Parte 886: ato III da mitologia própria. Uso: node test/mito-886.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const OLD='/Tainá|Caetano|Barba-Ruiva|Naiá|Matinta|Saci|Olavo|Lumiar|Filhos da Maré|Círculo|Maré Alta|Dormente|Cobra|cobra|\\belo\\b|\\bElo\\b|\\belos\\b|corrente|mula|Mula|freio|encanto|Povo da Maré|olho vermelho|pupila/';
  const IDS="['c11p','c11a','c11b','c12a','c12c','c12d','sx3','c13a','c13p','c13b','c13d','c13c','c14a','c14b','mar1','c15a','s0','s1','s2','s3','s4','c15b','c15c','m5']";
  const BAD=J(`(()=>{ const bad=[]; ${IDS}.forEach(id=>{ const t=SC404[id].t+' '+scLines404(id,'Ana').map(l=>l[1]).join(' '); const m=t.match(${OLD}); if(m) bad.push(id+':'+m[0]); }); return bad; })()`); ok('cenas do ato III sem folclore',BAD.length===0,BAD);
  ok('capítulos do ato III com nome novo',J(`['c11','c12','c13','c14','c15'].map(k=>CH403.find(c=>c.id===k).t).join('|')`)==='O Pesadelo da Estrela|O Ninho do Calor Roubado|O Cais da Despedida|O Andarilho de Gelo|O Sonho da Estrela');
  const B2=J(`(()=>{ const t=JSON.stringify(['c11','c12','c13','c14','c15'].map(k=>{ const c=CH403.find(c=>c.id===k); return [c.x,c.g.map(g=>[g.t,g.h])]; }))+JSON.stringify(['c11','c12','c13','c14','c15'].map(k=>[CORD404[k],HD404[k]]))+JSON.stringify(['olho','carta5','carta6','corrente','bilhete3','herdeiro','carta20','encantados','sonho','esc3g','esc3d','adv3','sabemos3'].map(k=>PG403[k]))+JSON.stringify(VOTE406.e4); const m=t.match(${OLD}); return m?m[0]:''; })()`); ok('metas, cordéis, manchetes, páginas e votação sem folclore',!B2,B2);
  ok('nomes de quem fala',J(`SPK404.naia().name==='A faísca da cidade'&&SPK404.moca().name==='Andarilho de Gelo'&&SPK404.dita().name==='Dita, mensageira dos Remeiros'&&LABEL.diario_olavo==='Carta das Ilhas de Estrela'`));
  // Nuno não morre no capítulo 13
  E(`window.__setH=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); }; S.hs403=null; S.hs404q=[]; S.era=1; S.day=7; __setH(10); const H=hs403(); H.c=CH403.findIndex(c=>c.id==='c1'); H.st=0; hsTick403(); window.__vila.u405.tick405(); window.__t=tai405(); const n0=S.graves?S.graves.length:0; window.__g0=n0; H.c=CH403.findIndex(c=>c.id==='c13'); H.st=S.day|0; H.f.tfa=S.day|0; S.day+=1; __setH(8); window.__vila.u411.tick411();`);
  ok('depois da despedida, Nuno continua vivo e sem túmulo',J(`!!S.hs403.f.tdd&&!!tai405()&&tai405()===__t&&(S.graves?S.graves.length:0)===__g0`));
  ok('títulos: Nuno pescador, herdeiro da Carta',J(`(()=>{ __t.tt=[{k:'tai405',t:'Cartógrafa da Ilha'}]; const e=S.ents.find(o=>o!==__t&&o.fem); if(e) e.tt=[{k:'carto411',t:'Cartógrafa da Ilha'}]; window.__vila.u886.tit886(); return __t.tt[0].t==='Pescador da Vila'&&(!e||e.tt[0].t==='Herdeira da Carta'); })()`));
  ok('textos gravados do ato III trocados',J(`window.__vila.u880.txt880('O freio da mula era um elo. O 3º Elo da Corrente foi para a prefeitura.')==='O andarilho deixou uma brasa. A 3ª brasa foi para a prefeitura.'&&window.__vila.u880.txt880('Diário de Olavo')==='Carta das Ilhas de Estrela'`));
  ok('títulos das cenas do Guardião sonhando',J(`SC404.m5.t==='O Guardião sonha: o fogo da montanha'`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
