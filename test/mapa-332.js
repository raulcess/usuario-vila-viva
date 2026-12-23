// Parte 332: mapa em cavernas, ilhas, regiões e expedições. Roda sem navegador.
// Uso: node test/mapa-332.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const line=re=>{ const m=html.match(re); if(!m) throw new Error('sem '+re); return m[0]; };
const C={Math,String}; vm.createContext(C);
vm.runInContext([line(/const DGC332=\{[^\n]*\};/),line(/const DGM332=\{[^\n]*\};/),...['kind332','plan332','title332','zoom332'].map(fn)].join('\n')+'\nObject.assign(this,{kind332,plan332,title332,zoom332,DGM332,DGC332});',C);
// caverna 10x6: só uma parte vista
const w=10,h=6,T=new Uint8Array(w*h),seen=new Uint8Array(w*h); for(let y=1;y<5;y++) for(let x=1;x<9;x++) T[y*w+x]=1; for(let y=0;y<4;y++) for(let x=0;x<6;x++) seen[y*w+x]=1;
const obj=new Map([[1*w+2,{k:'up'}],[2*w+4,{k:'chest'}],[3*w+8,{k:'down'}],[2*w+3,{k:'trap'}]]);
const cave={ci:{n:'Gruta Funda',floors:3},floor:2,w,h,t:T,seen,obj,px:2,py:2};
const P=C.plan332(cave,[{x:3,y:3,n:'Bia'},{x:99,y:1,n:'Fora'}]);
ok('caverna é lugar fechado; ilha, região e expedição são ao ar livre',C.kind332(cave)==='caverna'&&C.kind332({isl:{}})==='fora'&&C.kind332({reg:0})==='fora'&&C.kind332({exp:'x'})==='fora');
ok('só o que já foi visto aparece',P.px.filter(Boolean).length===24&&P.px[5*w+9]===null);
ok('parede e chão com cores diferentes',JSON.stringify(P.px[0])===JSON.stringify(C.DGC332.wall)&&JSON.stringify(P.px[1*w+1])===JSON.stringify(C.DGC332.floor));
ok('saída e baú vistos aparecem; descida ainda não vista fica escondida',P.mk.some(m=>m.k==='up')&&P.mk.some(m=>m.k==='chest')&&!P.mk.some(m=>m.k==='down'));
ok('armadilha não vira marcador (não entrega surpresa)',!P.mk.some(m=>m.k==='trap'));
ok('amigo no mesmo andar aparece com nome; fora dos limites é ignorado',P.mk.filter(m=>m.k==='amigo').length===1&&P.mk.find(m=>m.k==='amigo').n==='Bia');
ok('você aparece por último (por cima de tudo)',P.mk[P.mk.length-1].k==='eu'&&P.mk[P.mk.length-1].x===2);
ok('porcentagem vista',P.pct===40);
ok('título com o andar',C.title332(cave)==='Gruta Funda · andar 2 de 3'&&C.title332({ci:{n:'Ilha do Sal',floors:1},isl:{}})==='Ilha do Sal');
const isl={isl:{},ci:{n:'Ilha'},w:4,h:2,t:new Uint8Array([0,1,1,0,0,1,0,0]),seen:new Uint8Array(8).fill(1),obj:new Map(),px:1,py:0};
const Q=C.plan332(isl,[]); ok('ao ar livre: fora da terra é água, terra é verde',JSON.stringify(Q.px[0])===JSON.stringify(C.DGC332.water)&&JSON.stringify(Q.px[1])===JSON.stringify(C.DGC332.grass));
ok('zoom cabe em 560 px e fica entre 4 e 18',C.zoom332(26,19)===18&&C.zoom332(64,46)===8&&C.zoom332(200,200)===4);
// ligações
const i0=html.indexOf('// ===== Parte 332'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('M e botão Mapa dentro do lugar abrem o mapa do lugar (antes do mapa da vila)',/if\(DG&&!lobby&&S\)\{ MAP332=true;[^\n]*return; \}/.test(blk)&&blk.includes('return o0.apply(this,arguments)'));
ok('de volta à superfície, o mapa da vila volta como era',blk.includes("W2.classList.remove('dg332')")&&blk.includes('hd.textContent=HINT332'));
ok('pontos do mapa da vila não são desenhados por cima',/drawPingsMap145=function\(\)\{ if\(MAP332\) return;/.test(blk));
ok('clique e roda no mapa do lugar não mexem no mapa da vila',/ev\.stopImmediatePropagation\(\)/.test(blk)&&blk.includes("{capture:true,passive:false}"));
ok('amigos vêm da masmorra em grupo (Parte 177)',blk.includes('party177(false)')&&html.includes('function party177('));
console.log(`${n}/${t} ${n===t?'OK mapa 332':'FALHOU mapa 332'}`); process.exit(n===t?0:1);
