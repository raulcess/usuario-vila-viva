// Parte 295: avisos com cor e ícone. Uso: node test/avisos-295.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const F=run([line('const n295='),fn('kind295')].join('\n'),{Math,String},['kind295']);
const casos=[['Um raio caiu do seu lado!','perigo'],['Lobos atacam a vila!','perigo'],['Você desmaiou na caverna. Nada foi perdido.','perigo'],['A casa virou ruínas!','perigo'],['O gambá roubou 2 pães.','perigo'],
 ['Faltam moedas.','nao'],['Sem espaço livre na sua frente.','nao'],['Você já tem um barco.','nao'],['Alce: precisa de caçador nível 10.','nao'],['Equipe um arco na mochila (feito na forja).','nao'],['Mochila cheia.','nao'],
 ['Comprou 3 trigo por 12 moedas.','dinheiro'],['Vendeu 5 peixe por 20 moedas.','dinheiro'],['Missão entregue: +30 moedas.','dinheiro'],
 ['Nível 30: você é mestre no ofício.','conquista'],['Primeira meta concluída! +experiência','conquista'],['Feito: Machado de ferro. Equipe na mochila.','conquista'],['Missão aceita: Caçar lobos.','conquista'],
 ['Ana chegou!','vila'],['Nasceu um bebê na família Lima.','vila'],['A vila vai priorizar: Casa.','vila'],
 ['Guardado no baú.',''],['Selecionei o texto: copie com Ctrl+C.',''],['Você dormiu até o amanhecer.','']];
const err=casos.filter(([m,k])=>F.kind295(m)!==k).map(([m,k])=>[m,k,F.kind295(m)]);
ok(`${casos.length} avisos reais caem na cor certa`,err.length===0,err);
ok('emoji no começo não atrapalha',F.kind295('🔧 Machado está com 10% de vida.')===''&&F.kind295('⚠️ Lobos atacam a vila!')==='perigo');
ok('texto vazio fica neutro',F.kind295('')===''&&F.kind295(null)==='');
ok('a cor entra pelo atributo, o texto do aviso continua igual',html.includes("if(k) el.dataset.k295=k; else delete el.dataset.k295;")&&!/toastShow103=function\(msg\)\{[^\n]*textContent=[^\n]*k295/.test(html));
ok('histórico de avisos ganha o mesmo ícone',html.includes("const k=kind295(sp.textContent); if(k){ const i=document.createElement('i'); i.className='ic295'"));
fim('avisos 295');
