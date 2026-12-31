// Parte 659: ato V mais cheio. Uso: node test/historia-659.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u659', U4='window.__vila.u654';
  ok('parte carregada', E(`!!${U}`));
  // 1) o primeiro tremor
  E(`S.hs403=null; S.hs404q=[]; hs403(); S.rt654=null; ${U4}.resetQ(); ${U4}.queue654(); window.__fr=fire405(); window.__sp=${U}.seaPt659(__fr.x,__fr.y);`);
  ok('existe mar perto da fogueira para olhar', E(`!!__sp`));
  E(`window.__bi=S.animals.filter(a=>a.hp>0&&!(MON[a.kind]&&!MON[a.kind].neutral)).slice(0,3); __bi.forEach((a,i)=>{ a.x=__fr.x+2+i; a.y=__fr.y+2; a.cd=0; }); window.__vz=S.ents.filter(e=>e.id!==S.ctrl&&PROF[e.prof]&&e!==tai405()).slice(0,3); __vz.forEach((e,i)=>{ release(e); e.path=[]; e.state='idle'; e.x=__fr.x-1-i; e.y=__fr.y; });`);
  E(`hsScene404('c21a',null); ${U4}.queue654();`);
  ok('o primeiro tremor vira cena encenada', E(`S.rt654&&S.rt654.id==='c21a'`), E(`JSON.stringify(S.rt654&&S.rt654.id)`));
  E(`for(let i=0;i<4;i++) ${U4}.tick654(.5)`); step(2);
  ok('os bichos param e olham para o mar', E(`__bi.length===0||__bi.every(a=>a.look659&&a.cd>5)`));
  ok('os moradores saem andando para a praia', E(`__vz.some(e=>e.lk659&&((e.path&&e.path.length)||Math.hypot(e.x-__sp.x,e.y-__sp.y)<=3.5))`), E(`JSON.stringify(__vz.map(e=>[e.x,e.y,!!e.lk659,(e.path||[]).length]))`));
  // 2) Lumiar
  E(`S.hs403.f.e2='mao'`);
  ok('a entrada de Lumiar mostra a rua das famílias e o Rei Velho', E(`(()=>{ const L=SC404.lm1e.l; return L.some(l=>/Casa dos Barreto/.test(l[1]))&&L.some(l=>l[0]==='reivelho'&&/dividiram o pão/.test(l[1])); })()`));
  E(`S.hs403.f.e2='dist'`); ok('com distância, o Rei Velho é mais frio', E(`SC404.lm1e.l.some(l=>/Nem todo mundo/.test(l[1]))`));
  E(`window.__p0=me(); __p0.lm659=0; DLG404=null; DG={lm417:1}; try{ dgFloor(1); }catch(e){} DG=null;`);
  step(1);
  ok('a cena abre na primeira descida, só uma vez por jogador', E(`__p0.lm659===1`));
  E(`DG=null; DLG404=null; try{ dlgClose404(); }catch(e){}`);
  // 3) vigília
  E(`const F=S.hs403.f; F.mtp=__vz[0].id; F.mtgBy=__vz[1].id; F.mtg=1; F.cf_adiv=1; F.el4by=__vz[2].id; F.e2='mao'; F.boiLast='mata';`);
  ok('Nuno lembra quem ficou de vigia e quem montou a isca', E(`visits420().some(l=>l[0]==='tai'&&l[1].includes(__vz[0].name)&&l[1].includes(__vz[1].name))`), E(`JSON.stringify(visits420())`));
  ok('a Geada Rasteira conta as árvores em volta das casas', E(`visits420().some(l=>l[0]==='curu'&&/\\d+ árvores/.test(l[1]))`));
  ok('Seu Lodo pergunta da brasa a quem trouxe', E(`visits420().some(l=>l[0]==='lodo'&&l[1].includes(__vz[2].name))`));
  ok('Corina vem cantar e a Fornalha Viva conta de novo', E(`(()=>{ const L=visits420(); return L.some(l=>l[0]==='corina')&&L.some(l=>/contando de novo/.test(l[1])); })()`));
  // 4) créditos
  E(`const H=S.hs403; H.w={0:[__vz[0].id,__vz[1].id],3:[__vz[2].id],10:[__vz[0].id,__vz[1].id,__vz[2].id,99999]};`);
  ok('os créditos listam quem ajudou em cada capítulo', E(`(()=>{ const L=${U}.credits659(); return L.some(l=>l[1].startsWith(CH403[0].t+': ')&&l[1].includes(__vz[0].name)&&/ e /.test(l[1]))&&L.some(l=>l[1].startsWith(CH403[3].t+': ')); })()`), E(`JSON.stringify(${U}.credits659())`));
  ok('quem não existe mais não aparece', E(`!${U}.credits659().some(l=>/undefined|null/.test(l[1]))`));
  ok('nome repetido não aparece duas vezes e lista longa diz “e mais”', E(`${U}.list659([1,1,2,3,4,5,6].map(i=>S.ents[i%S.ents.length].id),2).split(${U}.list659([S.ents[1].id])).length<=2`));
  E(`const F=S.hs403.f; F.fin='A'; F.find=S.day|0; F.sc_c25f=S.day|0; S.hs404q=[];`);
  E(`${U}.cr659()`);
  ok('depois do final, a cena dos créditos entra na fila', E(`(S.hs404q||[]).some(x=>x.id==='c25c')`));
  E(`dlgOpen404('c25c')`); step(1);
  ok('e os créditos sobem na tela', E(`!!document.getElementById('roll659')`));
  ok('tocar fecha os créditos', E(`(()=>{ document.getElementById('roll659').click(); return !document.getElementById('roll659'); })()`));
  E(`try{ dlgClose404(); }catch(e){}`);
  ok('nenhuma fala nova passa de 180 letras', E(`['lm1e','c25c'].every(id=>SC404[id].l.every(l=>l[1].length<=180&&SPK404[l[0]]))&&visits420().every(l=>l[1].length<=180&&SPK404[l[0]])`));
  step(1);
});
