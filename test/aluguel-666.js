// Parte 666: aluguel de casas. Uso: node test/aluguel-666.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u666';
  ok('parte carregada', E(`!!${U}`));
  ok('preço justo sobe com nível, conforto e classe', E(`${U}.fair666(1,0,0)===1&&${U}.fair666(2,0,0)===3&&${U}.fair666(1,12,0)===3&&${U}.fair666(1,0,2)===3`));
  ok('aceita só o que é justo e cabe no bolso', E(`${U}.accept666(2,3,4)&&!${U}.accept666(5,3,9)&&!${U}.accept666(3,3,2)`));
  ok('quem não paga acumula dívida', E(`JSON.stringify(${U}.pay666(10,3,0))==='{"paid":3,"owe":0}'&&${U}.pay666(1,3,1).owe===2`));
  // uma casa da vila pronta
  E(`window.__h=blds().find(b=>b.type==='casa'&&b.done&&!b.own); if(!__h){ const c=S.center; const id=S.nextB++; S.blds[id]={id,type:'casa',x:c.x+6,y:c.y+6,w:2,h:2,done:true,owner:'vila',lvl:1,prog:1,need:1}; window.__h=S.blds[id]; }
     window.__p=me(); __p.bag.moedas=1000; S.bar330=clean330({});`);
  ok('há casa da vila', E(`!!__h`));
  ok('painel oferece comprar para alugar', E(`/Comprar para alugar/.test(bldPanel(__h,__p))`));
  ok('compra e paga o preço', E(`${U}.buy666(__p,__h,true)===null&&!!__h.al666&&__p.bag.moedas===1000-HOUSE_PRICE[0]`), E(`[__p.bag.moedas]`));
  ok('não compra duas vezes a mesma', E(`!!${U}.buy666(__p,__h,true)`));
  ok('muda o preço', E(`${U}.price666(__p,__h,2)===null&&__h.al666.pr===2&&${U}.price666(__p,__h,99)===null&&__h.al666.pr===20`));
  E(`${U}.price666(__p,__h,1); __h.al666.t=[]; S.ents.forEach(e=>{ if(e.homeId===__h.id) e.homeId=null; });`);
  // inquilino de IA com moedas
  E(`window.__m=S.ents.find(e=>window.__vila.u660.ai660(e)&&!e.partner); __m.bag.moedas=50; __m.homeId=null; __m.mo660={w:4,m:1,b:[]};`);
  ok('alguém aluga a casa', E(`(${U}.day666(), __h.al666.t.length>0)`), E(`__h.al666`));
  ok('inquilino mora lá', E(`__h.al666.t.every(id=>{ const e=S.ents.find(o=>o.id===id); return e&&e.homeId===__h.id; })`));
  E(`window.__t=S.ents.find(o=>o.id===__h.al666.t[0]); window.__c0=__t.bag.moedas; window.__g0=S.bar330.g[__p.id]|0;`);
  E(`${U}.day666();`);
  ok('inquilino paga e o aluguel cai na caixa da barraca', E(`(S.bar330.g[__p.id]|0)>__g0&&__t.bag.moedas<__c0`), E(`[S.bar330.g,__t.bag.moedas,__c0]`));
  ok('quem não é inquilino não dorme lá', E(`(()=>{ const o=S.ents.find(e=>!__h.al666.t.includes(e.id)&&e.id!==S.ctrl&&!PROF[e.prof].child); o.homeId=null; const b=bedOf51(o); return !b||b.id!==__h.id; })()`));
  ok('o inquilino continua com a cama dele', E(`(()=>{ const b=bedOf51(__t); return b&&b.id===__h.id; })()`));
  E(`S.ents.forEach(e=>{ if(!__h.al666.t.includes(e.id)&&e.id!==S.ctrl){ e.homeId=__h.id; } }); window.__vila.u666.fix666();`);
  ok('intruso perde a cama na casa de aluguel', E(`S.ents.every(e=>e.homeId!==__h.id||__h.al666.t.includes(e.id))`));
  E(`__h.al666.t.forEach(id=>{ const e=S.ents.find(o=>o.id===id); if(e) e.bag.moedas=0; }); for(let i=0;i<3;i++) ${U}.day666();`);
  ok('3 dias sem pagar: vai embora', E(`!__h.al666.t.includes(__t.id)&&__t.homeId!==__h.id`), E(`__h.al666`));
  ok('painel do dono mostra o aluguel', E(`/Aluguel por dia/.test(bldPanel(__h,__p))`));
  ok('governo mostra casas de aluguel', E(`/Casas de aluguel/.test(governoHTML(__p,true))`));
  E(`window.__m1=__p.bag.moedas;`);
  ok('devolve e recebe metade', E(`${U}.sell666(__p,__h,true)===null&&!__h.al666&&__p.bag.moedas===__m1+Math.floor(HOUSE_PRICE[0]*.5)`));
  ok('salvar guarda o livro do dinheiro', E(`(()=>{ S.mo660={d:S.day|0,ref:3,cmp:2,bar:1,sal:9}; const d=snapshot(); return d.mo660&&d.mo660.ref===3; })()`));
  ok('limpar o aluguel do save', E(`(()=>{ const a=${U}.clean666({o:5,on:'<x>',pr:99,t:[1,'a'],ow:{'2':4,'b':1}}); return a.pr===20&&a.t.length===1&&a.on==='x'&&a.ow['2']===4&&!a.ow.b; })()`));
  step(2);
});
