// Parte 640: doar do seu jeito. Uso: node test/doar-640.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step,w)=>{
  ok('parte carregada', E(`!!window.__vila.u640`));
  const U='window.__vila.u640';
  ok('clamp não passa do que tem', E(`${U}.clamp640(9,5)===5&&${U}.clamp640(-2,5)===0`));
  ok('passo maior com muito material', E(`${U}.step640(10)===1&&${U}.step640(40)===5`));
  ok('total conta itens e tipos', E(`JSON.stringify(${U}.total640({madeira:3,pedra:0,peixe:2}))`)==='{"n":5,"t":2}');
  // perto da fogueira
  E(`(()=>{ const b=blds().find(b=>b.done&&(b.type==='fogueira'||b.type==='armazem')); __p.x=b.x-1; __p.y=b.y; S.ctrl=__p.id; })()`);
  ok('perto do armazém', E(`nearStore(me())`));
  E(`me().bag.madeira=10; me().bag.pedra=6; me().bag.peixe=5; window.__s0={m:S.stock.madeira|0,p:S.stock.pedra|0,f:S.stock.peixe|0};`);
  // botão abre a janela e não doa
  E(`updateHUD(); $('giveBtn').disabled=false; $('giveBtn').click();`);
  ok('botão Doar abre a janela', E(`!!document.getElementById('dg640')`));
  ok('clique no botão não doou nada', E(`me().bag.madeira===10&&me().bag.pedra===6`));
  ok('janela mostra Doar tudo e a lista', E(`(()=>{ const t=document.getElementById('dg640').textContent; return /Doar tudo/.test(t)&&/Madeira/i.test(t)&&/Pedra/i.test(t); })()`));
  // escolher 4 madeiras e 2 peixes
  E(`${U}.act640('+:madeira'); ${U}.act640('+:madeira'); ${U}.act640('+:madeira'); ${U}.act640('+:madeira'); ${U}.act640('+:peixe'); ${U}.act640('+:peixe');`);
  ok('escolha guardada', E(`${U}.SEL640.madeira===4&&${U}.SEL640.peixe===2`));
  ok('botão mostra o total', E(`/Doar escolhidos \\(6 de 2 tipos\\)/.test(document.getElementById('dg640').textContent)`));
  E(`${U}.act640('go')`);
  ok('doou só a madeira escolhida', E(`me().bag.madeira===6&&(S.stock.madeira|0)===__s0.m+4`), E(`[me().bag.madeira,S.stock.madeira,__s0.m]`));
  ok('pedra ficou na mochila', E(`me().bag.pedra===6&&(S.stock.pedra|0)===__s0.p`));
  ok('peixe: doou os 2 escolhidos (a comida guardada não atrapalha)', E(`me().bag.peixe===3&&(S.stock.peixe|0)===__s0.f+2`), E(`[me().bag.peixe,S.stock.peixe,__s0.f]`));
  ok('janela fecha depois de doar', E(`!document.getElementById('dg640')`));
  // Só materiais
  E(`${U}.open640(); ${U}.act640('mat');`);
  ok('Só materiais marca madeira e pedra, não peixe', E(`${U}.SEL640.madeira===6&&${U}.SEL640.pedra===6&&!${U}.SEL640.peixe`));
  E(`${U}.act640('clr')`); ok('Limpar zera', E(`${U}.total640(${U}.SEL640).n===0`));
  // Doar tudo faz o de antes (guarda 3 de comida)
  E(`${U}.act640('all')`);
  ok('Doar tudo leva materiais e guarda 3 de comida', E(`me().bag.madeira===0&&me().bag.pedra===0&&me().bag.peixe===3`), E(`[me().bag.madeira,me().bag.pedra,me().bag.peixe]`));
  ok('Doar tudo fecha a janela', E(`!document.getElementById('dg640')`));
  // tecla G abre
  E(`me().bag.madeira=2; document.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyG',key:'g',bubbles:true}));`);
  ok('tecla G abre a janela sem doar', E(`!!document.getElementById('dg640')&&me().bag.madeira===2`));
  E(`document.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyG',key:'g',bubbles:true}));`);
  ok('G de novo fecha', E(`!document.getElementById('dg640')`));
  // outros caminhos continuam doando tudo
  E(`give();`); ok('give() direto (armazém, entrega sozinha) doa tudo', E(`me().bag.madeira===0`));
  step(1);
});
