// Parte 661: classes dos moradores. Uso: node test/classes-661.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u661', M='window.__vila.u660';
  ok('parte carregada', E(`!!${U}`));
  ok('roupa conta por 4 dias', E(`${U}.ok661(10,13,4)&&!${U}.ok661(10,14,4)&&!${U}.ok661(null,1,4)`));
  ok('lavrador não precisa de nada', E(`${U}.miss661({},5,0).length===0`));
  ok('artesão precisa de roupa e bebida', E(`JSON.stringify(${U}.miss661({roupa:5},5,1))==='["bebida"]'`));
  ok('sobe a artesão com moedas guardadas', E(`${U}.canUp661(1,[],25,1)&&!${U}.canUp661(1,[],5,1)&&!${U}.canUp661(1,['roupa'],99,1)`));
  ok('burguês pede casa de tijolo', E(`!${U}.canUp661(2,[],99,1)&&${U}.canUp661(2,[],99,2)`));
  ok('sobe depois de 3 dias', E(`(()=>{ let r={c:0}; for(let i=0;i<3;i++) r=${U}.step661(r,true,true); return r.c===1&&r.ch===1; })()`));
  ok('desce depois de 3 dias sem o que precisa', E(`(()=>{ let r={c:2}; for(let i=0;i<3;i++) r=${U}.step661(r,false,false); return r.c===1&&r.ch===-1; })()`));
  ok('lavrador não desce', E(`${U}.step661({c:0},false,false).c===0`));
  ok('categoria do item', E(`${U}.catOf661('tecido')==='roupa'&&${U}.catOf661('vinho')==='bebida'&&${U}.catOf661('vidro')==='fino'&&${U}.catOf661('pao')===null`));
  // um morador de IA vira artesão de verdade
  E(`window.__m=S.ents.find(e=>${M}.ai660(e)); __m.cl661={c:0}; __m.mo660={b:[],nd:{}}; __m.bag.moedas=60; S.stock.tecido=30; S.stock.cerveja=30; S.stock.moedas=0;`);
  ok('compra primeiro o que falta para subir', E(`(()=>{ const w=${M}.wants660(__m); return ['tecido','cerveja'].every(k=>w.indexOf(k)>=0&&w.indexOf(k)<w.indexOf('mel')); })()`), E(`${M}.wants660(__m).slice(0,8)`));
  E(`${M}.buy660(__m); ${M}.buy660(__m);`);
  ok('compras marcam roupa e bebida', E(`__m.mo660.nd.roupa===(S.day|0)&&__m.mo660.nd.bebida===(S.day|0)`), E(`__m.mo660`));
  E(`for(let i=0;i<3;i++){ __m.bag.moedas=60; __m.mo660.nd.roupa=S.day; __m.mo660.nd.bebida=S.day; ${U}.day661(); }`);
  ok('virou artesão', E(`${U}.cls661(__m)===1`), E(`__m.cl661`));
  ok('artesão ganha mais', E(`${M}.cls660(__m)===1&&${M}.wage660(1,0,1)>${M}.wage660(1,0,0)`));
  ok('ficha mostra a classe', E(`/Classe: <b>Artes/.test(famHTML(__m))`), E(`famHTML(__m).slice(0,200)`));
  E(`__m.mo660.nd={}; for(let i=0;i<3;i++) ${U}.day661();`);
  ok('sem roupa nem bebida volta a lavrador', E(`${U}.cls661(__m)===0`), E(`__m.cl661`));
  ok('alegria com prósperos', E(`${U}.joyN661([10,10,0])===2&&${U}.joyN661([0,0,9])===5`));
  E(`S.stock.vidro=0; S.stock.tapete=0; S.stock.perfume=0; S.stock.queijo=0; S.stock.garrafa_vidro=0; __m.cl661={c:1};`);
  ok('governo mostra classes e o que falta', E(`/Classes dos moradores/.test(governoHTML(me(),true))`));
  ok('salvar guarda a classe', E(`(()=>{ const d=snapshot(); const o=d.ents.find(x=>x.id===__m.id); return o&&o.cl661&&o.cl661.c===1; })()`));
  step(2);
});
