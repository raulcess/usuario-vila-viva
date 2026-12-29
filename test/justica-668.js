// Parte 668: guarda e justiça, as ocorrências. Uso: node test/justica-668.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u668';
  ok('parte carregada', E(`!!${U}`));
  ok('vila feliz e cheia de casa fica calma', E(`${U}.unrest668(70,0,20,0,15,0,false,false)===0`));
  ok('tristeza, falta de cama e pobreza agitam', E(`${U}.unrest668(20,5,20,10,15,0,false,false)>${U}.unrest668(35,0,20,0,15,0,false,false)`));
  ok('guardas, posto e toque de recolher acalmam', E(`(()=>{ const a=${U}.unrest668(10,5,20,10,15,0,false,false), b=${U}.unrest668(10,5,20,10,15,2,true,true); return b<a*.6; })()`));
  ok('tem teto', E(`${U}.unrest668(0,20,20,15,15,0,false,false)<=.8`));
  ok('nomes da ordem', E(`${U}.level668(0)==='Calma'&&${U}.level668(.6)==='Perigosa'`));
  ok('investigação anda com guardas', E(`${U}.prog668(0,true)===0&&${U}.prog668(1,false)===1&&${U}.prog668(2,true)===3`));
  E(`S.stock.tabuas=60; S.stock.minerio=60; /* tábua vale pouco (VALUE 1.2), e o furto do armazém só leva coisas de valor 2 ou mais */ S.ents.forEach(e=>{ e.bag.moedas=20; }); window.__c=${U}.cand668()[0];`);
  ok('jogador nunca é suspeito', E(`!${U}.cand668().includes(me())`));
  E(`window.__t0=S.stock.tabuas; window.__pm=me().bag.moedas; window.__r=${U}.steal668(__c);`);
  ok('furto registra o caso', E(`!!__r&&__r.k==='furto'&&__r.st==='aberto'&&S.cr668.L.length===1`), E(`__r`));
  ok('furto não mexe na mochila de jogador', E(`me().bag.moedas===__pm`));
  E(`window.__f=${U}.fight668(__c);`);
  ok('briga registra e estraga a amizade', E(`!!__f&&__f.k==='briga'&&S.cr668.L.length===2`));
  // investigação com guarda
  E(`S.ents.find(e=>e!==__c&&e.id!==S.ctrl&&!PROF[e.prof].child).prof='guarda'; S.cr668.L.forEach(r=>{ r.d=(S.day|0)-1; }); S.joy=90;`);
  E(`for(let i=0;i<2;i++) ${U}.day668();`);
  ok('a guarda descobre quem foi', E(`S.cr668.L.filter(r=>r.id<=2).every(r=>r.st==='achado')`), E(`S.cr668.L`));
  ok('o furtado volta', E(`(()=>{ if(__r.v==='vila'){ const k=Object.keys(__r.it)[0]; return (S.stock[k]|0)>=0&&(__c.bag[k]|0)===0; } return true; })()`));
  E(`S.cr668.L.push({id:99,d:(S.day|0)-8,k:'furto',c:__c.id,cn:'x',v:'vila',vn:'armazém',it:{},st:'aberto',p:0}); ${U}.day668();`);
  ok('caso velho arquiva', E(`S.cr668.L.find(r=>r.id===99).st==='arquivado'`));
  ok('governo mostra a ordem e os casos', E(`(()=>{ const h=governoHTML(me(),true); return /Guarda e justiça/.test(h)&&/Ordem: /.test(h)&&/Dia /.test(h); })()`));
  ok('salvar e limpar', E(`(()=>{ const d=snapshot(); const c=${U}.clean668(JSON.parse(JSON.stringify(d.cr668))); return c.L.length===S.cr668.L.length&&${U}.clean668({L:[{k:'x'}]}).L.length===0; })()`));
  step(3);
});
