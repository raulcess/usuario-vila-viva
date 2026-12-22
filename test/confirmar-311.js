// Parte 311: caixa de confirmação própria. Uso: node test/confirmar-311.js [caminho/vila-viva.html]
const {html,ok,fn,run,fim}=require('./lib-29x.js');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=run(fn('cf311HTML'),{esc},['cf311HTML']);
const h=F.cf311HTML({title:'Apagar esta vila?',text:'Some para sempre.',yes:'Apagar vila',danger:true});
ok('caixa é um aviso que pede resposta (leitor de tela)',h.includes('role="alertdialog" aria-modal="true" aria-labelledby="cf311t" aria-describedby="cf311d"'));
ok('título e texto aparecem',h.includes('<b id="cf311t">Apagar esta vila?</b>')&&h.includes('<p id="cf311d">Some para sempre.</p>'));
ok('botão perigoso fica vermelho',h.includes('<button class="small-btn warn" data-cf311="1">Apagar vila</button>')&&h.includes('box311 dg311'));
ok('tem Cancelar',h.includes('data-cf311="0">Cancelar</button>'));
const s=F.cf311HTML({title:'<b>x',text:'"y"'}); ok('texto estranho não vira HTML',s.includes('&lt;b&gt;x')&&s.includes('&quot;y&quot;'));
ok('caixa comum (não perigosa) tem botão dourado',F.cf311HTML({}).includes('<button class="small-btn" data-cf311="1">Confirmar</button>'));
ok('não sobrou caixa do navegador (confirm) no jogo, só como reserva se a caixa nova falhar',!/[^.\w]confirm\(/.test(html)&&html.includes('res(window.confirm('));
ok('Voltar a um ponto usa a caixa nova',html.includes("confirm311({title:'Voltar a vila a este ponto?'"));
ok('Novo mundo usa a caixa nova e segue o mesmo caminho do jogo para apagar',html.includes("confirm311({title:'Apagar esta vila?'")&&html.includes("if(ok) act311('reset')"));
ok('Carregar save e Voltar ao backup usam a caixa nova',html.includes("title:src==='backup'?'Voltar ao backup?':`Carregar ${pi.name}?`")&&html.includes("act311(ok?'impYes':'impNo')"));
ok('Esc cancela e as teclas não mexem o personagem por trás',html.includes("if(ev.key==='Escape'){ ev.preventDefault(); done(false); }")&&html.includes('ev.stopImmediatePropagation(); if(ev.type!==\'keydown\') return;'));
ok('no perigo, o foco começa no Cancelar',html.includes(`w.querySelector(o&&o.danger?'[data-cf311="0"]':'[data-cf311="1"]')`));
fim('confirmar 311');
