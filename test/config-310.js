// Parte 310: configurações com ícones e alavancas. Uso: node test/config-310.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const sl=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b));
const src=[line('const PAL302='),sl('const ICP302=','const EMO302='),fn('icPx302'),sl('ICP302.som=','// pura (com ic302): põe ícone'),fn('cfg310')].join('\n');
const F=run(src,{Math,ic302:n=>`<img class="ic302" data-n="${n}">`},['ICP302','PAL302','SECI310','cfg310']);
for(const k of ['som','musica','olho','pessoa','lua','tecla']){ const r=F.ICP302[k]; ok('ícone '+k+': 12×12 só com cores da paleta',!!r&&r.length===12&&r.every(l=>l.length===12&&[...l].every(c=>c==='.'||F.PAL302[c])),r); }
ok('todo ícone das seções existe',Object.values(F.SECI310).every(n=>F.ICP302[n]),Object.values(F.SECI310).filter(n=>!F.ICP302[n]));
const h=F.cfg310('<div class="sec">Minimapa</div><div class="seg"><button class="tab" data-mm160="1" aria-selected="true">Ligado</button><button class="tab" data-mm160="0" aria-selected="false">Desligado</button></div>'+
  '<div class="sec" style="margin-top:0">Som</div><div class="row"><input type="range" class="rng" min="0" max="100" step="5" value="35" data-rng="vol"></div>'+
  '<div class="seg"><button class="tab" data-ui154="auto" aria-selected="true">Automático</button><button class="tab" data-ui154="72">Pequena</button><button class="tab" data-ui154="85">Média</button></div><div class="sec">Algo novo</div>');
ok('seção ganha ícone',h.includes('<div class="sec ic310"><img class="ic302" data-n="mapa">Minimapa</div>'));
ok('seção com estilo próprio mantém o estilo',h.includes('<div class="sec ic310" style="margin-top:0"><img class="ic302" data-n="som">Som</div>'));
ok('seção sem ícone conhecido fica como estava',h.includes('<div class="sec">Algo novo</div>'));
ok('escolha de duas opções vira chave',h.includes('<div class="seg lev310"><button class="tab" data-mm160="1"'));
ok('escolha de três ou mais opções continua em abas',h.includes('<div class="seg"><button class="tab" data-ui154="auto"'));
ok('trilho de volume sabe quanto pintar',h.includes('value="35" style="--v:35%"'));
ok('os botões continuam com os mesmos dados (cliques seguem funcionando)',h.includes('data-mm160="0" aria-selected="false">Desligado</button>'));
ok('outra parte que procura "<div class=\\"sec\\">Minimapa</div>" roda antes desta',html.indexOf("const k=h.indexOf('<div class=\"sec\">Minimapa</div>')")<html.indexOf('cfgHTML86=function(){ return cfg310('));
ok('barra de abas perde o verde',html.includes(`'#cfg86 .seg[role="tablist"]{background:linear-gradient(180deg,#2c1b0f,#24160c)!important`));
ok('trilho anda junto ao arrastar',html.includes("if(t&&t.classList&&t.classList.contains('rng')) t.style.setProperty('--v'"));
fim('configurações 310');
