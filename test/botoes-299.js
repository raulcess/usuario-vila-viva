// Parte 299: botões e abas desenhados. Uso: node test/botoes-299.js [caminho/vila-viva.html]
const {html,ok,line,run,fim}=require('./lib-29x.js');
const a=html.indexOf('const CSS299='), b=html.indexOf("(function(){ try{ const st=document.createElement('style'); st.id='css299'"); const F=run(html.slice(a,b),{},['CSS299']), C=F.CSS299;
const blocks=C.match(/[^{}]+\{[^{}]*\}/g)||[]; const bal=(C.match(/\{/g)||[]).length===(C.match(/\}/g)||[]).length;
ok('CSS bem formado (chaves fecham)',bal&&blocks.length>=15,{n:blocks.length});
ok('abas viram couro com tachinha e costura',/\.tab\{position:relative;background:linear-gradient\(180deg,#7a4e2a/.test(C)&&C.includes('.tab::before{content:""')&&C.includes('outline:1px dashed'));
ok('aba escolhida fica clara e sobe um pouco',C.includes('.tab[aria-selected="true"]{background:linear-gradient(180deg,#ecca8e,#c8954f)!important')&&C.includes('transform:translateY(-2px)'));
ok('botões afundam ao apertar',C.includes('.small-btn:active:not(:disabled){transform:translateY(2px)')&&C.includes('.btn:active:not(:disabled),.iconbtn:active{transform:translateY(2px)'));
ok('desativado parece madeira gasta',C.includes('.small-btn:disabled,.btn:disabled{background:repeating-linear-gradient(90deg')&&C.includes('cursor:not-allowed'));
ok('foco do teclado continua visível (costura sai quando tem foco)',C.includes('.tab:not(:focus-visible){outline'));
ok('quem pediu menos movimento não vê animação',C.includes('@media (prefers-reduced-motion:reduce)'));
ok('estilo entra no jogo',html.includes("st.id='css299'; st.textContent=CSS299;"));
fim('botões 299');
