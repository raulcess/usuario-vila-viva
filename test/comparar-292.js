// Parte 292: comparar equipamento. Uso: node test/comparar-292.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const item=k=>{ const m=html.match(new RegExp('\\n\\s+'+k+':(\\{[^\\n]*?\\}),?\\s*\\n')); if(!m) throw new Error('sem item '+k); return Function('return '+m[1].replace(/,at:'[^']*'.*$/,'}').replace(/cost:\{[^}]*\},?/,''))(); };
const IT={}; ['machado_pedra','machado_ferro','machado_mithril','clava','espada_mithril','armadura_bronze','gorro','chapeu_palha'].forEach(k=>IT[k]=item(k));
const ctx={Math,Set,Object,ITEMS:IT,esc:s=>String(s)};
const F=run([line('const CMPN292='),fn('cmp292'),fn('cmpHTML292')].join('\n'),ctx,['cmp292','cmpHTML292']);
const d1=F.cmp292(IT.machado_ferro,IT.machado_pedra); ok('machado melhor mostra ganho de madeira e de nível',d1.some(x=>x.k==='wood'&&x.d===2)&&d1.some(x=>x.k==='tier'&&x.d===3),d1);
const d2=F.cmp292(IT.machado_pedra,IT.machado_mithril); ok('machado pior mostra perdas',d2.every(x=>x.d<0)&&d2.length>=2,d2);
const d3=F.cmp292(IT.espada_mithril,IT.clava); ok('arma: golpe, carne e defesa a mais',d3.some(x=>x.k==='dmg'&&x.d===4)&&d3.some(x=>x.k==='def'&&x.d===1),d3);
const d4=F.cmp292(IT.chapeu_palha,IT.gorro); ok('chapéu: ganha visão e perde a proteção do frio',d4.some(x=>x.k==='sight'&&x.d===1)&&d4.some(x=>x.k==='warm'&&x.d<0&&/deixa de proteger/.test(x.txt)),d4);
ok('igual não mostra diferença',F.cmp292(IT.clava,IT.clava).length===0);
const h=F.cmpHTML292('machado_ferro','machado_pedra'); ok('texto da Mochila tem setas verde e vermelha',h.includes('class="up"')&&h.includes('▲')&&h.includes('Comparado com Machado de pedra'),h);
ok('sem nada em uso avisa que é tudo ganho',F.cmpHTML292('gorro',null).includes('tudo isso é ganho'));
ok('item igual diz que é igual',F.cmpHTML292('clava','clava').includes('Igual ao que você usa'));
ok('cada número diferente tem nome em português',Object.values(IT).every(it=>Object.keys(it.b||{}).every(k=>F.cmp292({b:{[k]:1}},{b:{}}).length>0)));
ok('a comparação entra na lista de equipamentos da Mochila (só nos que não estão em uso)',html.includes("${cur!==k&&typeof cmpHTML292==='function'?cmpHTML292(k,cur):''}"));
fim('comparar 292');
