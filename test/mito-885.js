// Parte 885: ato II da mitologia própria. Uso: node test/mito-885.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const OLD='/Tainá|Caetano|Barba-Ruiva|Naiá|Matinta|Saci|Olavo|Lumiar|Filhos da Maré|Círculo|Maré Alta|Dormente|Cobra|cobra|\\belo\\b|\\bElo\\b|corrente|Povo da Maré|Capela/';
  const IDS="['c6a','c6b','c6c','c7m','c7m2','c7t','c7n','sx2','sx2b','sx2c','c8a','c8b','c9a','c9l','c9b','c10a','m4']";
  const BAD=J(`(()=>{ const bad=[]; ${IDS}.forEach(id=>{ const t=SC404[id].t+' '+scLines404(id,'Ana').map(l=>l[1]).join(' '); const m=t.match(${OLD}); if(m) bad.push(id+':'+m[0]); }); return bad; })()`); ok('cenas do ato II sem folclore',BAD.length===0,BAD);
  ok('capítulos do ato II com nome novo',J(`['c6','c7','c8','c9','c10'].map(k=>CH403.find(c=>c.id===k).t).join('|')`)==='A Cartógrafa|O Caco de Nuno|O Porteiro de Pedra|Agulhas no Farol|Conselho na Praça');
  ok('metas, cordéis, manchetes, páginas e votação sem folclore',J(`(()=>{ const t=JSON.stringify(['c6','c7','c8','c9','c10'].map(k=>{ const c=CH403.find(c=>c.id===k); return [c.x,c.g.map(g=>[g.t,g.h])]; }))+JSON.stringify(['c6','c7','c8','c9','c10'].map(k=>[CORD404[k],HD404[k]]))+JSON.stringify(['lumiar','carta2','carta3','caetano','carta4','cantiga','filhos','esc2m','esc2d','adv2','sabemos2'].map(k=>PG403[k]))+JSON.stringify(VOTE406.e2); return !${OLD}.test(t); })()`));
  ok('quem fala: Iolanda e o bilhete de Marta',J(`SPK404.iolanda().name==='Iolanda, dos Remeiros'&&SPK404.marta().name==='Bilhete de Marta'&&SPK404.corina().name==='Corina, a Agulha'`));
  ok('a bússola agora é de Marta',J(`ITEMS.bussola_olavo.n==='Bússola de Marta'`));
  ok('título da cena do Guardião sonhando',J(`SC404.m4.t==='O Guardião sonha: as sete brasas'`));
  // o acampamento dos Costureiros no mapa
  E(`const H=(S.hs403=null,hs403()); H.c=CH403.findIndex(c=>c.id==='c9'); H.st=S.day|0; window.__vila.u408.circ408(H);`);
  ok('Costureiros no lugar do Círculo',J(`window.__vila.u408.cul()[0]==='Costureiro do Céu'&&window.__vila.u408.cul()[1]==='Acampamento dos Costureiros'&&MON.pescador408.n==='Ajudante dos Costureiros'`));
  ok('save antigo: textos do ato II trocados',J(`window.__vila.u880.txt880('Com a ajuda de Caetano, a vila ergueu uma paliçada na praia. Os Filhos da Maré foram embora para as brumas.')==='Com a ajuda de Nuno, a vila ergueu uma paliçada na praia. Os Remeiros seguiram viagem.'&&window.__vila.u880.txt880('Bússola de Olavo')==='Bússola de Marta'`));
  ok('o caco aparece no lugar do menino, sem erro',J(`(()=>{ const H=S.hs403; H.c=CH403.findIndex(c=>c.id==='c7'); H.f.cax=S.center.x; H.f.cay=S.center.y; const c=document.createElement('canvas').getContext('2d'); try{ drawPeg207(c); return true; }catch(e){ return String(e); } })()`)===true);
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
