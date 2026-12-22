// Parte 312: chat sem o verde antigo. Uso: node test/chat-312.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const F=run([line('const PCOL312='),fn('pcol312')].join('\n'),{Math,String},['pcol312','PCOL312']);
ok('mesmo nome, mesma cor',F.pcol312('Raul')===F.pcol312('Raul'));
const nomes=['Ana','Bia','Caio','Duda','Edu','Fê','Gui','Hel','Ivo','Juju','Kaká','Léo'], cs=new Set(nomes.map(F.pcol312));
ok('nomes diferentes ganham cores variadas',cs.size>=5,[...cs]);
ok('cor sempre vem da paleta clara (legível na madeira)',nomes.every(n=>F.PCOL312.includes(F.pcol312(n))));
ok('nome vazio não quebra',F.PCOL312.includes(F.pcol312('')));
ok('janela do chat vira madeira com moldura fina',html.includes("'.chat.open{background:linear-gradient(180deg,#2c1b0f,#22150b 120px,#1d120a)!important;border:9px solid transparent!important;border-image:var(--frame298) 12 / 9px round!important"));
ok('abas viram couro (sai a pílula verde)',html.includes("'.chat-tabs button{font-family:var(--f-pixel)!important")&&html.includes("'.chat-tabs button[aria-selected=true]{background:linear-gradient(180deg,#ecca8e,#c8954f)!important"));
ok('botões de reação saem do verde',html.includes("'.emo{background:linear-gradient(180deg,#4a2f19,#2c1b0f)!important"));
ok('falas sobre o mapa ganham tira de madeira',html.includes(".chat:not(.open) .chat-log div{background:rgba(29,18,10,.72)"));
ok('cor do jogador só no nome dos jogadores (moradores e avisos seguem como estavam)',html.includes("querySelectorAll('b[data-nm]')"));
fim('chat 312');
