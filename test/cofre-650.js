// Parte 650: cofre e imposto. Uso: node test/cofre-650.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u650`));
  const U='window.__vila.u650';
  ok('lei nova entra na lista de leis', E(`!!LAWS527.imposto&&cleanLaws527(['imposto']).length===1`));
  ok('imposto é 10% arredondado para baixo, só valendo', E(`${U}.tax650(25,true)===2&&${U}.tax650(25,false)===0&&${U}.tax650(5,true)===0`));
  ok('cofre compra o que falta mais', E(`JSON.stringify(${U}.buy650({madeira:5,pedra:10},50))==='{"k":"madeira","n":10,"c":20}'&&${U}.buy650({madeira:5},10)===null&&${U}.buy650({madeira:50,pedra:50},99)===null`));
  // venda com imposto
  E(`window.__p=me(); __p.bag.moedas=0; __p.bag.trigo=40; S.stock.moedas=0; S.laws527=['imposto']; __p.sold=null;`);
  E(`sell126(__p,'trigo',30)`);
  ok('venda deu moedas e 10% foi para o cofre', E(`(S.stock.moedas|0)>0&&(S.stock.moedas|0)===Math.floor(((__p.bag.moedas|0)+(S.stock.moedas|0))*.1)`), E(`[__p.bag.moedas,S.stock.moedas]`));
  ok('livro anotou o imposto', E(`S.cf650.L[0].tx===S.stock.moedas`));
  E(`S.laws527=[]; window.__c0=S.stock.moedas; __p.bag.trigo=40; __p.sold=null; sell126(__p,'trigo',5);`);
  ok('sem a lei, nada vai para o cofre', E(`S.stock.moedas===__c0`));
  // compra de material
  E(`S.stock.moedas=60; S.stock.madeira=3; S.stock.pedra=50; window.__b=${U}.daily650();`);
  ok('cofre comprou madeira', E(`!!__b&&S.stock.madeira===13&&S.stock.moedas===40`), E(`[__b,S.stock.madeira,S.stock.moedas]`));
  ok('governo mostra o cofre e o livro', E(`(()=>{ const h=governoHTML(me(),true); return /Cofre da vila/.test(h)&&/Dia /.test(h); })()`));
  // convidado
  E(`S.laws527=['imposto']; window.__c1=S.stock.moedas; reqApply(['cf650',7],__p.id);`);
  ok('parte do convidado chega ao cofre', E(`S.stock.moedas===__c1+7`));
  ok('morador vota na lei nova sem erro', E(`typeof npcYes527(S.ents[0],'imposto')==='boolean'`));
  step(1);
});
