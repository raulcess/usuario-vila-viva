// Parte 553: seu negócio na vila (empregado, caixa, salário, venda). Roda sem navegador. Uso: node test/negocio-553.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=40,H=40, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, req=[], ints=[], store={}; let hr=10;
function bfs(sx,sy,goal,lim){ const seen=new Set([idx(sx,sy)]), q=[[sx,sy,[]]]; while(q.length){ const [x,y,p]=q.shift(); const g=goal(x,y); if(g&&(x!==sx||y!==sy)) return {path:p,target:g}; if(seen.size>(lim||9000)) return null; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, j=idx(nx,ny); if(!inb(nx,ny)||seen.has(j)||!C.walk(nx,ny)) continue; seen.add(j); q.push([nx,ny,p.concat([[nx,ny]])]); } } return null; }
const B={id:5,type:'ferraria',x:20,y:20,w:2,h:2,done:true,lvl:1,owner:1}, T={id:6,type:'taverna',x:10,y:30,w:3,h:2,done:true,lvl:1,owner:9}, V={id:7,type:'ferraria',x:30,y:5,w:2,h:2,done:true,owner:'vila'};
const C=load(['553'],{ W,H,inb,idx, entOf:id=>C.S.ents.find(e=>e.id===id)||null, PROF:{ferreiro:{},lenhador:{},crianca:{child:true}}, isHurt:()=>false, remoteCtrl:new Map(), release(){}, npcSay(){}, pick:a=>a[0], relAdd:(a,b,n)=>{ a.rel=a.rel||{}; a.rel[b.id]=(a.rel[b.id]||0)+n; },
  blds:()=>[B,T,V], bldAt:(x,y)=>[B,T,V].find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)||null, walk:(x,y)=>inb(x,y)&&!C.bldAt(x,y), bfs, nbGoal:f=>(x,y)=>{ for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) if(f(x+dx,y+dy)) return {x:x+dx,y:y+dy}; return null; }, stepTo:(e,x,y)=>{ e.x=x; e.y=y; e.moveP=1; }, footstep(){}, faceBld(){},
  hour:()=>hr, hasDone:t=>t==='poco', RECIPES:[{id:'carvao',bld:'ferraria',sk:'ferreiro',n:'Queimar carvão',in:{madeira:3},out:{carvao:2}},{id:'aco',bld:'ferraria',sk:'ferreiro',lvl:2,n:'Aço',in:{barras:2},out:{aco:1}},{id:'pao',bld:'padaria',sk:'padeiro',n:'Pão',in:{farinha:1,agua:1},out:{pao:1}}],
  BD:{ferraria:{n:'Ferraria'},taverna:{n:'Taverna'}}, LABEL:{madeira:'Madeira',carvao:'Carvão',pao:'Pão',moedas:'Moedas',barras:'Barras'}, VALUE:{carvao:.8,pao:2}, price529:k=>k==='carvao'?3:2, mkRep174(){},
  aiStep:e=>{ e.__base=1; }, bldPanel:()=>'<p>painel</p>', bldAction:()=>'base', reqApply:()=>'base', newDay(){}, loadFrom:()=>true, reqQ:req, opRate89:()=>true, updateHUD(){}, profLabel:e=>e.prof, setInterval:f=>ints.push(f), localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{ store[k]=v; }}, location:{search:'?sala=t'}, URLSearchParams, VER214:'552' },process.argv[2]);
