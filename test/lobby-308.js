// Parte 308: escolha de vila em placas. Uso: node test/lobby-308.js [caminho/shim.js]
const fs=require('fs'), path=require('path'), vm=require('vm');
const shim=fs.readFileSync(process.argv[2]&&!/\.html$/.test(process.argv[2])?process.argv[2]:path.join(__dirname,'..','shim.js'),'utf8'); // se vier o jogo (.html), usa o shim.js
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const a=shim.slice(shim.indexOf('var PAL307'),shim.indexOf('function rnd307')), b=shim.slice(shim.indexOf('  ICS307.casa='),shim.indexOf('  function vic308'));
const ctx={}; vm.createContext(ctx); vm.runInContext(a+b+'\nthis.F={ICS307,PAL307,EM308,roomIc308};',ctx); const F=ctx.F;
const novos=['casa','chama','festa','fonte','mapa','engrenagem','coroa','predio','ponte','mao','nota'];
for(const k of novos){ const r=F.ICS307[k]; ok('ícone '+k+': 12×12 só com cores da paleta',!!r&&r.length===12&&r.every(l=>l.length===12&&[...l].every(c=>c==='.'||F.PAL307[c])),r); }
ok('placa da vila: casa quando vazia',F.roomIc308({})==='casa');
ok('placa da vila: fogueira quando tem gente jogando',F.roomIc308({online:2})==='chama');
ok('placa da vila: bandeirinhas quando a festa está aberta',F.roomIc308({fest:1,online:1})==='festa');
ok('Praça do Mundo: chafariz',F.roomIc308({praca:1})==='fonte');
ok('todo emoji do cartão da vila tem ícone',['👑','🏛️','🌉','🤝','📰'].every(e=>F.ICS307[F.EM308[e]]));
ok('placas sem emoji na lista',!shim.includes("h('div',{class:'ic',text:r.fest?'🎉':r.online?'🔥':'🏠'})"));
ok('lanterna acesa só com gente jogando',shim.includes("class:'dot'+(r.online?' lit308':'')"));
ok('mapa do mundo usa ícones pixel e moldura',shim.includes("svgIc308(el,r.online?'chama':'casa',x,y,rad*1.3)")&&shim.includes('#vv.fr307 .wmap svg{border:12px solid transparent;border-image:var(--frame298)'));
ok('botões Mapa do mundo e Configurações com ícone',shim.includes("[icEl307('mapa'),'Mapa do mundo']")&&shim.includes("[icEl307('engrenagem'),'Configurações']"));
ok('se o ícone falhar, o emoji antigo volta',shim.includes("||(r.fest?'🎉':r.online?'🔥':'🏠')"));
console.log(`\n${n}/${t} OK lobby 308`); process.exit(n===t?0:1);
