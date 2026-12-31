// Parte 890: contos e falas da mitologia própria. Uso: node test/mito-890.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const OLD='/Tainá|Caetano|Naiá|Saci|Matinta|Boiúna|Lumiar|Filhos|Cobra|\\belos?\\b|encantad|Mãe-do-Ouro|Mãe-d|Fulozinha|Comadre|Pisadeira|Alamoa|Olavo|Dormente|Boitatá|Boto|\\bboto\\b|\\bmula\\b|Círculo|barquinho|Touro|touro|Fitas e Espelho|cobra/';
  ok('nomes novos dos contos',J(`window.__vila.u418.CT418.map(c=>c.n).join('|')`)==='O Veio que Esfria|A Estrela Pequena|Um Dia no Barco de Nuno|Pão aos Remeiros|A Faroleira Perdida|Noites Geladas|Furta-brasas Mansos|O Friorento Pequeno|A Dança das Lanternas|As Charadas de Benício|O Lobo Branco|A Garrafa do Corsário',J(`window.__vila.u418.CT418.map(c=>c.n)`));
  const B1=J(`(()=>{ const H=S.hs403||(S.hs403=hsClean403({})), out=[]; window.__vila.u418.CT418.forEach(c=>{ let t=c.n+' '+c.boato+' '+c.fim; try{ t+=' '+c.st(H).map(x=>x[1]).join(' '); }catch(e){} const m=t.match(${OLD}); if(m) out.push(c.id+':'+m[0]); }); return out; })()`);
  ok('boatos, passos e fins sem folclore',B1.length===0,B1);
  const B2=J(`(()=>{ const out=[]; for(const id of ['ct1a','ct2a','ct3a','ct3b','ct3c','ct3d','ct4a','ct5a','ct8a','ct9a','ct10a','ct12a']){ const t=SC404[id].t+' '+scLines404(id,'Ana').map(l=>l[1]+' '+SPK404[l[0]]().name).join(' '); const m=t.match(${OLD}); if(m) out.push(id+':'+m[0]); } for(const k of ['carta14','carta15','carta16','carta17','carta18','carta19','conto3','conto4','conto6','conto7','conto8','conto10','conto11']){ const m=String(PG403[k]).match(${OLD}); if(m) out.push(k+':'+m[0]); } return out; })()`);
  ok('cenas, cartas e páginas dos contos sem folclore',B2.length===0,B2);
  ok('charadas com respostas novas',J(`window.__vila.u419.ADV419.map(a=>a[2][a[3]]).join('|')`)==='Os Furta-brasas|As sete brasas|A Fornalha Viva|Os três faróis');
  ok('itens e quem fala com nome novo',J(`ITEMS.pepita_mae.n==='Pepita Quente'&&ITEMS.pena_matinta.n==='Pena de Furta-brasa'&&LABEL.cha_boanoite==='Chá de Lume'&&SPK404.matinta().name==='Benício'&&SPK404.alma().name==='Um friorento pequeno'&&SPK404.maedagua().name==='A Velha Faroleira'&&SPK404.reivelho().name==='A Estrela Pequena'`));
  ok('Nuno dá bom dia e lembra de quem achou o caco',J(`(()=>{ const p=me(); const a=window.__vila.u431.caeLine431({bqby:p.id},p), b=window.__vila.u431.caeLine431({bqby:-5},p); return /caco/.test(a)&&/Nuno/.test(b)&&!/Caetano|barquinho/.test(a+b); })()`));
  const B3=J(`(()=>{ const L=window.__vila.u657.L657; return L.filter(x=>${OLD}.test(x[2])).map(x=>x[0]+': '+x[2]); })()`);
  ok('as 120 falas dos moradores sem folclore',B3.length===0,B3);
  ok('falas curtas e ids únicos',J(`(()=>{ const L=window.__vila.u657.L657; return L.length===120&&new Set(L.map(x=>x[0])).size===120&&L.every(x=>x[2].length<=140); })()`));
  ok('textos gravados dos contos trocados',J(`window.__vila.u880.txt880('Conto da Ilha: “Fitas e Espelho” chegou ao fim.')==='Conto da Ilha: “O Veio que Esfria” chegou ao fim.'&&window.__vila.u880.txt880('A Mãe-do-Ouro voltou e deixou a Pepita da Mãe para quem soube parar.')==='O vulto de gelo voltou e deixou a Pepita Quente para quem soube parar.'`));
  ok('desenhos dos contos rodam',J(`(()=>{ try{ const c=document.createElement('canvas').getContext('2d'); const F=S.hs403.f; F.ct_touro=1; F.tox=5; F.toy=5; F.ct_alamoa=1; F.alx=6; F.aly=6; const d0=S.day; S.day=8; window.__vila.u418 && drawPeg207(c); S.day=d0; delete F.ct_touro; delete F.ct_alamoa; return true; }catch(e){ return String(e); } })()`)===true);
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
