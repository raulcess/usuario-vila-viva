// Parte 315: barra de cima e botões do lado com ícones. Uso: node test/hud-315.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const sl=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b));
const src=[line('const PAL302='),sl('const ICP302=','const EMO302='),sl('ICP302.som=','// rótulo da seção'),sl('ICP302.martelo=','// pura (com icUrl302)'),fn('hudCSS315')].join('\n');
const F=run(src,{Object},['ICP302','PAL302','HUDI315','hudCSS315']);
for(const k of ['martelo','mochila','livro','balao','zoom','menu','ferradura','flecha']){ const r=F.ICP302[k]; ok('ícone '+k+': 12×12 só com cores da paleta',!!r&&r.length===12&&r.every(l=>l.length===12&&[...l].every(c=>c==='.'||F.PAL302[c])),r); }
ok('todo botão tem um ícone que existe',Object.values(F.HUDI315).every(n=>F.ICP302[n]),Object.entries(F.HUDI315).filter(([,n])=>!F.ICP302[n]));
ok('todo botão da lista existe na tela do jogo',Object.keys(F.HUDI315).filter(i=>i!=='menuBtn144').every(i=>html.includes(`id="${i}"`))&&html.includes("mb.id='menuBtn144'"));
const css=F.hudCSS315(n=>'data:'+n);
ok('cada botão recebe o seu ícone',css.includes('#buildBtn{--i315:url(data:martelo)}')&&css.includes('#cfgBtn{--i315:url(data:engrenagem)}'));
ok('ícone dos botões do lado fica em cima do texto (::before), sem mexer no atalho (::after)',css.includes('#buildBtn::before,#giveBtn::before')&&!css.includes('::after'));
ok('Construir troca para Cancelar e o ícone continua (está no CSS, não no texto)',!html.includes("$('buildBtn').innerHTML"));
ok('⚙, +/− e ☰ viram só ícone',css.includes('#cfgBtn,#zoomBtn,#menuBtn144{font-size:0!important'));
ok('botões só com ícone mantêm o nome para leitor de tela',html.includes("[['zoomBtn','Mudar zoom'],['menuBtn144','Menu'],['cfgBtn','Ajustes de som e gráficos']]"));
ok('no celular os ícones ficam menores',css.includes('@media (max-width:600px){#buildBtn::before'));
const sem=F.hudCSS315(n=>n==='mapa'?'':'x'); ok('sem a imagem de um ícone, o botão fica só com o texto',!sem.includes('#mapBtn{--i315'));
fim('hud 315');
