// Parte 657: banco de falas que reage. Uso: node test/historia-657.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u657';
  ok('parte carregada com 120 falas', E(`!!${U}&&${U}.L657.length===120`));
  ok('ids únicos e falas curtas', E(`(()=>{ const L=${U}.L657; return new Set(L.map(x=>x[0])).size===L.length&&L.every(x=>x[2].length<=140); })()`), E(`${U}.L657.filter(x=>x[2].length>140).map(x=>x[0])`));
  E(`window.__e=S.ents.find(e=>e.id!==S.ctrl&&PROF[e.prof]&&!PROF[e.prof].child); __e.age=30; __e.trait=TRAITS.findIndex(t=>t.n==='Trabalhador'); S.hs403=null; hs403(); __p.hb657=[];`);
  ok('toda condição roda sem erro em qualquer ponto da história', E(`(()=>{ const H=hs403(); for(let c=0;c<CH403.length;c++){ H.c=c; H.st=S.day; for(let j=0;j<c;j++) H.k[j]=1; ${U}.pool657(__e,__p); } return true; })()`));
  // começo: só falas do começo
  E(`const H=hs403(); H.c=0; H.k={}; H.f={}; H.st=1;`);
  ok('no prólogo vale a fala da fogueira e não a do Despertar', E(`(()=>{ const ids=${U}.pool657(__e,__p).map(x=>x[0]); return ids.includes('f1')&&!ids.includes('f104'); })()`));
  // herdeiro do diário
  E(`const H=hs403(); H.c=CH403.findIndex(c=>c.id==='c14'); for(let j=0;j<H.c;j++) H.k[j]=1; H.f.e3=__p.id;`);
  ok('quem herdou o diário ouve a fala da Tainá', E(`${U}.pool657(__e,__p).some(x=>x[0]==='f56')`));
  E(`S.hs403.f.e3=99999`); ok('quem não herdou ouve outra', E(`(()=>{ const ids=${U}.pool657(__e,__p).map(x=>x[0]); return !ids.includes('f56')&&ids.includes('f58'); })()`));
  // votação dos Filhos
  E(`S.hs403.f.e2='dist'`); ok('“Manter distância” gera a pergunta se não foi duro', E(`${U}.pool657(__e,__p).some(x=>x[0]==='f39')`));
  E(`S.hs403.f.e2='mao'`); ok('“Estender a mão” gera outra fala', E(`(()=>{ const ids=${U}.pool657(__e,__p).map(x=>x[0]); return ids.includes('f37')&&!ids.includes('f39'); })()`));
  // fala de criança só sai de criança
  E(`const H=hs403(); H.c=CH403.findIndex(c=>c.id==='c3'); H.k={}; for(let j=0;j<H.c;j++) H.k[j]=1;`);
  ok('fala de criança não sai de adulto', E(`!${U}.pool657(__e,__p).some(x=>x[0]==='f8')`));
  ok('e sai de criança', E(`(()=>{ const k=S.ents.find(e=>PROF[e.prof]&&PROF[e.prof].child)||Object.assign(Object.create(null),{id:777,prof:'crianca',age:8}); if(!PROF[k.prof]) return true; return ${U}.pool657(k,__p).some(x=>x[0]==='f8'); })()`));
  // ouvir uma vez
  E(`window.__l1=${U}.say657(__e,__p);`);
  ok('a fala vem com o nome do jogador trocado', E(`typeof __l1==='string'&&!/\\{nome\\}|\\{vila\\}/.test(__l1)`), E(`__l1`));
  ok('cada fala é ouvida uma vez', E(`(()=>{ const id=__p.hb657[__p.hb657.length-1]; return !${U}.pool657(__e,__p).some(x=>x[0]===id); })()`));
  ok('a conversa usa o banco às vezes', E(`(()=>{ __p.hb657=[]; let n=0; const r0=Math.random; Math.random=()=>0; for(let i=0;i<3;i++){ const t=talkLine(__e,__p); if(${U}.L657.some(x=>t===x[2].replace(/\\{nome\\}/g,__p.name).replace(/\\{vila\\}/g,S.name||'a vila'))) n++; } Math.random=r0; return n>=1; })()`));
  // morador comenta sozinho perto
  E(`__p.hb657=[]; DLG404=null; ${U}.resetAmb(); __e.x=__p.x+1; __e.y=__p.y; __e.state='idle'; __e.inHome=false; S.inside=null; DG=null;`);
  ok('um morador perto comenta sozinho', E(`typeof ${U}.amb657()==='string'`));
  ok('e espera um tempo antes do próximo comentário', E(`${U}.amb657()===null`));
  ok('o humor da ilha agitado entra nas falas', E(`(()=>{ const m0=hsMood403; hsMood403=()=>({pts:-3,st:'Agitada',why:[]}); __p.hb657=[]; const ok=${U}.pool657(__e,__p).some(x=>x[0]==='f18'); hsMood403=m0; return ok; })()`));
  step(1);
});
