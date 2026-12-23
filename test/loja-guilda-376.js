// Parte 376: loja da guilda. Roda sem navegador. Uso: node test/loja-guilda-376.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const ITEMS={}; let rank=0;
const C=load(['376'],{ITEMS,PFIELDS:[],OWN:[],SV372:['pr372'],RANKS_G:[['F',0],['E',8],['D',22],['C',45],['B',80],['A',130],['S',200]],grank:()=>rank,qs:p=>p.qs,
  questCmd:(p,cmd)=>{ if(cmd==='turn') p.qs.gp+=5; if(cmd==='drop') p.qs.gp-=1; }, guildHTML:()=>'<guilda>', MINI_T:{javali:{},aranha:{},dragao:{}}, miniOK:()=>true, eggGive:(p,k,r)=>{ (p.eggs=p.eggs||[]).push({k,r}); return true; }, eggRoll:()=>2, bonus:()=>0, pick:a=>a[0],
  giveItem:(p,id)=>p.items.push(id), floatText(){}, $:()=>({addEventListener(){}})},process.argv[2]);
const U=C.window.__vila.u376;
ok('fichas pelo maior total: 12 pontos novos = 12',U.earn376(12,0)===12&&U.earn376(12,12)===0&&U.earn376(10,12)===0);
const p={id:1,prof:'lenhador',qs:{gp:7},bag:{moedas:0},items:[],sk:{}};
ok('pontos antigos viram fichas ao abrir a guilda',(C.guildHTML(p),p.fi376.n===7));
C.questCmd(p,'turn'); ok('contrato entregue: +5 fichas',p.fi376.n===12);
C.questCmd(p,'drop'); ok('desistir tira ponto mas não ficha',p.fi376.n===12&&p.qs.gp===11);
C.questCmd(p,'turn'); ok('ponto perdido não dá ficha duas vezes (11 -> 16 = +4)',p.fi376.n===16,p.fi376);
ok('mapa do tesouro por 3',U.buy376(p,'mapa')&&p.bag.mapa_tesouro===1&&p.fi376.n===13);
ok('cesto pede patente E',!U.buy376(p,'cesto')&&/patente E/.test(U.shopHTML376(p)));
rank=1; ok('com patente E: cesto (+4 de carga)',U.buy376(p,'cesto')&&p.cestos===1&&p.fi376.n===7);
p.fi376.n=100; U.buy376(p,'cesto'); U.buy376(p,'cesto'); ok('máximo de 3 cestos',!U.buy376(p,'cesto')&&p.cestos===3);
rank=2; ok('ovo de bicho (sem dragão)',U.buy376(p,'ovo')&&p.eggs[0].k==='javali');
rank=3; const r0=p.sk.lenhador||0; ok('livro do ofício dá experiência',U.buy376(p,'livro')&&p.sk.lenhador>r0);
ok('livro só um por dia',!U.buy376(p,'livro')); C.S.day=6; ok('no outro dia pode',U.buy376(p,'livro'));
rank=6; ok('chapéu de mestre (um só)',U.buy376(p,'chapeu')&&p.items.includes('chapeu376')&&!U.buy376(p,'chapeu'));
ok('chapéu existe mas fica fora da lista de itens',!!C.ITEMS.chapeu376&&!Object.keys(C.ITEMS).includes('chapeu376'));
p.fi376.n=0; ok('sem fichas não compra',!U.buy376(p,'gemas'));
ok('guilda mostra a loja',/Loja da guilda · 0 fichas/.test(C.guildHTML(p)));
ok('campo salvo',C.PFIELDS.includes('fi376')&&C.OWN.includes('fi376')&&C.SV372.includes('fi376'));
p.fi376={n:'x',hi:-3,b:null}; ok('dado estranho não quebra',U.fi376(p).n===0&&U.fi376(p).hi===0);
report('loja 376');
