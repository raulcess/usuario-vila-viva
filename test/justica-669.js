// Parte 669: julgamento e cadeia. Uso: node test/justica-669.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u669', J='window.__vila.u668';
  ok('parte carregada', E(`!!${U}&&!!BD.cadeia`));
  ok('multa tem teto', E(`${U}.fine669(3)===3&&${U}.fine669(99)===15`));
  ok('prefeito perdoa briga e multa furto', E(`${U}.auto669('briga')==='perdao'&&${U}.auto669('furto')==='multa'`));
  ok('espera 3 dias', E(`!${U}.late669(5,7)&&${U}.late669(5,8)`));
  ok('vila planeja a cadeia', E(`VILA_PLAN.some(x=>x[0]==='cadeia')`));
  E(`S.stock.tabuas=60; S.stock.minerio=60; /* tábua vale pouco (VALUE 1.2), e o furto do armazém só leva coisas de valor 2 ou mais */ S.ents.forEach(e=>{ e.bag.moedas=20; }); window.__c=${J}.cand668()[0]; window.__r=${J}.steal668(__c); ${J}.found668(__r);`);
  ok('caso achado espera julgamento', E(`__r.st==='achado'&&/Esperando julgamento/.test(governoHTML(me(),true))`));
  E(`window.__m0=__c.bag.moedas; window.__k0=S.stock.moedas|0;`);
  ok('multa tira do culpado', E(`${U}.judge669(__r.id,'multa',me())===null&&__r.st==='julgado'&&__c.bag.moedas===Math.max(0,__m0-15)`), E(`[__c.bag.moedas,__m0,__r]`));
  ok('julgado não julga de novo', E(`!!${U}.judge669(__r.id,'perdao',me())`));
  ok('conta como reincidência depois', E(`(__c.jz669&&__c.jz669.n)===1`));
  // cadeia
  E(`window.__r2=${J}.steal668(__c)||${J}.fight668(__c); ${J}.found668(__r2);`);
  ok('sem cadeia não prende', E(`!!${U}.judge669(__r2.id,'cadeia',me())&&__r2.st==='achado'`));
  E(`const c=S.center; const id=S.nextB++; S.blds[id]={id,type:'cadeia',x:c.x+5,y:c.y-6,w:2,h:2,done:true,owner:'vila',prog:1,need:1};`);
  ok('com cadeia prende 2 dias', E(`${U}.judge669(__r2.id,'cadeia',me())===null&&${U}.jailed669(__c)&&__c.jz669.n===2`));
  ok('preso não é suspeito de novo', E(`!${J}.cand668().includes(__c)`));
  E(`__c.x=1; __c.y=1; aiStep(__c,.1,false);`);
  ok('preso fica perto da cadeia', E(`(()=>{ const b=blds().find(b=>b.type==='cadeia'); return Math.max(Math.abs(__c.x-(b.x+1)),Math.abs(__c.y-(b.y+b.h)))<=3; })()`), E(`[__c.x,__c.y]`));
  ok('preso fala de arrependimento', E(`/arrepend|saio|apronto/.test(npcLine163(__c))`));
  ok('painel da cadeia mostra os presos', E(`/Presos/.test(bldPanel(blds().find(b=>b.type==='cadeia'),me()))`));
  E(`S.day=(S.day|0)+3; ${U}.day669();`);
  ok('cumpre a pena e sai', E(`!${U}.jailed669(__c)&&!__c.jail669`));
  // trabalho e prefeito
  E(`window.__r3=${J}.fight668(__c); ${J}.found668(__r3); ${U}.judge669(__r3.id,'trabalho',me()); __c.mo660={w:5,b:[]}; __c.bag.moedas=30; window.__k1=S.stock.moedas|0; ${U}.day669();`);
  ok('trabalho manda o salário ao cofre', E(`(S.stock.moedas|0)===__k1+5&&__c.bag.moedas===25`), E(`[S.stock.moedas,__k1,__c.bag.moedas]`));
  E(`window.__r4=${J}.fight668(__c); ${J}.found668(__r4); ${U}.day669(); S.day=(S.day|0)+4; ${U}.day669();`);
  ok('prefeito julga o atrasado', E(`__r4.st==='julgado'`), E(`__r4`));
  ok('salvar guarda a ficha', E(`(()=>{ const d=snapshot(); const o=d.ents.find(x=>x.id===__c.id); return o&&o.jz669&&o.jz669.n>=3; })()`));
  ok('desenho da cadeia não quebra', E(`(drawBld0(gctx,blds().find(b=>b.type==='cadeia')),true)`));
  step(2);
});
