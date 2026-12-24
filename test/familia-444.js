// Parte 444: casa de família. Roda sem navegador. Uso: node test/familia-444.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const draws=[];
const mk=(id,o)=>Object.assign({id,name:'P'+id,age:30,par:[],partner:0,homeId:null,sn:''},o);
const C=load(['444'],{ remoteCtrl:new Map(), T:16, R:(c,x,y,w,h,col)=>draws.push(col), VER214:'443',
  bedCap51:b=>b.cap, bedOk51:(b,e)=>!!b&&b.done&&!b.st&&(b.type==='casa'||b.type==='tenda')&&(!b.own||b.own===e.id),
  bedOf51:e=>{ e.homeId=99; return C.S.blds[99]; }, targetAt:()=>C.__tg, houseHTML:()=>'<p>base</p>', bldOverlay(){}, dailyVillage(){} },process.argv[2]);
const U=C.window.__vila.u444;
const casa=(id,cap,o)=>Object.assign({id,type:'casa',done:true,cap,x:id*3,y:0,w:2,h:2},o);
C.S.blds={1:casa(1,3),2:casa(2,3),3:casa(3,2),99:casa(99,4)};
const ana=mk(10,{fem:1,partner:11,homeId:1,sn:'Silva'}), beto=mk(11,{partner:10,homeId:2,sn:'Silva'}), lia=mk(12,{age:6,par:[10,11],homeId:3,sn:'Silva'}), rui=mk(13,{age:25,par:[10,11],homeId:3,sn:'Silva'}), x1=mk(14,{homeId:1}), x2=mk(15,{homeId:1});
C.S.ents=[ana,beto,lia,rui,x1,x2]; C.S.ctrl=1;
const F=U.famIds444(ana,C.S.ents); ok('família da mãe: parceiro e filha pequena',F.has(11)&&F.has(12)&&!F.has(13),[...F]);
ok('filho adulto não entra',!U.famIds444(rui,C.S.ents).size);
ok('criança: pais',U.famIds444(lia,C.S.ents).has(10)&&U.famIds444(lia,C.S.ents).has(11));
ok('casa 1 lotada (Ana + 2 de fora): ninguém da família cabe',U.famHome444(beto)===null);
ok('cama: sem casa da família com vaga usa o jeito antigo',C.bedOf51(beto).id===99);
beto.homeId=2; const n=U.regroup444();
ok('troca: a família junta na casa da Ana',beto.homeId===1&&lia.homeId===1,[beto.homeId,lia.homeId]);
ok('quem era de fora vai para a casa antiga deles',[x1,x2].filter(o=>o.homeId===1).length===0&&n>=2,[x1.homeId,x2.homeId,n]);
ok('diário conta que o casal passou a morar junto',C.__logs.some(m=>/P10 e P11 agora moram na mesma casa: a casa dos Silva/.test(m)),C.__logs);
const l0=C.__logs.length; U.regroup444(); ok('no dia seguinte não repete o aviso',C.__logs.length===l0);
const sam=mk(16,{age:8,par:[10,11],homeId:null,sn:'Silva'}); C.S.ents.push(sam); C.S.blds[1].cap=4; ok('filho novo vai para a casa da família se tem cama',C.bedOf51(sam).id===1); C.S.blds[1].cap=3;
ok('jogador não é mudado de casa',U.famHome444(mk(1,{partner:10}))===null);
ok('nome: casa dos Silva',U.famName444([ana,beto])==='casa dos Silva'); ok('nome: um morador',U.famName444([x1])==='casa de P14'); ok('nome: misturado sem família',U.famName444([x1,x2])===null);
C.__tg={kind:'bld',label:'Entrar: Casa',b:C.S.blds[1]}; ok('ao mirar a casa aparece o nome da família',C.targetAt(1,1).label==='Entrar: casa dos Silva');
C.S.blds[1].own=5; C.__tg={kind:'bld',label:'Visitar: casa de Zé',b:C.S.blds[1]}; ok('casa comprada por jogador fica como era',C.targetAt(1,1).label==='Visitar: casa de Zé'); delete C.S.blds[1].own;
U.FAM444.fc.t=-1e9; ok('placa da casa lista os moradores',/Casa dos Silva/.test(C.houseHTML(C.S.blds[1],{}))&&/P10/.test(C.houseHTML(C.S.blds[1],{})));
draws.length=0; C.bldOverlay({},C.S.blds[1]); ok('plaquinha desenhada na porta',draws.length===4);
draws.length=0; C.bldOverlay({},C.S.blds[2]); ok('casa sem família não ganha plaquinha',draws.length===0);
C.role='guest'; ok('convidado não troca ninguém',U.regroup444()===0); C.role='host';
ok('versão',C.VER214==='444');
report('família 444');
