// Parte 291: lista de acompanhamento. Uso: node test/acompanhar-291.js [caminho/vila-viva.html]
const {html,ok,fn,run,fim}=require('./lib-29x.js');
const p={id:1,bag:{madeira:2}}, M=[{id:'m1',t:'Caçar 3 lobos',src:'b',st:2,n:3,prog:1,ty:'kill',rw:{moedas:30}},{id:'m2',t:'Levar pedra',src:'g',st:1,n:5,ty:'bring',k:'pedra',rw:{moedas:10}}];
const ctx={ Math, JSON, CAD:{a:{},c:{lenha:4},pin:null}, cadDirty:false, PREF:{}, esc:s=>String(s), S:{reqs:[{id:7,k:'traz',res:'madeira',n:3,m:12,eid:5}]},
  qAct:()=>M, qDone:(pl,m)=>m.id==='m2'&&false, qChip:(pl,m)=>[m.t,`${m.prog||0}/${m.n} · ${m.rw.moedas} moedas`], reqTxt:r=>'Ana pede 3 madeira', reqCan:(pl,r)=>(pl.bag[r.res]||0)>=r.n,
  ACH:[['lenha','Lenha cortada',[5,20,80],['Lenhador de fim de semana','Machado afiado','Rei da floresta']]] };
const F=run(['trkList291','trkAdd291','trkDel291','trkInfo291','trkHTML291'].map(fn).join('\n'),ctx,['trkList291','trkAdd291','trkDel291','trkInfo291','trkHTML291']);
ok('lista começa vazia',F.trkList291().length===0);
F.trkAdd291('qm1'); F.trkAdd291('r7'); F.trkAdd291('alenha');
ok('aceita missão, pedido e conquista',JSON.stringify(F.trkList291())==='["alenha","r7","qm1"]',F.trkList291());
const out=F.trkAdd291('qm2'); ok('no máximo 3: a mais antiga sai e avisa',out===true&&F.trkList291().length===3&&!F.trkList291().includes('qm1'),F.trkList291());
F.trkAdd291('r7'); ok('fixar de novo só traz para o topo, sem repetir',F.trkList291()[0]==='r7'&&F.trkList291().length===3);
ok('missão mostra título e progresso',F.trkInfo291(p,'qm2').t==='Levar pedra');
ok('pedido mostra quanto falta',F.trkInfo291(p,'r7').sub.startsWith('2/3'));
p.bag.madeira=3; ok('pedido com tudo na mochila fica pronto',F.trkInfo291(p,'r7').ok===true);
ok('conquista mostra a contagem',F.trkInfo291(p,'alenha').t==='Lenha cortada: 4/5');
ok('chave que acabou some',F.trkInfo291(p,'qzzz')===null&&F.trkInfo291(p,'r99')===null);
ctx.CAD.trk291=['qzzz','r7']; const h=F.trkHTML291(p); ok('o que acabou sai da lista sozinho',JSON.stringify(ctx.CAD.trk291)==='["r7"]'&&h.includes('Ana pede 3 madeira'),ctx.CAD.trk291);
ok('pronto aparece em destaque',h.includes('✓ Pronto para entregar'));
ctx.CAD.pin='r7'; ok('o fixado (seta) ganha o alfinete',F.trkHTML291(p).includes('📌 Ana pede'));
ctx.PREF.trk291c=1; ok('encolhida mostra só o título',!F.trkHTML291(p).includes('Ana pede')&&F.trkHTML291(p).includes('Acompanhando')); ctx.PREF.trk291c=0;
ctx.CAD.trk291=[]; ok('sem nada acompanhado não mostra a caixa',F.trkHTML291(p)==='');
F.trkDel291('r7'); ok('× tira da lista',!F.trkList291().includes('r7'));
ctx.CAD.trk291=['x1',5,'qm1','r7','alenha','qm2']; ok('lista lida do aparelho é limpa (só chaves válidas, até 3)',JSON.stringify(F.trkList291())==='["qm1","r7","alenha"]',F.trkList291());
ok('o Fixar do Caderno alimenta a lista',html.includes("const t=ev.target.closest('[data-pin]'); if(!t) return; const k=t.dataset.pin; if(CAD.pin===k){ trkDel291(k); }"));
ok('lista é lida de novo ao abrir o jogo',html.includes("if(Array.isArray(d.trk291)&&!Array.isArray(CAD.trk291)) CAD.trk291=d.trk291.slice(0,3);"));
fim('acompanhar 291');
