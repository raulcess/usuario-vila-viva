// Parte 333: contratos em grupo na Guilda. Roda sem navegador.
// Uso: node test/grupo-333.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const line=re=>{ const m=html.match(re); if(!m) throw new Error('sem '+re); return m[0]; };
const C={Math,String,Object}; vm.createContext(C);
vm.runInContext([line(/const GC333=\{[^\n]*\};/),...['gcClean333','gcNew333','gcPay333','gcKill333','gcClaim333'].map(fn)].join('\n')+'\nObject.assign(this,{GC333,gcClean333,gcNew333,gcPay333,gcKill333,gcClaim333});',C);
const {gcClean333,gcNew333,gcPay333,gcKill333,gcClaim333}=C;
// geração
const c1=gcNew333(10,5), c2=gcNew333(10,5); ok('mesmo dia e mesma vila, mesmo contrato',JSON.stringify(c1)===JSON.stringify(c2));
ok('contrato vale 2 dias',c1.until===12&&c1.got===0&&!c1.done);
const kinds=new Set(); for(let d=1;d<200;d++) kinds.add(gcNew333(d,5).k); ok('varia entre os 6 bichos da lista',kinds.size===6,[...kinds]);
// caçada com 2 jogadores
const G=gcClean333(null); G.c={id:'g1',k:'lobo',st:2,n:6,got:0,d:3,until:5,by:{},nm:{},done:0};
ok('bicho errado não conta',gcKill333(G,'slime',1,'Ana')===false&&G.c.got===0);
ok('morador (sem id de jogador) não conta',gcKill333(G,'lobo',0,'')===false);
[1,1,2,1,2].forEach(id=>gcKill333(G,'lobo',id,id===1?'Ana':'Zé')); ok('conta abates de cada um',G.c.got===5&&G.c.by[1]===3&&G.c.by[2]===2);
ok('o último abate cumpre o contrato',gcKill333(G,'lobo',2,'Zé')==='done'&&G.c.done===1);
ok('depois de cumprido não conta mais',gcKill333(G,'lobo',1,'Ana')===false&&G.c.got===6);
ok('2 pessoas: recompensa com bônus dividida igual (12×4×1,5=72 → 36 cada)',G.pay[1].m===36&&G.pay[2].m===36);
ok('pontos de patente para cada um (+1 por ser em grupo)',G.pay[1].g===5&&G.pay[2].g===5);
ok('histórico registra quem cumpriu',G.h.length===1&&G.h[0].t.includes('Ana')&&G.h[0].t.includes('Zé'));
// sozinho
const S1=gcClean333(null); S1.c={id:'g2',k:'slime',st:2,n:2,got:0,d:1,until:3,by:{},nm:{},done:0}; gcKill333(S1,'slime',7,'Bia'); gcKill333(S1,'slime',7,'Bia');
ok('sozinho recebe sem o bônus (48)',S1.pay[7].m===48&&S1.pay[7].g===4);
ok('a tela mostra o total e o valor com bônus',gcPay333({st:2,by:{1:1}}).total===48&&gcPay333({st:2,by:{1:1,2:1}}).total===72);
// recolher com recibo
const r1=gcClaim333(G,1,'abc'); ok('recolher entrega uma vez e apaga o pagamento guardado',r1.st==='ok'&&r1.m===36&&!G.pay[1]);
ok('pedido repetido não paga de novo',gcClaim333(G,1,'abc')===null);
ok('sem pagamento guardado o recibo diz não',gcClaim333(G,1,'xyz').st==='x');
// save limpo
const d=gcClean333({c:{id:'<a>',k:'lobo',st:9,n:-2,got:5000,by:{'1':3,'x':4,'2':-1},nm:{'1':'<b>Ana'}},pay:{'3':{m:-5,g:2},'q':{m:9}},r:new Array(99).fill({r:'z',w:1}),h:new Array(9).fill({d:1,t:'<i>'})});
ok('save limpo: números no limite, sem tags, listas curtas',d.c.id==='a'&&d.c.st===5&&d.c.n===1&&d.c.got===999&&d.c.by[1]===3&&Object.keys(d.c.by).length===1&&d.c.nm[1]==='bAna'&&d.pay[3].m===0&&d.pay[3].g===2&&!d.pay.q&&d.r.length===60&&d.h.length===6&&!d.h[0].t.includes('<'));
// ligações
const i0=html.indexOf('// ===== Parte 333'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('só o anfitrião conta, só jogadores e só na superfície',(blk.match(/role!=='guest'&&a&&killer&&S\.animals\.includes\(a\)&&\(killer\.id===S\.ctrl\|\|remoteCtrl\.has\(killer\.id\)\)/g)||[]).length===2);
ok('lobos (que morrem por outra função) também contam',/const wd0=wolfDie; wolfDie=function/.test(blk));
ok('aparece no topo da Guilda',/guildHTML=function\(p\)\{ let h=''; try\{ h=gcHTML333\(p\); \}catch\(e\)\{\} return h\+g0\.apply/.test(blk));
ok('convidado pede o pagamento ao anfitrião e reenvia sem recibo',blk.includes("reqQ.push(['gc333',GCP333.r])")&&/Date\.now\(\)-GCP333\.at>8000\) gcSend333/.test(blk));
ok('estado vai para todos, para o save e volta ao abrir (sem ler o save duas vezes)',blk.includes("META.push('gc333')")&&blk.includes('d.gc333=gcClean333(S.gc333)')&&blk.includes('const d=LSD330||checkSave(raw)'));
ok('só abre contrato com Guilda pronta',/blds\(\)\.some\(b=>b\.type==='guilda'&&b\.done\)/.test(blk));
console.log(`${n}/${t} ${n===t?'OK grupo 333':'FALHOU grupo 333'}`); process.exit(n===t?0:1);
