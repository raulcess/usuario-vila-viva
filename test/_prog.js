// Ajuda dos testes da progressão (Partes 370 em diante): tira um bloco do jogo e roda num mundo de mentira, sem navegador.
const fs=require('fs'), path=require('path'), vm=require('vm');
function block(html,n){ const a=html.indexOf('// ===== Parte '+n+':'); if(a<0) throw new Error('sem Parte '+n); const b=html.indexOf("console.warn('Parte "+n+"'",a); return html.slice(a,html.indexOf('\n',b)); }
function load(parts,extra,file){ const FILE=file||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
  const toasts=[], logs=[];
  const ctx=Object.assign({ Math, Object, String, Array, JSON, Number, Set, Map, console, performance:{now:()=>ctx.__now}, __now:0, window:{__vila:{}},
    xpFor:l=>4*(l-1)*(l-1), lvlOf:(e,s)=>Math.min(50,Math.floor(Math.sqrt(((e.sk&&e.sk[s])||0)/4))+1), SKILLS:['lenhador','mineiro','pedreiro','coletor','pescador','ferreiro'],
    PROF:{lenhador:{m:'Lenhador',f:'Lenhadora'},mineiro:{m:'Mineiro',f:'Mineira'},pedreiro:{m:'Pedreiro'},coletor:{m:'Coletor'},pescador:{m:'Pescador'},ferreiro:{m:'Ferreiro'}},
    S:{day:5,era:0,ctrl:1,ents:[],stock:{},obj:[],seed:1}, renderSheet(){}, snapshot:()=>({ents:[]}), goal144:()=>null, $:()=>null, esc:x=>String(x), toast:m=>toasts.push(m), addLog:m=>logs.push(m), sfx(){}, me:()=>ctx.__me, __me:null,
    gainXP:(e,s,n)=>{ e.sk=e.sk||{}; e.sk[s]=(e.sk[s]||0)+n; ctx.__xp.push([s,n]); }, __xp:[], auto:false, DG:null, role:'solo', lobby:false, sheetOpen:null, tab:null }, extra||{});
  vm.createContext(ctx); { const m=html.match(/function def508\(d,def\)\{[^\n]*/); if(m&&ctx.def508===undefined) vm.runInContext(m[0],ctx); } // Parte 508: conta da defesa usada por várias partes
  vm.runInContext(parts.map(n=>block(html,n)).join('\n'),ctx); ctx.html=html; ctx.__toasts=toasts; ctx.__logs=logs; return ctx; }
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
function report(nm){ console.log(`${nm}: ${n}/${t}`); if(n!==t) process.exitCode=1; }
module.exports={load,block,ok,report};
