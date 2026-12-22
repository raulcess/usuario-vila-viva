// Parte 313: dicas desenhadas. Uso: node test/dicas-313.js [caminho/vila-viva.html]
const {html,ok,fn,run,fim}=require('./lib-29x.js');
const F=run([fn('tipText313'),fn('tipPos313')].join('\n'),{Math,String},['tipText313','tipPos313']);
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
ok('separa o atalho do texto',eq(F.tipText313('Caderno (C)'),{t:'Caderno',kb:'C'}));
ok('atalho com Shift',eq(F.tipText313('Aceno (Shift+1)'),{t:'Aceno',kb:'Shift+1'}));
ok('texto sem atalho fica inteiro',eq(F.tipText313('Som e gráficos'),{t:'Som e gráficos',kb:''}));
ok('parênteses que não são atalho ficam no texto',eq(F.tipText313('Copiar o link (para amigos)'),{t:'Copiar o link (para amigos)',kb:''}));
const r={left:100,top:200,width:40,height:30,right:140,bottom:230};
let p=F.tipPos313(r,120,28,800,600); ok('fica em cima do botão, centralizada',!p.below&&p.y===200-9-28&&p.x===60,p);
p=F.tipPos313({left:100,top:10,width:40,height:30,right:140,bottom:40},120,28,800,600); ok('sem espaço em cima, vai para baixo',p.below&&p.y===49,p);
p=F.tipPos313({left:2,top:200,width:20,height:20,right:22,bottom:220},120,28,800,600); ok('nunca sai pela esquerda da tela',p.x===6,p);
p=F.tipPos313({left:780,top:200,width:20,height:20,right:800,bottom:220},120,28,800,600); ok('nunca sai pela direita da tela',p.x===800-6-120,p);
ok('setinha aponta para o botão mesmo quando a placa encosta na borda',p.ax>60,p);
ok('só aparece com mouse (no celular nada muda)',html.includes("if(ev.pointerType!=='mouse') return;"));
ok('tira a caixinha do navegador (o title vira data-tip313)',html.includes("el.setAttribute('data-tip313',t); el.removeAttribute('title');"));
ok('botão só com ícone não perde o nome para leitor de tela',html.includes("if(!el.hasAttribute('aria-label')&&!el.textContent.trim()) el.setAttribute('aria-label',t);"));
ok('some ao clicar, apertar tecla ou rolar',html.includes("['pointerdown','keydown','wheel','focusout'].forEach(k=>document.addEventListener(k,()=>tipHide313(),true));"));
fim('dicas 313');
