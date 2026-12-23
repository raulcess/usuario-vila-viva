// Parte 330: barraca na praça. Roda sem navegador: simula o anfitrião e dois jogadores trocando recibos, inclusive com mensagem perdida e pedido repetido.
// Uso: node test/barraca-330.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const line=re=>{ const m=html.match(re); if(!m) throw new Error('sem '+re); return m[0]; };
const C={Math,JSON,String,Array,Object,LABEL:{madeira:'Madeira',trigo:'Trigo',pao:'Pão',moedas:'Moedas',espada:'Espada'},ITEMS:{espada:{}}};
vm.createContext(C); vm.runInContext([line(/const B330=\{[^\n]*\};/),...['clean330','rcp330','host330','apply330','okKey330'].map(fn)].join('\n')+'\nObject.assign(this,{B330,clean330,host330,apply330,okKey330});',C);
const {host330,apply330,clean330,okKey330}=C;
// mundo: anfitrião com estado B; cada jogador tem mochila e pedidos pendentes
const B=clean330(null); let rid=0;
const pl=(id,name,bag)=>({id,name,bag,pend:[]});
const A=pl(1,'Ana',{madeira:30,trigo:5,moedas:10}), Z=pl(2,'Zé',{moedas:100});
const ask=(p,ty,x,lost)=>{ const pe=Object.assign({r:'r'+(++rid),ty},x); if(ty==='put') p.bag[pe.k]-=pe.q; if(ty==='buy') p.bag.moedas-=pe.m; p.pend.push(pe); if(!lost) send(p,pe); return pe; };
const send=(p,pe)=>{ const a=pe.ty==='put'?[pe.r,pe.k,pe.q,pe.pr]:pe.ty==='buy'?[pe.r,pe.lid,pe.q,pe.m]:pe.ty==='back'?[pe.r,pe.lid]:[pe.r]; return host330(B,pe.ty,p.id,p.name,a,3,okKey330); };
const tick=p=>{ p.pend=p.pend.filter(pe=>{ const rc=B.r.find(x=>x.r===pe.r&&x.w===p.id); if(!rc) return true; const d=apply330(pe,rc)||{}; for(const k in d) p.bag[k]=(p.bag[k]||0)+d[k]; return false; }); };
const total=k=>(A.bag[k]||0)+(Z.bag[k]||0)+B.l.filter(x=>x.k===k).reduce((s,x)=>s+x.q,0)+A.pend.concat(Z.pend).filter(x=>x.ty==='put'&&x.k===k).reduce((s,x)=>s+x.q,0)+A.pend.concat(Z.pend).filter(x=>x.ty==='buy'&&x.k===k&&B.r.some(r=>r.r===x.r&&r.st==='ok')).reduce((s,x)=>s+x.q,0);
const coins=()=>(A.bag.moedas||0)+(Z.bag.moedas||0)+Object.values(B.g).reduce((s,v)=>s+v,0)+A.pend.concat(Z.pend).filter(x=>x.ty==='buy'&&!B.r.some(r=>r.r===x.r&&r.st==='ok')).reduce((s,x)=>s+x.m,0);
const M0=total('madeira'), C0=coins();
// 1) Ana põe 20 madeiras a 3
ask(A,'put',{k:'madeira',q:20,pr:3}); tick(A);
ok('pôr à venda: sai da mochila e aparece na barraca',A.bag.madeira===10&&B.l.length===1&&B.l[0].q===20&&B.l[0].pr===3&&B.l[0].on==='Ana');
// 2) Ana sai do jogo; Zé compra 5 (Ana não está, só o estado do anfitrião muda)
const L=B.l[0]; ask(Z,'buy',{lid:L.id,k:'madeira',q:5,m:15}); tick(Z);
ok('comprar com a dona fora: Zé recebe 5 e paga 15',Z.bag.madeira===5&&Z.bag.moedas===85&&L.q===15);
ok('as moedas ficam guardadas para a dona',B.g[1]===15);
// 3) preço errado (barraca mudou) é recusado e as moedas voltam
ask(Z,'buy',{lid:L.id,k:'madeira',q:2,m:4}); tick(Z);
ok('compra com preço que não bate é recusada e devolve',Z.bag.moedas===85&&L.q===15);
// 4) não dá para comprar da própria barraca
ask(A,'buy',{lid:L.id,k:'madeira',q:1,m:3}); tick(A);
ok('ninguém compra da própria barraca',A.bag.moedas===10&&L.q===15);
// 5) mensagem perdida: pedido fica pendente, reenviado depois; repetido não compra duas vezes
const pe=ask(Z,'buy',{lid:L.id,k:'madeira',q:3,m:9},true); tick(Z);
ok('sem recibo, as moedas continuam separadas',Z.bag.moedas===76&&Z.pend.length===1);
send(Z,pe); send(Z,pe); send(Z,pe); tick(Z);
ok('reenvio repetido conta uma vez só',Z.bag.madeira===8&&L.q===12&&B.g[1]===24&&Z.pend.length===0);
// 6) Ana volta, recolhe e tira o resto
ask(A,'get',{}); tick(A);
ok('recolher as moedas das vendas',A.bag.moedas===34&&!B.g[1]);
ask(A,'get',{}); tick(A); ok('recolher de novo sem vendas não dá nada',A.bag.moedas===34);
ask(A,'back',{lid:L.id}); tick(A);
ok('tirar da barraca devolve o que sobrou',A.bag.madeira===22&&B.l.length===0);
ok('nenhuma madeira nem moeda criada ou perdida no caminho',total('madeira')===M0&&coins()===C0,{m:[total('madeira'),M0],c:[coins(),C0]});
// 7) limites
for(let i=0;i<7;i++) ask(A,'put',{k:'madeira',q:1,pr:2}); tick(A);
ok('no máximo 6 ofertas por jogador (a 7ª volta para a mochila)',B.l.filter(x=>x.o===1).length===6&&A.bag.madeira===16);
ask(A,'put',{k:'moedas',q:1,pr:1}); tick(A); ok('moedas não vão para a barraca',A.bag.moedas===34&&B.l.length===6);
A.bag.espada=1; ask(A,'put',{k:'espada',q:1,pr:50}); tick(A); ok('equipamento não vai para a barraca',A.bag.espada===1&&B.l.length===6);
ask(Z,'put',{k:'madeira',q:2,pr:0}); tick(Z); ok('preço zero é recusado',Z.bag.madeira===8);
ok('recusa de quem tirou também não deixa ninguém tirar barraca alheia',(()=>{ const l=B.l[0]; ask(Z,'back',{lid:l.id}); tick(Z); return B.l.includes(l)&&!Z.bag.trigo; })());
// 8) save limpo
const dirty={l:[{id:'a<b>',o:1,on:'<i>x',k:'madeira',q:5000,pr:-3},{id:'zz',o:2,k:'moedas',q:1,pr:1},{id:'q1',o:3,k:'trigo',q:0,pr:2}],g:{'1':5,'x':9,'2':-4},r:new Array(400).fill(0).map((_,i)=>({r:'r'+i,st:'ok',w:1}))};
const c=clean330(dirty); ok('save limpo: tira tags, moedas, vazios e números fora do limite',c.l.length===1&&c.l[0].id==='ab'&&c.l[0].on==='ix'&&c.l[0].q===999&&c.l[0].pr===1&&c.g[1]===5&&Object.keys(c.g).length===1&&c.r.length===150);
// ligações no jogo
const i0=html.indexOf('// ===== Parte 330'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('aba Barracas no Mercado, antes de Raridades',blk.includes("LOJA_T.mercado.splice(LOJA_T.mercado.indexOf('raridades'),0,'barracas')")&&blk.includes("LOJA_N.barracas='Barracas'"));
ok('estado vai para todos (META), para o save e volta ao abrir',blk.includes("META.push('bar330')")&&/d\.bar330=clean330\(S\.bar330\)/.test(blk)&&/S\.bar330=clean330\(d&&d\.bar330\)/.test(blk));
ok('convidado só pede; quem decide é o anfitrião',/if\(role==='guest'\) reqQ\.push\(\['b330',pe\.ty,\.\.\.a\]\); else host330/.test(blk)&&/o\[0\]==='b330'.*opRate89\(gid\).*permOf89\(gid\)<1/.test(blk));
ok('pedidos pendentes guardados no aparelho e reenviados a cada 8 s',blk.includes("CAD_KEY+'-bar330'")&&/Date\.now\(\)-\(pe\.at\|\|0\)>8000\) send330/.test(blk));
ok('dono é avisado quando vendem',blk.includes('Venderam algo na sua barraca'));
console.log(`${n}/${t} ${n===t?'OK barraca 330':'FALHOU barraca 330'}`); process.exit(n===t?0:1);
