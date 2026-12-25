// Guardião personalizado da vila (Parte 585) no jsdom. Uso: node gn-guardiao585.js <vila-viva.html>
require('./_gn')(process.argv[2],(E,ok,tick,w)=>{
  E(`lobby=false; auto=false; window.__p=S.ents.find(e=>!PROF[e.prof].child); S.ctrl=__p.id; __p.tr566={s:99,old:1}; S.inside=null; DG=null; S.day=1; S.gd585=null; window.__f=blds().find(b=>b.type==='fogueira');`);
  const U=E('window.__vila.u585');
  const c=U.clean585({n:'<b>Lumi</b> muito comprido demais',c:'xx',o:'estrela',e:'coroa',r:'petala',j:'sabio',set:1}); ok('limpa nome e opções inválidas', c.n.length<=16&&!/[<>]/.test(c.n)&&c.c===''&&c.o==='estrela', c);
  let allOk=true; for(let i=0;i<30;i++){ const r=U.rand585(); const k=U.clean585(r); if(JSON.stringify(k)!==JSON.stringify(Object.assign({},r))) allOk=false; } ok('sorteio sempre dá opções válidas', allOk);
  const combos=U.OPT585.c.length*U.OPT585.o.length*U.OPT585.e.length*U.OPT585.r.length*U.OPT585.j.length; ok('muitas combinações', combos>=8000, combos);
  const fh=E(`final326({name:'Ana',sn:'Silva',fem:true,prof:'coletor',skin:SKIN[0],hair:HAIR164()[0],hs:0})`); ok('etapa final da entrada tem a opção do Guardião', /Personalizar o Guardião/.test(fh)&&/Missões do Guardião para começar/.test(fh), fh.slice(-600));
  E('window.__vila.u585.open585()'); const o=w.document.getElementById('gd585'); ok('janela abre com prévia', o&&!o.hidden&&!!o.querySelector('canvas'));
  const click=s=>o.querySelector(`[data-gd585="${s}"]`).click();
  click('c:azul'); click('o:estrela'); click('e:coroa'); click('r:petala'); click('j:sabio'); w.document.getElementById('gd585n').value='Lumi'; click('ok:1');
  const g=E('S.gd585'); ok('escolha salva na vila', g&&g.n==='Lumi'&&g.c==='azul'&&g.o==='estrela'&&g.e==='coroa'&&g.r==='petala'&&g.j==='sabio'&&g.set===1, g);
  ok('janela fecha ao salvar', o.hidden);
  ok('vai para o save', /"gd585":\{"n":"Lumi"/.test(E('JSON.stringify(snapshot())')));
  ok('vai para a rede (META)', E("META.includes('gd585')"));
  const pal=E('JSON.stringify(PAL576)'); let dok=true; for(let f=0;f<8;f++){ try{ E(`drawForm576(document.createElement('canvas').getContext('2d'),20,20,1,${f},2,false)`); }catch(e){ dok=false; } } ok('desenha as 8 formas com a escolha', dok); ok('cores da forma voltam depois do desenho', E('JSON.stringify(PAL576)')===pal);
  const L=E('ola566(__p)'); ok('boas-vindas com o nome e o jeito', L.some(x=>/Eu sou Lumi, o Guardião de/.test(x))&&L.some(x=>/A ilha esperava por você/.test(x)), L);
  ok('nome na caixa de fala', /Lumi, o Guardião/.test(E('SPK404.guardiao().name')));
  ok('final da trilha com a fala do jeito', E('fin566()').some(x=>/quem cuida da vila/.test(x)));
  ok('quem hospeda muda depois pela fogueira', /Personalizar o Guardião/.test(E('bldPanel(__f,__p)')));
  E("role='guest'"); ok('convidado não muda o Guardião', !/data-gd585open/.test(E('bldPanel(__f,__p)'))&&!/Personalizar o Guardião/.test(E(`final326({name:'Ana',sn:'Silva',fem:true,prof:'coletor',skin:SKIN[0],hair:HAIR164()[0],hs:0})`))); E("role='solo'");
  E('S.day=10'); ok('depois dos primeiros dias a entrada não oferece mais', !/data-gd585open/.test(E(`final326({name:'Ana',sn:'Silva',fem:true,prof:'coletor',skin:SKIN[0],hair:HAIR164()[0],hs:0})`)));
  E(`window.__n=bornNew({name:'Bia',sn:'Lima',fem:true,prof:'coletor',tut326:0});`); ok('quem escolhe Pular as missões entra sem a trilha', E('__n.tr566.pul===1'));
  E(`window.__n2=bornNew({name:'Caio',sn:'Lima',fem:false,prof:'coletor',tut326:1});`); ok('quem escolhe Mostrar entra com a trilha', E('__n2.tr566.s===0&&!__n2.tr566.pul'));
});
