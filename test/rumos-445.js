// Parte 445: reformas que mudam o prédio (rumos). Roda sem navegador. Uso: node test/rumos-445.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
let hr=22; const reqQ=[], killed=[], rev=[], xp=[];
const B={1:{id:1,type:'taverna',done:true,lvl:2},2:{id:2,type:'capela',done:true,lvl:3},3:{id:3,type:'escola',done:true,lvl:2},4:{id:4,type:'prefeitura',done:true,lvl:3},5:{id:5,type:'torre',done:true,lvl:2,x:10,y:10},6:{id:6,type:'serraria',done:true,lvl:3}};
const C=load(['445'],{ SEASON_DAYS:4, BD:{taverna:{n:'Taverna'},capela:{n:'Capela'},escola:{n:'Escola'},prefeitura:{n:'Prefeitura'},torre:{n:'Torre de vigia'},serraria:{n:'Serraria'}},
  blds:()=>Object.values(B), PROF:{crianca:{child:true},lenhador:{m:'Lenhador'}}, SKILLS:['lenhador'], remoteCtrl:new Map(), mayorE:()=>({name:'Rita',fem:1}),
  hour:()=>hr, killAnimal:a=>{ killed.push(a); C.S.animals.splice(C.S.animals.indexOf(a),1); }, reveal:(x,y,r)=>rev.push(r), gainXP:(e,s,n)=>xp.push([e.id,s,n]),
  INTERIOR:new Set(['taverna','capela','escola','prefeitura']), UPG_EFFECT:{}, reqQ, entOf:id=>id===9?{id:9,name:'Gui'}:null, opRate89:()=>true, permOf89:()=>1,
  upgHTML:()=>'<p>reforma</p>', bldPanel:()=>'<p>painel</p>', bldAction:()=>{ C.__base=1; }, reqApply:()=>{ C.__rb=1; }, leisure:()=>[[5,'Taverna']], foodMul53:()=>1.2,
  computeJoy(){ C.S.joyF=[[10,'Taverna']]; C.S.joyT=55; }, workBld:(b,n)=>{ C.__w=n; }, genQuest(){ C.S.quest={reward:{moedas:100}}; }, dailyVillage(){}, setInterval(){}, SE:()=>({}), sheetBld:null, VER214:'444' },process.argv[2]);
