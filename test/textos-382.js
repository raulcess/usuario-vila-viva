// Parte 382: começo e textos. Roda sem navegador. Uso: node test/textos-382.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const TUT=[{t:()=>'a'},{t:()=>'Vire para uma árvore.'},{t:()=>'Leve até a fogueira.'}];
const C=load(['382'],{TUT, TALENTS:{lenhador:{10:'a',20:'b',30:'c',40:'d'},bardo:{10:'a',20:'b'}}, VER214:'287', VERD214:'x'},process.argv[2]);
const U=C.window.__vila.u382;
ok('talentos do lenhador',U.talTxt382({prof:'lenhador'})==='Em lenhador, os talentos chegam nos níveis 10, 20, 30 e 40.');
ok('talentos do bardo',U.talTxt382({prof:'bardo'})==='Em bardo, os talentos chegam nos níveis 10 e 20.');
ok('ofício sem talento',U.talTxt382({prof:'nada'})==='Este ofício não tem talentos.');
ok('tutorial: corte sem ferramenta',/Sem ferramenta demora/.test(C.TUT[1].t()));
ok('tutorial: doar fica com a vila e machado de pedra',/não volta para a mochila/.test(C.TUT[2].t())&&/machado de pedra na fogueira/.test(C.TUT[2].t()));
ok('versão nova',C.VER214==='382');
const H=C.html;
ok('ficha usa a frase dos talentos',/\$\{talTxt382\(p\)\}<\/p>/.test(H)&&!/Cada patente libera um talento/.test(H));
ok('armazém fala em reforma',/Reformar o armazém aumenta o espaço/.test(H)&&/Reforme o armazém para caber mais/.test(H)&&!/Construa ou melhore armazéns/.test(H));
ok('live e festa em Vila › Eventos',!/\(Esc\)/.test(H));
ok('família explica o celular',/no celular, toque e segure/.test(H));
ok('ilhas sem nome repetido',/do Farol Apagado/.test(H)&&H.split("Farol Velho").length===2);
report('textos 382');
