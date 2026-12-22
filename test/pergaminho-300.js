// Parte 300: fichas de pergaminho e cor da raridade. Uso: node test/pergaminho-300.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const item=k=>{ const m=html.match(new RegExp('\\n\\s+'+k+':(\\{[^\\n]*?\\}),?\\s*\\n')); if(!m) throw new Error('sem item '+k); return Function('return '+m[1].replace(/,at:'[^']*'.*$/,'}').replace(/cost:\{[^}]*\},?/,''))(); };
const IT={}; ['machado_pedra','machado_bronze','machado_aco','machado_mithril','clava','espada_mithril','gorro'].forEach(k=>IT[k]=item(k));
const a=html.indexOf('const CSS300='), b=html.indexOf("(function(){ try{ const st=document.createElement('style'); st.id='css300'");
const F=run(fn('rar300')+'\n'+line('const RARC300=')+'\n'+html.slice(a,b),{ITEMS:IT,Object},['rar300','RARC300','CSS300']);
ok('machado de pedra é comum',F.rar300('machado_pedra')==='comum');
ok('machado de bronze é bom',F.rar300('machado_bronze')==='bom');
ok('machado de aço é raro',F.rar300('machado_aco')==='raro');
ok('machado de mithril é lendário',F.rar300('machado_mithril')==='lendario');
ok('item desconhecido não quebra',F.rar300('xyz')==='comum');
ok('cada raridade tem cor e nome',['comum','bom','raro','lendario'].every(k=>F.RARC300[k]&&/^#/.test(F.RARC300[k][0])&&F.RARC300[k][1]));
const C=F.CSS300; ok('CSS bem formado',(C.match(/\{/g)||[]).length===(C.match(/\}/g)||[]).length);
ok('fichas de papel nos equipamentos e nos itens da Mochila',C.includes('.sheet .row:has(> img.ic111),.sheet .tile111{background:linear-gradient(180deg,#f1e2bd,#dcc596)!important'));
ok('texto fica escuro no papel (legível)',C.includes('.sheet .row:has(> img.ic111) b,.sheet .tile111 b{color:#2c1d10!important'));
ok('verde e vermelho da comparação ficam legíveis no papel',C.includes('.cmp292 .up{color:#2f7a24}'));
ok('lendário brilha dourado',C.includes('[data-r300="lendario"]{box-shadow:0 0 6px rgba(240,190,60,.75)'));
ok('ícone dos equipamentos recebe a raridade',html.includes('alt=""${typeof rar300===\'function\'?` data-r300="${rar300(k)}" title="${RARC300[rar300(k)][1]}"`:\'\'}>'));
fim('pergaminho 300');
