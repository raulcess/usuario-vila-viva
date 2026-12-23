// Parte 370: painel “Sua jornada”. Roda sem navegador. Uso: node test/jornada-370.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const C=load(['370'],{TALENTS:{lenhador:{10:'Golpe firme: x',20:'Mão cheia: y',30:'Olho de mata: z',40:'Mão leve: w'}}, FAM254:{lenhador:{ps:['lenhador','carpinteiro'],sk:[['Giro','a',1],['Barricada','b',20],['Queda','c',40]]}}, famOf254:p=>'lenhador', skPend259:()=>0,
  NODE_REQ:{11:{sk:'lenhador',lvl:25,slot:'machado',tier:5,n:'Carvalho negro'},12:{sk:'mineiro',lvl:10,slot:'picareta',tier:3,n:'Veio de ouro'}}, toolTier:()=>5, TIER_N:['','pedra','cobre','bronze','ferro','aço'],
  XP277:{a:{n:'Ruínas',lv:10},b:{n:'Ninho',lv:20},c:{n:'Forja',lv:30}}, qs:()=>({gp:31}), grank:()=>2, RANKS_G:[['F',0],['E',8],['D',22],['C',45],['B',80]],
  ERAS:[{n:'Acampamento'},{n:'Pequena vila',pop:8}], pop:()=>4, eraMissing:()=>['8 moradores (tem 4)'], achNext:()=>({A:['arvores','Árvores derrubadas',[25,150,600],['Lenhador de domingo','Braço de machado','Terror']],t:1,v:118})},process.argv[2]);
const U=C.window.__vila.u370;
ok('progresso de nível 20 a 30 pela experiência',JSON.stringify(U.lvP370(4*22*22,20,30))===JSON.stringify({c:4*22*22-4*19*19,m:4*29*29-4*19*19}));
const p={id:1,prof:'lenhador',fem:true,sk:{lenhador:4*22*22}};
const L=U.jrItems370(p), ks=L.map(x=>x.k);
ok('mostra talento, skill, recurso, expedição, patente, era e conquista',['tal','skl','res','exp','gld','era','ach'].every(k=>ks.includes(k)),ks);
ok('talento certo para nível 23',L.find(x=>x.k==='tal').t==='Talento “Olho de mata”');
ok('skill R do nível 40 vem depois da 20',L.find(x=>x.k==='skl').t.includes('Queda'));
ok('recurso do próprio ofício, com ferramenta ok',L.find(x=>x.k==='res').t==='Carvalho negro'&&L.find(x=>x.k==='res').sub.includes('✓'));
ok('expedição seguinte ao maior nível (23 -> 30)',L.find(x=>x.k==='exp').t.includes('Forja'));
ok('patente C com 31 de 45',L.find(x=>x.k==='gld').sub==='31 de 45 pontos');
ok('ordenado do mais perto para o mais longe',L.every((x,i)=>!i||L[i-1].pct>=x.pct||L[i-1].pct>=1));
ok('frações entre 0 e 1',L.every(x=>x.pct>=0&&x.pct<=1));
const h=U.jrHTML370(p); ok('HTML com uma linha por item',(h.match(/data-jr370=/g)||[]).length===L.length);
ok('cartão do topo: item mais perto acima de 50%',(()=>{ const c=U.jrChip370([{t:'A',sub:'s',pct:1},{t:'B',sub:'s',pct:.7},{t:'C',sub:'s',pct:.6}]); return c&&c.t==='B'&&c.g144==='j370'; })());
ok('cartão do topo: nada abaixo de 50%',U.jrChip370([{t:'B',sub:'s',pct:.3}])===null);
ok('tarefa do dia continua na frente',(()=>{ C.goal144; const C2=load(['370'],{goal144:()=>({g144:'dt',t:'x'})}); return C2.goal144({}).g144==='dt'; })());
ok('provedor com erro não quebra o painel',(()=>{ U.JR370.push(()=>{ throw new Error('x'); }); const r=U.jrItems370(p).length===L.length; U.JR370.pop(); return r; })());
ok('sem talento acima do 40',(()=>{ const q={prof:'lenhador',sk:{lenhador:4*44*44}}; return !U.jrItems370(q).some(x=>x.k==='tal'); })());
report('jornada 370');
