// Parte 884: ato I da mitologia própria. Uso: node test/mito-884.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const OLD='/Tainá|Curupira|curupira|Matinta|Saci|Pedra Pintada|Cobra|Povo da Maré|Dormente|encantad|Velha do Caixote|dono da mata|gorro|Cartógrafa/';
  const IDS="['c1a','c1b','c1t','c2a','c2b','c2c','c3a','c3b','m1','m1b','m2','m3','s1','s2','c5a','c5b','c5c']";
  ok('cenas do ato I sem folclore',J(`(()=>{ const bad=[]; ${IDS}.forEach(id=>{ const t=SC404[id].t+' '+scLines404(id,'Ana').map(l=>l[1]).join(' '); if(${OLD}.test(t)) bad.push(id); }); return bad; })()`).length===0);
  ok('capítulos do ato I com nome novo',J(`['c1','c2','c3','c4','c5'].map(k=>CH403.find(c=>c.id===k).t).join('|')`)==='A Geada de Verão|A Clareira Fria|Fogo Longe|A Brasa Roubada|A Laje Quente');
  ok('metas, cordéis, manchetes e páginas sem folclore',J(`(()=>{ const t=JSON.stringify(['c1','c2','c3','c4','c5'].map(k=>{ const c=CH403.find(c=>c.id===k); return [c.x,c.g.map(g=>[g.t,g.h])]; }))+JSON.stringify(['c1','c2','c3','c4','c5'].map(k=>[CORD404[k],HD404[k]]))+JSON.stringify(['olavo1','humor','carta1','adv1','sabemos','esc1c','esc1s'].map(k=>PG403[k]))+JSON.stringify(window.__vila.u406.VOTE406.e1); return !${OLD}.test(t); })()`));
  E(`window.__setH=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); }; S.hs403=null; S.hs404q=[]; S.era=1; S.day=7; __setH(10); const H=hs403(); H.c=CH403.findIndex(c=>c.id==='c1'); H.st=0; hsTick403(); window.__vila.u405.tick405(); window.__t=tai405();`);
  ok('Nuno chega pela praia no capítulo 1',J(`!!__t&&__t.name==='Nuno'&&!__t.fem`));
  ok('quem fala aparece como Nuno, o Pescador',J(`(()=>{ const s=SPK404.tai(); return s.e===__t&&s.title==='o Pescador'; })()`));
  ok('o registro conta a chegada de Nuno',J(`(S.log||[]).some(l=>/Ele se chama Nuno/.test(l.txt))`));
  // save antigo: a senhora vira Nuno e os textos gravados mudam
  E(`__t.name='Tainá'; __t.fem=true; __t.tt=[{k:'tai405',t:'Cartógrafa da Ilha'}]; S.log.push({d:S.day,txt:'Uma senhora chegou à praia agarrada a um caixote. Ela se chama Tainá.'}); S.hs403.rw.push({k:'ti:gorro406:1',e:1,m:0,f:1,t:'Pega-Gorro'}); S.mt880=3; window.__vila.u880.migrate880(); window.__vila.u884.nuno884(); if(window.__vila.u886) window.__vila.u886.tit886();`);
  ok('save antigo: Nuno no lugar da senhora',J(`__t.name==='Nuno'&&!__t.fem&&__t.tt[0].t==='Pescador da Vila'`));
  ok('save antigo: registro e prêmios trocados',J(`S.log.some(l=>/Ele se chama Nuno/.test(l.txt))&&!S.log.some(l=>/Tainá/.test(l.txt))&&S.hs403.rw.some(r=>r.t==='Pega-Brasa')`));
  // botões do capítulo 4
  E(`const H=S.hs403; H.c=CH403.findIndex(c=>c.id==='c4'); H.st=S.day|0; H.f.mtp=0; __setH(21);`);
  ok('botão da vigia à noite',J(`window.__vila.u406.near406(__p).t==='Ficar de vigia na fogueira'`));
  ok('falas de vizinho e balões com o texto novo',J(`window.__vila.u656.MAP656.some(m=>m[1]==='Que passinho')&&TXT653.c2b_1==='Crec... crec...'&&/Nuno/.test(TXT653.mem_c1a[0])`));
  ok('nenhum morador comum se chama Nuno',J(`!NAMES_M.includes('Nuno')&&!NAMES_F.includes('Marta')`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
