// Parte 307: tela de login com cena e logotipo. Uso: node test/login-307.js [caminho/shim.js]
const fs=require('fs'), path=require('path'), vm=require('vm');
const shim=fs.readFileSync(process.argv[2]&&!/\.html$/.test(process.argv[2])?process.argv[2]:path.join(__dirname,'..','shim.js'),'utf8'); // se vier o jogo (.html), usa o shim.js
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const src=shim.slice(shim.indexOf('var SW307'),shim.indexOf('var IU307'));
const ctx={Math,Uint8ClampedArray,parseInt}; vm.createContext(ctx); vm.runInContext(src+'\nthis.F={scenePx307,icPx307,ICS307,PAL307,SW307,SH307};',ctx); const F=ctx.F;
const d=F.scenePx307(), W=F.SW307, H=F.SH307, px=(x,y)=>{ const o=(y*W+x)*4; return [d[o],d[o+1],d[o+2],d[o+3]]; }, hex=c=>'#'+c.slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join('');
ok('cena tem 192×108 pontos',d.length===W*H*4);
let vazio=0; for(let i=3;i<d.length;i+=4) if(d[i]!==255) vazio++; ok('cena cobre a tela toda (nenhum ponto transparente)',vazio===0,vazio);
const ceu=px(40,2); ok('topo é céu roxo do anoitecer',ceu[2]>ceu[1]&&ceu[0]<80,ceu);
const chao=px(10,H-2); ok('embaixo é grama verde',chao[1]>chao[0]&&chao[1]>chao[2],chao);
const cores=new Set(); for(let y=0;y<H;y++) for(let x=0;x<W;x++) cores.add(hex(px(x,y)));
ok('casas com janela acesa',cores.has('#ffd060')); ok('sol baixo no horizonte',cores.has('#fff0b8')); ok('estrada de terra até a vila',cores.has('#b08a5a'));
ok('mesma cena sempre (sem sorteio a cada carga)',Buffer.from(F.scenePx307()).equals(Buffer.from(d)));
for(const k of ['pessoa','chave']){ const r=F.ICS307[k]; ok('ícone '+k+': 12×12 só com cores da paleta',r.length===12&&r.every(l=>l.length===12&&[...l].every(c=>c==='.'||F.PAL307[c])),r); }
ok('ícone vira pixels',F.icPx307(F.ICS307.chave).length===12*12*4);
ok('cartão usa a moldura de madeira da Parte 298',shim.includes("#vv.fr307 .card{border:12px solid transparent;border-image:var(--frame298) 12 round"));
ok('login, carregando, erro e conta em outro aparelho mostram a placa com o nome',['function fatal(msg){ var c=card(true);','function showKicked(){ var c=card(true);',"function viewLogin(msg){ var tab='entrar', c=card(true),",'function boot(){ ensureUi(); var bc=card(true);'].every(s=>shim.includes(s)));
ok('o título "Vila Viva" não aparece duas vezes no login',!shim.includes("c.appendChild(h('h1',{text:'Vila Viva'}))"));
ok('campos de apelido e senha ganham ícone',shim.includes("icInput307(nick,'pessoa')")&&shim.includes("icInput307(pw,'chave')"));
ok('placa balança devagar, e para com movimento reduzido',shim.includes('@keyframes sw307')&&shim.includes('prefers-reduced-motion:reduce){#vv .logo307{animation:none}'));
ok('estilo sai junto quando o jogo abre',shim.includes("var s7=document.getElementById('css307'); if(s7) s7.remove();"));
console.log(`\n${n}/${t} OK login 307`); process.exit(n===t?0:1);
