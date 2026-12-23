// Parte 343: busca no menu Vila. Roda sem navegador: tira o bloco da Parte 343 do jogo e testa a busca e o campo com elementos de mentira.
// Uso: node test/busca-vila-343.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const line=pre=>{ const i=html.indexOf(pre); if(i<0) throw new Error('sem '+pre); return html.slice(i,html.indexOf('\n',i)); };
const a=html.indexOf('// ===== Parte 343:'), b=html.indexOf("console.warn('Parte 343'",a); const blk=html.slice(a,html.indexOf('\n',b));
// abas do jogo (a lista de verdade, do renderSheet)
const tl=line("tabList=[['moradores','Moradores']"); const TAB=eval(tl.slice(tl.indexOf('tabList=')+8,tl.indexOf(']];')+2));
const src=[line('const nrm293='),line('var VGRP94='),blk].join('\n');
// elementos de mentira
const els={};
function mk(tag){ const e={tag,id:'',hidden:false,_h:'',_ls:{},value:'',children:[],
  set innerHTML(v){ this._h=v; const m=v.match(/id="(\w+)"/g)||[]; m.forEach(s=>{ const id=s.slice(4,-1); if(!els[id]){ const c=mk('x'); c.id=id; c.hidden=/id="r343" hidden/.test(v)&&id==='r343'; els[id]=c; } }); }, get innerHTML(){ return this._h; },
  addEventListener(k,f){ (this._ls[k]=this._ls[k]||[]).push(f); }, querySelector(s){ return els[s.replace('#','')]||null; } }; return e; }
const tabs=mk('div'); tabs.id='tabs'; let inserted=null; tabs.parentNode={insertBefore(w){ inserted=w; els[w.id]=w; }}; els.tabs=tabs;
const renders=[], opened=[];
const ctx={ Math, String, console, window:{__vila:{}}, document:{ head:{appendChild(){}}, createElement:mk, getElementById:id=>els[id]||null }, setInterval(){},
  $:id=>els[id], esc:s=>String(s).replace(/</g,'&lt;'), remoteCtrl:new Map([[9,1]]), profLabel:e=>e.pl, fullName74:e=>e.sn?e.name+' '+e.sn:e.name,
  S:{ents:[{id:1,name:'Ana',sn:'Lima',pl:'Padeira'},{id:2,name:'Bento',pl:'Ferreiro'},{id:3,name:'Armando',pl:'Lenhador'},{id:9,name:'Sateh',pl:'Jogador'}]},
  sheetOpen:'vila', tab:'moradores', confirmReset:true, sheetPid:0, renderSheet(){ renders.push([ctx.sheetOpen,ctx.tab]); }, openSheet(k){ opened.push([k,ctx.sheetPid]); } };
vm.createContext(ctx); vm.runInContext(src+'\nthis.F={vsearch343,grp343,VTAB343,vsPick343,vsMount343,get R(){return VSR343}};',ctx); const F=ctx.F;
// 1) a lista cobre as abas do jogo
const ids=new Set(F.VTAB343.map(x=>x[0])); ok('a busca conhece todas as 19 abas do menu Vila',TAB.length===19&&TAB.every(([id])=>ids.has(id)),TAB.map(x=>x[0]).filter(id=>!ids.has(id)));
ok('cada aba da busca existe num grupo do menu',F.VTAB343.every(([id])=>ctx.VGRP94.some(g=>g[2].includes(id))));
ok('nome mostrado igual ao da aba',F.VTAB343.every(([id,l])=>{ const x=TAB.find(y=>y[0]===id); return x&&x[1]===l; }));
// 2) busca
const ppl=[{id:1,n:'Ana Lima',prof:'Padeira'},{id:2,n:'Bento',prof:'Ferreiro'},{id:3,n:'Armando',prof:'Lenhador'}];
const s=q=>F.vsearch343(q,F.VTAB343,ppl,ctx.VGRP94);
let r=s('arm'); ok('"arm" acha Armazém e Armando primeiro',r[0].n==='Armazém'&&r.some(x=>x.n==='Armando'),r);
ok('a aba diz em que grupo fica',r[0].sub==='Aba em Economia',r[0]);
r=s('ARMAZEM'); ok('ignora acento e maiúscula',r.length&&r[0].id==='armazem',r);
r=s('estoque'); ok('palavra-chave "estoque" leva ao Armazém',r.length&&r[0].id==='armazem',r);
r=s('votar'); ok('"votar" leva ao Conselho',r.length&&r[0].id==='conselho',r);
r=s('festa'); ok('"festa" leva a Eventos',r.length&&r[0].id==='eventos',r);
r=s('ferreiro'); ok('profissão acha o morador',r.length&&r[0].k==='pessoa'&&r[0].id===2,r);
r=s('lima'); ok('sobrenome acha o morador',r.length&&r[0].id===1,r);
ok('uma letra só não busca (evita lista enorme)',s('a').length===0);
ok('no máximo 6 resultados',s('es').length<=6);
ok('nada encontrado devolve lista vazia',s('xyzw').length===0);
// 3) campo na tela
F.vsMount343(); ok('campo aparece em cima das abas quando o menu Vila abre',inserted&&inserted.id==='vs343'&&!inserted.hidden);
const inp=els.q343; inp.value='arm'; inp._ls.input[0](); ok('jogadores de verdade não aparecem como moradores',!F.R.some(x=>x.n==='Sateh'));
ok('resultados aparecem enquanto digita',!els.r343.hidden&&/Armazém/.test(els.r343.innerHTML),els.r343.innerHTML);
inp._ls.keydown[0]({key:'Enter',preventDefault(){},stopPropagation(){}}); ok('Enter abre o primeiro (aba Armazém)',ctx.tab==='armazem'&&renders.length===1&&ctx.confirmReset===false,[ctx.tab,renders]);
ok('depois de abrir, o campo limpa',inp.value===''&&els.r343.hidden);
inp.value='bento'; inp._ls.input[0](); els.vs343._ls.click[0]({stopPropagation(){},target:{closest:()=>({dataset:{v343:'0'}})}}); ok('tocar num morador abre a ficha dele',opened.length===1&&opened[0][0]==='pessoa'&&opened[0][1]===2,opened);
inp.value='zz9'; inp._ls.input[0](); ok('sem resultado mostra "Nada com esse nome."',!els.r343.hidden&&/Nada com esse nome/.test(els.r343.innerHTML));
inp._ls.keydown[0]({key:'Escape',preventDefault(){},stopPropagation(){}}); ok('Esc limpa a busca',inp.value===''&&els.r343.hidden);
let stopped=false; inp._ls.keydown[0]({key:'m',preventDefault(){},stopPropagation(){ stopped=true; }}); ok('teclas digitadas não viram atalhos do jogo',stopped);
ctx.sheetOpen='mochila'; F.vsMount343(); ok('em outros menus o campo some',els.vs343.hidden);
ctx.sheetOpen='vila'; F.vsMount343(); ok('volta ao abrir o menu Vila',!els.vs343.hidden);
console.log(`\n${n}/${t} OK`); process.exit(n===t?0:1);
