// Parte 651: capítulo 1 sem trava. Uso: node test/historia-651.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u651';
  ok('parte carregada', E(`!!${U}`));
  ok('frutas valem em trio e pão vem antes', E(`JSON.stringify(${U}.pick651({frutas:5,pao:1}))==='{"k":"pao","n":1}'&&JSON.stringify(${U}.pick651({frutas:3}))==='{"k":"frutas","n":3}'&&${U}.pick651({frutas:2,moedas:50})===null`));
  // abre o capítulo 1 com Tainá na vila
  E(`window.__setH=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); }; S.hs403=null; S.hs404q=[]; S.era=1; S.day=7; __setH(10); const H=hs403(); H.c=CH403.findIndex(c=>c.id==='c1'); H.st=0; hsTick403(); window.__vila.u405.tick405(); window.__t=tai405();`);
  ok('capítulo 1 aberto e Tainá chegou', E(`!!__t&&S.hs403.st>0`));
  ok('a dica da meta fala do armazém', E(`/armazém/.test(CH403.find(c=>c.id==='c1').g.find(g=>g.k==='comida').h)`));
  E(`__p.x=__t.x+1; __p.y=__t.y; __p.bag.pao=0; __p.bag.peixe=0; __p.bag.frutas=0; __p.bag.carne=0; __p.bag.mel=0; S.stock.pao=0; S.stock.peixe=0; S.stock.carne=0; S.stock.mel=0; S.stock.frutas=0; sheetPid=__t.id;`);
  ok('sem comida em lugar nenhum, a ficha diz onde achar', E(`/armazém está sem comida/.test(pessoaHTML(__p))`));
  ok('a ficha avisa que moedas não contam', E(`/Moedas e gemas não contam/.test(pessoaHTML(__p))`));
  E(`S.stock.pao=1; S.stock.frutas=4;`);
  ok('com comida no armazém aparece o botão', E(`/data-b="hs651"/.test(pessoaHTML(__p))`));
  E(`bldAction('hs651',__p)`);
  ok('levar comida conta e tira do armazém', E(`S.hs403.d.comida===1&&S.stock.pao===0`), E(`[S.hs403.d,S.stock.pao]`));
  E(`bldAction('hs651',__p)`);
  ok('segunda vez usa as frutas', E(`S.hs403.d.comida===2&&S.stock.frutas===1`), E(`[S.hs403.d,S.stock.frutas]`));
  E(`S.stock.pao=5; bldAction('hs651',__p)`);
  ok('só dois presentes por dia', E(`S.stock.pao===5`));
  ok('meta cumprida some da ficha', E(`!/hs651/.test(pessoaHTML(__p))`));
  // convidado: pedido ao anfitrião
  E(`S.hs403.d.comida=0; S.stock.pao=2; reqApply(['hs651'],__p.id);`);
  ok('pedido do convidado conta no anfitrião', E(`S.hs403.d.comida===1&&S.stock.pao===1`), E(`[S.hs403.d,S.stock.pao]`));
  // Tainá na fogueira à noite
  E(`S.hs403.f.rt_c1a=1; S.rt654=null;`); // a cena de chegada (Parte 654) já passou
  E(`const fr=fire405(); const sp=window.__vila.u405.spot405(fr.x,fr.y,9,13,(x,y)=>inb(x,y)&&walk(x,y)&&!bldAt(x,y)&&!!bfs(x,y,(a,b)=>Math.hypot(a-fr.x,b-fr.y)<=2&&walk(a,b)?{x:a,y:b}:null,9000),600)||{x:fr.x+10,y:fr.y}; __t.x=sp.x; __t.y=sp.y; __t.state='idle'; __t.timer=0; __t.inHome=false; __t.path=[]; __t.job=null; __setH(19.5); __p.x=fr.x-12; __p.y=fr.y-12; window.__d0=Math.hypot(__t.x-fr.x,__t.y-fr.y);`);
  ok('às 19h30 ela quer ir para a fogueira', E(`${U}.want651(__t)`));
  step(20);
  ok('Tainá anda até a fogueira e fica acordada', E(`(()=>{ const fr=fire405(); return Math.hypot(__t.x-fr.x,__t.y-fr.y)<__d0&&__t.state!=='sleep'; })()`), E(`[__d0,Math.hypot(__t.x-fire405().x,__t.y-fire405().y),__t.state]`));
  E(`__setH(22.5)`); ok('depois das 21h30 ela segue a vida', E(`!${U}.want651(__t)`));
  E(`__setH(20); S.hs403.f.c1h=1`); ok('depois de ouvir a história ela não é mais puxada', E(`!${U}.want651(__t)`));
  // texto da estação
  E(`__t.ds={s:1,k:'carne',d:0}; S.season=1;`);
  ok('“Desejo deste verão”', E(`/Desejo deste verão/.test(pessoaHTML(__p))&&!/desta verão/.test(pessoaHTML(__p))`));
  // andar pelo mapa não vira “vivendo sozinho”
  E(`auto=false; cw46={path:[[__p.x+1,__p.y]],tgt:null,goal:null}; lastInput=-1e9; stepFrame(performance.now()+50,false);`);
  ok('andando até um lugar, não passa a viver sozinho', E(`auto===false`));
  E(`cw46=null; lastInput=-1e9; stepFrame(performance.now()+100,false);`);
  ok('parado de verdade, passa a viver sozinho', E(`auto===true`));
  E(`auto=false; lastInput=performance.now();`);
  // dicas esperam a conversa
  E(`try{ localStorage.removeItem('vila-tips144'); }catch(e){} DLG404={id:'x',L:[['guardiao','oi']],i:0}; TIPT144=0; tips144(1);`);
  ok('dica não abre por cima de conversa', E(`!document.getElementById('tip144')`));
  E(`DLG404=null;`);
  // volta depois de um tempo: a história andou
  E(`window.__c0=S.hs403.c; ${U}.setPre({c:__c0,q:0,at:0}); S.hs403.c=__c0+1;`);
  ok('na volta, o diário conta que a história andou', E(`/história andou/.test(${U}.check651(true)||'')&&S.log.some(l=>/A história andou enquanto você estava fora/.test(l.txt))`));
  ok('o aviso sai uma vez só', E(`${U}.check651(true)===null`));
  E(`cuDone71=0; loadedAt71=Date.now()-8*60*1000*3; catchUp71();`);
  ok('a volta de verdade arma o aviso sem erro', E(`!!S.cu71`));
  step(1);
});