const U=C.window.__vila.u445; C.S.blds=B; C.S.day=10; C.S.ents=[]; C.S.animals=[];
ok('sem rumo, sem força',U.pow445(B[1])===0);
ok('nível 1 não escolhe',!U.choose445({type:'taverna',done:true,lvl:1},'a'));
ok('escolher rumo',U.choose445(B[1],'a','de Ana')&&B[1].r445==='a'&&U.pow445(B[1])===1);
ok('diário conta a escolha',C.__logs.some(m=>/Taverna seguiu o rumo salão de música, escolha de Ana/.test(m)),C.__logs);
ok('não troca logo depois',!U.choose445(B[1],'b'));
C.S.day=14; ok('troca depois de uma estação',U.choose445(B[1],'b')&&B[1].r445==='b'); C.S.day=10;
ok('nível 3 dobra',U.choose445(B[2],'a')&&U.pow445(B[2])===2);
ok('prédio sem rumo não aceita',!U.choose445(B[6],'a'));
// efeitos
B[1].r445='a'; ok('salão de música alivia cansaço',C.leisure().some(([n,t])=>n===3&&t==='Salão de música'));
B[1].r445='b'; ok('cozinha farta gasta menos comida',Math.abs(C.foodMul53()-1.2*.96)<1e-9);
C.computeJoy(); ok('coro da capela dá felicidade e recalcula',C.S.joyF.some(([n,t])=>n===6&&t==='Coro da capela')&&C.S.joyT===61,C.S.joyF);
B[4].r445='a'; C.workBld({},2); ok('mestre de obras: obra 20% mais rápida no nível 3',Math.abs(C.__w-2.4)<1e-9,C.__w);
B[4].r445='b'; C.genQuest(); ok('sala do conselho: pedido paga 40% mais no nível 3',C.S.quest.reward.moedas===140);
B[4].r445='a'; C.genQuest(); ok('sem sala do conselho paga normal',C.S.quest.reward.moedas===100);
// dia
B[2].r445='b'; B[3].r445='a'; B[5].r445='b';
C.S.ents=[{id:20,prof:'crianca',age:5},{id:21,prof:'lenhador',age:30,sick:1,name:'Zé'}]; const rnd=Math.random; Math.random=()=>0.1; U.daily445(); Math.random=rnd;
ok('abrigo da capela: doente sara',C.S.ents[1].sick===0&&C.__logs.some(m=>/sarou no abrigo/.test(m)));
ok('sala dos pequenos: criança cresce mais',C.S.ents[0].age===6);
ok('mirante mostra o mapa',rev.includes(17));
B[3].r445='b'; U.daily445(); ok('aulas para adultos dão experiência',xp.some(([id,s,n])=>id===21&&s==='lenhador'&&n===15),xp);
// torre com arqueiros
B[5].r445='a'; C.S.animals=[{kind:'lobo',x:12,y:11},{kind:'cervo',x:11,y:10},{kind:'lobo',x:30,y:30}]; Math.random=()=>0.05; const n=U.archers445(); Math.random=rnd;
ok('arqueiros acertam lobo perto à noite',n===1&&killed[0].x===12&&C.S.nightKills===1);
hr=12; C.S.animals=[{kind:'lobo',x:12,y:11}]; ok('de dia os arqueiros não atiram',U.archers445()===0); hr=22;
// escolha automática
const t2={id:7,type:'capela',done:true,lvl:2}; B[7]=t2; C.S.day=20; U.auto445(); ok('primeiro dia sem rumo: só marca',!t2.r445&&t2.r445w===20);
C.S.day=22; C.S.ents=[{id:30,prof:'lenhador',age:30,sick:1,name:'Lu'}]; U.auto445(); ok('depois de 2 dias a vila escolhe (doentes: abrigo)',t2.r445==='b'&&C.__logs.some(m=>/escolha da prefeita Rita/.test(m)));
delete B[7];
// tela e comandos
const H=U.html445(B[3]); ok('tela mostra os dois rumos',/Sala dos pequenos/.test(H)&&/Aulas para adultos/.test(H));
ok('rumos na planta da reforma',/Rumo da reforma/.test(C.upgHTML(B[1],{}))); ok('torre mostra no painel',/Arqueiros/.test(C.bldPanel(B[5],{}))); ok('prédio com interior não repete no painel',!/Rumo/.test(C.bldPanel(B[1],{})));
ok('nível 1 mostra prévia',/No nível 2/.test(U.html445({type:'escola',done:true,lvl:1})));
C.sheetBld=B[3]; B[3].r445=null; B[3].r445d=null; C.bldAction('r445:a',{name:'Bia'}); ok('botão escolhe',B[3].r445==='a');
C.bldAction('trade:x',{}); ok('outros botões seguem',C.__base===1);
C.role='guest'; B[3].r445=null; C.bldAction('r445:b',{name:'Bia'}); ok('convidado pede ao anfitrião',reqQ.length===1&&reqQ[0][0]==='r445'&&!B[3].r445); C.role='host';
C.reqApply(['r445',3,'b'],9); ok('anfitrião aplica pedido de morador',B[3].r445==='b');
C.reqApply(['r445',3,'a'],77); ok('quem não está na vila não escolhe',B[3].r445==='b');
C.reqApply(['x'],9); ok('outros pedidos seguem',C.__rb===1);
ok('texto da reforma avisa',/escolhe um rumo/.test(C.UPG_EFFECT.capela)&&/^\+3/.test(C.UPG_EFFECT.capela)&&!/^\+3/.test(C.UPG_EFFECT.prefeitura));
ok('versão',C.VER214==='445');
report('rumos 445');
