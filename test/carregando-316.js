// Parte 316: tela de carregando. Uso: node test/carregando-316.js [caminho/shim.js]
const fs=require('fs'), path=require('path'), vm=require('vm');
const shim=fs.readFileSync(process.argv[2]&&!/\.html$/.test(process.argv[2])?process.argv[2]:path.join(__dirname,'..','shim.js'),'utf8'); // se vier o jogo (.html), usa o shim.js
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fnS=name=>{ const i=shim.indexOf('function '+name+'('); let j=shim.indexOf('{',i), d=0, k=j; for(;k<shim.length;k++){ const c=shim[k]; if(c==='{') d++; else if(c==='}'){ d--; if(!d) break; } } return shim.slice(i,k+1); };
const pal=shim.slice(shim.indexOf('var PAL307'),shim.indexOf('var ICS307')), wk=shim.slice(shim.indexOf('var WK316'),shim.indexOf('  // pura: os dois quadros'));
const ctx={Uint8ClampedArray,parseInt}; vm.createContext(ctx); vm.runInContext(pal+wk+fnS('icPx307')+fnS('walkPx316')+'\nthis.F={WK316,PAL307,walkPx316};',ctx); const F=ctx.F;
ok('dois quadros do morador andando',F.WK316.length===2);
F.WK316.forEach((q,i)=>ok('quadro '+(i+1)+': 12×12 só com cores da paleta',q.length===12&&q.every(l=>l.length===12&&[...l].every(c=>c==='.'||F.PAL307[c])),q));
ok('cabeça e corpo iguais nos dois quadros, só as pernas mudam',F.WK316[0].slice(0,9).join()===F.WK316[1].slice(0,9).join()&&F.WK316[0].slice(9).join()!==F.WK316[1].slice(9).join());
const d=F.walkPx316(); ok('folha com os dois quadros lado a lado (24×12)',d.length===24*12*4);
const al=(x,y)=>d[(y*24+x)*4+3]; ok('perna aberta no primeiro quadro, juntas no segundo',al(2,11)===255&&al(12+2,11)===0);
ok('carregando mostra a placa com o nome e o trilho com o morador',shim.includes("var bc=card(true); bc.appendChild(h('p',{text:'Conectando…'})); bc.appendChild(loader316());"));
ok('trilho diz que está carregando para leitor de tela',shim.includes("role:'progressbar','aria-label':'Carregando'"));
ok('aviso de reconexão vira tábua com o morador andando',shim.includes("d.className='n316'")&&shim.includes("d.insertBefore(wk,d.firstChild)"));
ok('o texto do aviso continua o mesmo',shim.includes("d.textContent='Conexão perdida. Reconectando… Se o servidor reiniciou, a vila volta sozinha em alguns segundos.'"));
ok('a dica de "servidor acordando" continua aparecendo',shim.includes("/Conectando/.test(bc.textContent)"));
ok('para tudo com movimento reduzido',shim.includes('@media (prefers-reduced-motion:reduce){.tr316::after,.wk316,#vvnet.n316 .wk316{animation:none}}'));
console.log(`\n${n}/${t} OK carregando 316`); process.exit(n===t?0:1);
