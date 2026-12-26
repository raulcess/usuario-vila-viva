// Parte 667: o mercado de casas. Uso: node test/aluguel-667.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u667', A='window.__vila.u666';
  ok('parte carregada', E(`!!${U}`));
  ok('troca só por mais barata e tão boa', E(`${U}.better667(5,10,3,10)&&!${U}.better667(5,10,3,9)&&!${U}.better667(3,10,3,20)`));
  // duas casas de aluguel de donos diferentes
  E(`const c=S.center; const mk=(dx)=>{ const id=S.nextB++; S.blds[id]={id,type:'casa',x:c.x+dx,y:c.y+8,w:2,h:2,done:true,owner:'vila',lvl:1,prog:1,need:1}; return S.blds[id]; };
     window.__h1=mk(-8); window.__h2=mk(8); window.__p=me(); __p.bag.moedas=2000; S.bar330=clean330({});
     ${A}.buy666(__p,__h1,true); __h1.al666.t=[]; __h1.al666.pr=3;
     ${A}.buy666({id:777,name:'Outro',bag:{moedas:999}},__h2,true); __h2.al666.t=[]; __h2.al666.pr=1;
     window.__m=S.ents.find(e=>window.__vila.u660.ai660(e)&&!e.partner); __m.bag.moedas=50; __h1.al666.t=[__m.id]; __m.homeId=__h1.id;`);
  ok('inquilino troca pela mais barata', E(`${U}.switch667()===1&&__h2.al666.t.includes(__m.id)&&__m.homeId===__h2.id&&!__h1.al666.t.includes(__m.id)`), E(`[__h1.al666.t,__h2.al666.t]`));
  // arrumar a casa
  E(`__p.bag.tabuas=50; __p.bag.tecido=20; __p.bag.vidro=20; __p.bag.tijolo=30; __p.bag.tapete=2; window.__c0=comfortOf(__h1); window.__f0=${A}.fairOf666(__h1,null);`);
  ok('arrumar gasta material e dá conforto', E(`${U}.fix667(__p,__h1,true)===null&&__h1.al666.cf===1&&__p.bag.tabuas===40&&__p.bag.tecido===17&&comfortOf(__h1)===__c0+6`));
  ok('preço justo sobe', E(`${A}.fairOf666(__h1,null)===__f0+1`));
  E(`${U}.fix667(__p,__h1,true); ${U}.fix667(__p,__h1,true);`);
  ok('para em 3 etapas', E(`__h1.al666.cf===3&&!!${U}.fix667(__p,__h1,true)`));
  ok('não arruma casa dos outros', E(`!!${U}.fix667(__p,__h2,true)`));
  ok('casa arrumada ganha da outra', E(`(()=>{ __h1.al666.pr=1; __h2.al666.pr=2; __h2.al666.t=[__m.id]; __h1.al666.t=[]; __m.homeId=__h2.id; return ${U}.switch667()===1&&__h1.al666.t.includes(__m.id); })()`));
  ok('lista das suas casas na barraca', E(`/Suas casas de aluguel/.test(barHTML330(__p))`), E(`barHTML330(__p).slice(-300)`));
  ok('painel do dono oferece arrumar ou diz que está arrumada', E(`/toda arrumada/.test(bldPanel(__h1,__p))`));
  ok('inquilino comenta o aluguel às vezes', E(`(()=>{ for(let i=0;i<200;i++){ const l=npcLine163(__m); if(/aluguel/i.test(l||'')) return true; } return false; })()`));
  step(5);
});
