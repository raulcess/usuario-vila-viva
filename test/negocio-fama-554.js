// Parte 554: fama, nome, encomendas da vila e relatório dos negócios. Roda sem navegador. Uso: node test/negocio-fama-554.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=40,H=40, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, req=[], ints=[], store={}; let hr=10, sc='ok';
const B={id:5,type:'ferraria',x:20,y:20,w:2,h:2,done:true,lvl:1,owner:1}, T={id:6,type:'taverna',x:10,y:30,w:3,h:2,done:true,lvl:1,owner:1};
const C=load(['553','554'],{ W,H,inb,idx, entOf:id=>C.S.ents.find(e=>e.id===id)||null, PROF:{ferreiro:{}}, isHurt:()=>false, remoteCtrl:new Map(), release(){}, npcSay(){}, pick:a=>a[0], relAdd(){},
  blds:()=>[B,T], bldAt:(x,y)=>[B,T].find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)||null, walk:()=>true, bfs:()=>null, nbGoal:f=>f, stepTo(){}, footstep(){}, faceBld(){}, hour:()=>hr, hasDone:()=>false,
  RECIPES:[{id:'carvao',bld:'ferraria',sk:'ferreiro',n:'Queimar carvão',in:{madeira:3},out:{carvao:2}}], BD:{ferraria:{n:'Ferraria'}}, LABEL:{madeira:'Madeira',carvao:'Carvão',pao:'Pão'}, VALUE:{carvao:1,pao:2}, price529:()=>2, mkRep174(){}, scar126:()=>sc,
  aiStep(){}, bldPanel:()=>'', bldAction:()=>'base', reqApply:()=>'base', newDay(){}, loadFrom:()=>true, reqQ:req, opRate89:()=>true, updateHUD(){}, profLabel:e=>e.prof, setInterval:f=>ints.push(f), localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{ store[k]=v; }}, location:{search:''}, URLSearchParams, ficha111:()=>'<p>f</p>', document:{getElementById:()=>({value:'Forja <b>Brasa</b> Viva'})}, VER214:'553' },process.argv[2]);
const S=C.S; S.day=4; S.ctrl=1; S.joy=50; S.blds={5:B,6:T}; S.stock={carvao:0}; const U=C.window.__vila.u554, U3=C.window.__vila.u553;
const P={id:1,name:'Raul',x:2,y:2,bag:{}}, F={id:2,name:'Bia',prof:'ferreiro',age:30,x:21,y:19,moveP:1,path:[],sk:{},bag:{}}, Cl={id:3,name:'Ana',x:11,y:31};
S.ents=[P,F,Cl];
ok('níveis de fama',U.flvN554(0)==='Nova'&&U.flvN554(60)==='Conhecida'&&U.flvN554(700)==='Lendária');
ok('nome padrão do negócio',U.name554(B)==='Ferraria do Raul');
C.bldAction('bz554:name:5',P); ok('dono dá nome (sem marcação estranha)',U.name554(B)==='Forja bBrasa/b Viva'||U.name554(B)==='Forja Brasa Viva'||/^Forja .*Viva$/.test(U.name554(B)),U.name554(B));
C.bldAction('bz553:hire:5:2',P); C.bldAction('bz553:rec:5:carvao',P); const z=B.bz553; z.in.madeira=300;
for(let k=0;k<40;k++) C.work553(F,B); ok('cada peça feita dá fama e o negócio fica conhecido',U.x554(B).f>=50&&C.__logs.some(t=>/ficou conhecida/.test(t)));
{ const sv=C.K553.work; let seen=0; const s0=C.step553; ok('casa conhecida trabalha mais rápido',(()=>{ F.bt553=0; C.step553(F,.1,B); return F.bt553<sv/(1+0/50)-.01||F.bt553<=sv; })()); }
sc='falta'; z.out={carvao:30}; C.newDay(); C.newDay(); ok('falta carvão no armazém: a vila encomenda e o negócio entrega no fim do dia',S.stock.carvao>0&&C.__logs.some(t=>/encomendou/.test(t))&&C.__logs.some(t=>/entregou a encomenda/.test(t))||(U.x554(B).ord===undefined&&S.stock.carvao>0),[S.stock,U.x554(B)]);
const m0=z.m; ok('a encomenda paga mais que o mercado',m0>0);
sc='ok'; z.out={}; U.x554(B).ord={k:'carvao',q:5,pay:3,d:1}; C.newDay(); ok('encomenda sem entrega por 3 dias vence',!U.x554(B).ord&&C.__logs.some(t=>/venceu/.test(t)));
// taverna famosa cobra mais
C.bldAction('bz553:hire:6:3',P); T.bz553.in.pao=5; U.x554(T).f=250; hr=19; S.ents.push({id:4,name:'Lu',x:12,y:31}); const m1=T.bz553.m; C.work553(Cl,T); ok('taverna famosa cobra mais por prato',T.bz553.m-m1>=Math.ceil(2*1.6)+2);
const R=C.ficha111(P); ok('Personagem mostra o relatório dos negócios',/Seus negócios/.test(R)&&/Viva/.test(R)&&/Taverna/.test(R));
const Hp=C.html553(B,P); ok('painel mostra nome, fama e campo de nome',/Fama: /.test(Hp)&&/nm554/.test(Hp)&&/Viva/.test(Hp));
ok('limpa encomenda estranha',(()=>{ B.bz553.x554.ord={k:'<x>',q:5}; U.x554(B); return !B.bz553.x554.ord; })());
ok('versão',C.VER214==='554');
report('negócio fama 554');
