// Parte 375: conquistas que valem a pena. Roda sem navegador. Uso: node test/conquistas-375.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const ACH=[['arvores','Árvores',[25,150,600],['A','B','C']],['peixes','Peixes',[10,60,250],['D','E','F']],['velha','Velha',[1,2,3],['G','H','I']]];
const CAD={a:{velha:3},c:{}};
const ptc=new Map(); const canvas=()=>({width:0,height:0,getContext:()=>({fillRect(){},save(){},restore(){},beginPath(){},rect(){},clip(){},translate(){}}),toDataURL:()=>'data:frame'});
const C=load(['375'],{ACH,CAD,cadSave(){},PFIELDS:[],OWN:[],SV372:['pr372'],RES:['mapa_tesouro','gema','remedio','ferramentas','barras','mapa_regiao'],LABEL:{mapa_tesouro:'Mapa do tesouro',gema:'Gemas',remedio:'Remédio',ferramentas:'Ferramentas',barras:'Barras de ferro',mapa_regiao:'Mapa da região'},
  achCheck:k=>{ const A=ACH.find(x=>x[0]===k); const v=CAD.c[k]||0; let t=CAD.a[k]||0; while(t<3&&v>=A[2][t]) t++; CAD.a[k]=t; }, portrait:e=>'data:base', cadAchHTML:()=>'<conquistas>', PTC305:ptc, ptKey305:e=>e.prof+e.skin, ptDraw305(){},
  PROF:{lenhador:{m:'Lenhador'}}, document:{createElement:canvas}, $:()=>({addEventListener(){}})},process.argv[2]);
const U=C.window.__vila.u375;
ok('item e moldura são sempre os mesmos para a mesma conquista',U.gift375('arvores')[0]===U.gift375('arvores')[0]&&U.frame375('arvores')===U.frame375('arvores'));
ok('conquista antiga no 3º nível já libera moldura ao abrir',C.CAD.fr375&&C.CAD.fr375.includes(U.frame375('velha')));
const p={id:1,name:'Ana',prof:'lenhador',bag:{moedas:0}}; C.__me=p;
CAD.c.arvores=30; C.achCheck('arvores'); ok('1º nível: nenhum item extra',Object.keys(p.bag).length===1);
CAD.c.arvores=200; C.achCheck('arvores'); const [r,n]=U.gift375('arvores'); ok('2º nível: item útil',p.bag[r]===n,p.bag);
CAD.c.arvores=700; C.achCheck('arvores'); ok('3º nível: moldura liberada',C.CAD.fr375.includes(U.frame375('arvores')));
CAD.c.peixes=300; const before=JSON.stringify(p.bag); C.achCheck('peixes'); const [r2,n2]=U.gift375('peixes'); ok('pular do 0 ao 3 dá item e moldura',p.bag[r2]>=n2&&C.CAD.fr375.includes(U.frame375('peixes')),[before,p.bag]);
ok('sem moldura escolhida: retrato igual',C.portrait({prof:'lenhador',skin:'a'})==='data:base');
ok('com moldura: retrato novo',C.portrait({prof:'lenhador',skin:'a',fr375:'ouro'})==='data:frame');
ok('moldura que não existe: ignora',C.portrait({prof:'lenhador',skin:'a',fr375:'xx'})==='data:base');
ok('Caderno mostra as molduras',/Molduras do retrato/.test(C.cadAchHTML(p))&&/data-fr375="ouro"|data-fr375="/.test(C.cadAchHTML(p)));
ok('campo sincronizado',C.PFIELDS.includes('fr375')&&C.OWN.includes('fr375'));
report('conquistas 375');
