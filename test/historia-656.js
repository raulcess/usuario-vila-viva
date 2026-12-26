// Parte 656: papéis por traço e memória da história. Uso: node test/historia-656.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u656';
  ok('parte carregada', E(`!!${U}&&!!SPK404.p_curioso`));
  // dá traços conhecidos a dois moradores
  E(`window.__a=S.ents.filter(e=>e.id!==S.ctrl&&PROF[e.prof]&&!PROF[e.prof].child); __a.forEach(e=>{ e.state='idle'; e.inHome=false; }); const tc=TRAITS.findIndex(t=>t.n==='Curioso'), tj=TRAITS.findIndex(t=>t.n==='Corajoso'); __a.forEach(e=>{ if(e.trait===tc||e.trait===tj) e.trait=TRAITS.findIndex(t=>t.n==='Alegre'); }); __a[0].trait=tc; __a[1].trait=tj;`);
  ok('o papel “mais curioso” escolhe quem tem o traço', E(`${U}.cast656('curioso')===__a[0]`));
  ok('o papel aparece com nome e título', E(`(()=>{ const s=SPK404.p_curioso(); return s.e===__a[0]&&/curios/.test(s.title); })()`));
  ok('o mais velho é o adulto mais velho acordado', E(`(()=>{ const e=${U}.cast656('velho'); const m=Math.max(...S.ents.filter(o=>o.id!==S.ctrl&&!PROF[o.prof].child&&o.state!=='sleep'&&!o.inHome&&o!==tai405()).map(o=>o.age||0)); return !!e&&(e.age||0)===m; })()`));
  ok('na cena das pegadas, a fala do vizinho vira papel', E(`scLines404('p1','Ana').some(l=>l[0]==='p_curioso')&&scLines404('p1','Ana').some(l=>l[0]==='p_velho')`), E(`scLines404('p1','Ana').map(l=>l[0])`));
  ok('o revisor continua aceitando quem fala', E(`scLines404('p1','Ana').every(l=>l[0]==='narr'||!!SPK404[l[0]])`));
  E(`__a.forEach(e=>{ e.trait=TRAITS.findIndex(t=>t.n==='Alegre'); });`);
  ok('sem ninguém com o traço, volta a ser um vizinho', E(`(()=>{ const s=SPK404.p_corajoso(); return !s.title||!/corajos/.test(s.title); })()`));
  // memória: o farol acende com gente perto
  E(`S.hs403=null; S.hs404q=[]; hs403(); ${U}.resetQ(); ${U}.queue656(); const fr=fire405(); __p.x=fr.x; __p.y=fr.y; __a.forEach((e,i)=>{ e.x=fr.x+1+(i%3); e.y=fr.y+1; }); window.__far=__a[__a.length-1]; __far.x=Math.max(1,fr.x-30); __far.y=Math.max(1,fr.y-30); hsScene404('c3b',{x:fr.x,y:fr.y}); ${U}.queue656();`);
  ok('quem estava perto lembra do farol', E(`(__a[0].hm656||[]).some(m=>m.id==='c3b'&&m.f==='vi'&&m.p.includes(__p.id))`), E(`__a[0].hm656`));
  ok('quem estava longe não viu', E(`!(__far.hm656||[]).some(m=>m.id==='c3b')`));
  ok('no mesmo dia ainda não comenta', E(`${U}.line656(__a[0],__p)===null`));
  E(`S.day+=2`);
  ok('dias depois, comenta que você estava lá', E(`/estava lá quando o farol acendeu/.test(${U}.line656(__a[0],__p)||'')`));
  ok('comenta só uma vez com cada jogador', E(`${U}.line656(__a[0],__p)===null`));
  // fofoca
  E(`__far.rel=__far.rel||{}; __a[1].rel=__a[1].rel||{}; __a.forEach(o=>{ o.rel=o.rel||{}; o.rel[__far.id]=50; }); (__a[1].hm656||[]).forEach(m=>m.d=S.day-1); ${U}.spread656();`);
  ok('a fofoca leva a história a quem não viu', E(`(__far.hm656||[]).some(m=>m.id==='c3b'&&m.f==='ou')`), E(`__far.hm656`));
  E(`S.day+=1`); ok('quem só ouviu fala “disseram”', E(`/Disseram que o mar parou/.test(${U}.line656(__far,__p)||'')`));
  ok('conversa normal segue funcionando', E(`typeof talkLine(__a[2]||__a[0],__p)==='string'`));
  ok('o Despertar fica na memória da vila toda', E(`(()=>{ hsScene404('c25a',null,true); ${U}.queue656(); return (__far.hm656||[]).some(m=>m.id==='c25a'&&m.f==='vi'); })()`));
  step(1);
});