const S=C.S; S.day=4; S.t=1; S.ctrl=1; S.joy=50; S.blds={5:B,6:T,7:V}; const U=C.window.__vila.u553;
const P={id:1,name:'Raul',x:2,y:2,bag:{madeira:30,moedas:0}}, F={id:2,name:'Bia',prof:'ferreiro',age:30,x:5,y:5,moveP:1,path:[],sk:{ferreiro:400},bag:{}}, L={id:3,name:'Zé',prof:'lenhador',age:40,x:6,y:6,moveP:1,path:[],sk:{},bag:{}}, K={id:4,name:'Nina',prof:'crianca',age:8,x:7,y:7}, G={id:9,name:'Gil',x:12,y:33,bag:{pao:20}};
S.ents=[P,F,L,K,G];
ok('só prédio de jogador vira negócio',U.kind553(B)==='oficina'&&U.kind553(T)==='taverna'&&!U.kind553(V));
ok('candidatos: adultos, quem tem o ofício primeiro, sem criança',(()=>{ const c=U.cands553(B); return c[0]===F&&!c.includes(K)&&!c.includes(P); })());
ok('receitas pelo nível do prédio',U.recipes553(B).map(r=>r.id).join()==='carvao');
const H1=C.bldPanel(B,P); ok('painel do dono mostra contratar e caixa',/Contratar/.test(H1)&&/Caixa: 0 moedas/.test(H1));
ok('quem não é dono só vê',(()=>{ const h=C.bldPanel(B,G); return /Negócio de Raul/.test(h)&&!/Contratar/.test(h); })());
C.bldAction('bz553:hire:5:2',P); C.bldAction('bz553:rec:5:carvao',P); C.bldAction('bz553:put:5:madeira:10',P);
ok('contrata, escolhe receita e põe material da mochila',B.bz553.w===2&&B.bz553.r==='carvao'&&B.bz553.in.madeira===10&&P.bag.madeira===20&&C.__logs.some(t=>/começou a trabalhar/.test(t)));
ok('quem já trabalha não pode ser contratado de novo',/outro negócio/.test(U.why553(T,F)));
// trabalha de dia
for(let k=0;k<80;k++){ F.bt553=0; C.aiStep(F,.5,false); } ok('vai até o prédio e transforma o material da caixa',(B.bz553.out.carvao|0)>=6&&!(B.bz553.in.madeira>=3),B.bz553);
hr=21; F.__base=0; C.aiStep(F,.5,false); ok('fora do horário vive a vida normal',F.__base===1); hr=10;
// salário
C.newDay(); ok('sem moedas na caixa não recebe e reclama',B.bz553.un===1&&C.__logs.some(t=>/não recebeu/.test(t)));
C.bldAction('bz553:auto:5',P); B.bz553.out.carvao=10; C.newDay(); ok('vende sozinho no fim do dia e paga o salário com isso',B.bz553.auto===1&&B.bz553.un===0&&(F.bag.moedas|0)===4&&B.bz553.last.v>0&&B.bz553.m===B.bz553.last.v-4,B.bz553);
C.bldAction('bz553:cash:5',P); ok('dono pega as moedas da caixa',P.bag.moedas>0&&B.bz553.m===0);
B.bz553.out.carvao=3; C.bldAction('bz553:take:5:carvao:3:out',P); ok('dono pega os produtos',P.bag.carvao===3&&!B.bz553.out.carvao);
B.bz553.auto=0; C.newDay(); C.newDay(); ok('dois dias sem salário: larga o trabalho',B.bz553.w===0&&C.__logs.some(t=>/largou o trabalho/.test(t)));
// convidado com taverna
C.role='guest'; S.ctrl=9; C.me=()=>G; C.lobby=false; C.bldAction('bz553:put:6:pao:10',G); ok('convidado põe pão: sai da mochila e vai o pedido',G.bag.pao===10&&req.length===1&&req[0][0]==='bz553'&&U.pend().length===1);
C.role='host'; S.ctrl=1; C.remoteCtrl.set(9,1); C.reqApply(req[0],9); C.reqApply(req[0],9); ok('quem hospeda aplica uma vez só (recibo)',T.bz553.in.pao===10);
C.role='guest'; S.ctrl=9; ints.forEach(f=>f()); ok('convidado vê o recibo e limpa o pendente',U.pend().length===0);
C.role='host'; S.ctrl=1; C.reqApply(['bz553',6,'hire',[3],'abcd1234'],9); hr=19; L.x=12; L.y=32; const cli={id:20,name:'Ana',x:13,y:33}; S.ents.push(cli); for(let k=0;k<30;k++){ L.bt553=0; C.aiStep(L,.5,false); }
ok('taverna serve os moradores à noite e cobra por prato',T.bz553.w===3&&(T.bz553.in.pao|0)<10&&T.bz553.m>0&&T.bz553.d.c>0&&S.joy>50,T.bz553);
C.role='guest'; S.ctrl=9; req.length=0; C.bldAction('bz553:cash:6',G); const m0=T.bz553.m; C.role='host'; S.ctrl=1; C.reqApply(req[0],9); C.role='guest'; S.ctrl=9; ints.forEach(f=>f()); ok('convidado recebe as moedas pelo recibo',G.bag.moedas===m0&&T.bz553.m===0);
ints.forEach(f=>f()); ok('recibo não paga duas vezes',G.bag.moedas===m0);
C.role='host'; S.ctrl=1; ok('quem não é dono não mexe',(C.reqApply(['bz553',5,'cash',[],'zzzz9999'],9),B.bz553.rc.zzzz9999===-1));
ok('limpa o que veio estranho do save',(()=>{ const c=U.clean553({w:2,in:{madeira:5,'<x>':3},m:-4,sal:99,rc:{'abcd1234':['moedas',3,1],'??':1}}); return c.in.madeira===5&&!c.in['<x>']&&c.m===0&&c.sal===12&&c.rc.abcd1234[1]===3&&!c.rc['??']; })());
ok('versão',C.VER214==='553');
report('negócio 553');
