// Parte 314: avisos e dica do vizinho como bilhetes. Uso: node test/bilhetes-314.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const F=run([line('const K314='),fn('note314')].join('\n'),{Object},['K314','note314']);
const c=F.note314('#toast','#ead9b0','#c8322a');
ok('bilhete com canto dobrado embaixo à direita',c.includes('linear-gradient(-45deg,transparent 10px,#ead9b0 0)')&&c.includes('linear-gradient(to left top,transparent 50%'));
ok('tachinha no alto do bilhete',c.includes('#toast::after{content:"";position:absolute;top:-5px;left:50%')&&c.includes('#c8322a 45%'));
ok('sombra segue o recorte do papel',c.includes('filter:drop-shadow('));
ok('cada tipo de aviso da Parte 295 tem papel e tachinha próprios',['perigo','nao','dinheiro','conquista','vila'].every(k=>F.K314[k]&&F.K314[k].length===2));
ok('perigo continua vermelho (papel rosado e tachinha vermelha)',F.K314.perigo[0]==='#f2cfc4'&&F.K314.perigo[1]==='#c8322a');
ok('o ícone do aviso (Parte 302) continua no ::before',!html.includes('#toast::before{content:""!important;display:none')&&!/note314[^\n]*::before/.test(html.slice(html.indexOf('function note314'),html.indexOf('const CSS314'))));
ok('dica do vizinho mostra o rosto dele',html.includes("im.className='pt314'; im.alt=''; im.src=portrait(g); w.prepend(im);"));
ok('dica sem vizinho por perto segue só com o texto',html.includes('if(g&&PROF[g.prof])'));
fim('bilhetes 314');
