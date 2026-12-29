// Parte 529: barracas dos moradores. Roda sem navegador. Uso: node test/barracas-moradores-529.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const vm=require('vm'), html=require('fs').readFileSync(process.argv[2]||require('path').join(__dirname,'..','public','vila-viva.html'),'utf8');
// só as partes puras da barraca dos jogadores (Parte 330)
const a330=html.indexOf('const B330='), b330=html.indexOf('// ---------- cada aparelho',a330), c330=html.indexOf('function okKey330',b330), d330=html.indexOf('const PK330',c330);
const SNIP330=html.slice(a330,b330)+html.slice(c330,d330);
let mercado=1; const draws=[], says=[];
const C=load(['529'],{ T:16, LABEL:{pao:'Pão',tabuas:'Tábuas',peixe:'Peixe',ferramentas:'Ferramentas',trigo:'Trigo'}, ITEMS:{espada:{}}, VALUE:{pao:2,tabuas:1.2,peixe:1,ferramentas:4,trigo:.5}, price126:()=>0, scar126:k=>k==='pao'?'sobra':'', mul385:()=>1, pr385:()=>0, keep282:()=>0,
  RECIPES:[{sk:'padeiro',out:{pao:1}},{sk:'carpinteiro',out:{tabuas:2}}], PROF:{padeiro:{shirt:'#eee'},carpinteiro:{shirt:'#a70'},pescador:{shirt:'#38a'},ferreiro:{},lenhador:{},crianca:{child:true}},
  profLabel:e=>({padeiro:'Padeira',carpinteiro:'Carpinteiro',pescador:'Pescador',ferreiro:'Ferreiro'})[e.prof]||e.prof, pop:()=>12, countType:t=>t==='mercado'?mercado:0, remoteCtrl:new Map(), walk:()=>true, bldAt:()=>null, blds:()=>[],
  newDay(){}, see805:()=>true, drawGraves(){}, chooseJob:e=>{ e.base=1; }, hour:()=>10, bfs:()=>({path:[[1,1]]}), release(){}, setPath:(e,r,j)=>{ e.job=j; }, npcSay:(e,t)=>says.push(t), pick:a=>a[0],
  META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:raw=>JSON.parse(raw), reqQ:[], CAD_KEY:'t', localStorage:{getItem:()=>null,setItem(){}}, setInterval(){}, VER214:'528' },process.argv[2]);
vm.runInContext(SNIP330,C);
C.S.center={x:20,y:20}; C.S.day=4; C.S.ctrl=1; C.S.stock={pao:30,tabuas:25,peixe:20,ferramentas:1,trigo:40};
C.S.ents=[{id:1,name:'Raul',prof:'lenhador'},{id:2,name:'Bia',prof:'padeiro'},{id:3,name:'Caio',prof:'carpinteiro'},{id:4,name:'Davi',prof:'pescador'},{id:5,name:'Eva',prof:'padeiro'},{id:6,name:'Kid',prof:'crianca'}];
const U=C.window.__vila.u529;
ok('padeiro vende o que a padaria faz',U.goods529('padeiro').includes('pao')&&U.goods529('pescador').includes('peixe')&&!U.goods529('lenhador').length);
ok('preço do mercado com margem e falta/sobra',U.price529('pao')===3&&U.price529('tabuas')===2);
const n=U.open529(); const B=C.st330();
ok('um morador por ofício monta barraca',n===3&&B.l.filter(U.isMine529).map(x=>x.o).sort().join()==='2,3,4',B.l);
ok('vende só o que sobra no armazém e tira do estoque',C.S.stock.pao===24&&B.l.find(x=>x.o===2).q===6&&B.l.find(x=>x.o===4).k==='peixe'&&B.l.find(x=>x.o===4).q===5);
ok('a barraca diz quem vende',/Bia \(padeira\)/.test(B.l.find(x=>x.o===2).on));
ok('lugares na praça para desenhar',C.S.st529.length===3&&C.S.st529.every(s=>typeof s.x==='number'));
const it=B.l.find(x=>x.o===2); const rc=C.host330(B,'buy',1,'Raul',['abc12',it.id,2,it.pr*2],4,C.okKey330);
ok('jogador compra pela barraca de sempre',rc&&rc.st==='ok'&&rc.k==='pao'&&rc.q===2&&B.g[2]===it.pr*2);
const sold=U.back529(); ok('fim do dia: sobra volta ao armazém',C.S.stock.pao===28&&!B.l.some(U.isMine529)&&sold===it.pr*2&&!B.g[2]);
C.newDay=function(){}; C.S.day=5; U.day529(); ok('no dia seguinte abrem de novo',C.S.st529.length===3&&C.__logs.some(t=>/montaram barraca/.test(t)));
mercado=0; U.back529(); ok('sem mercado não tem barraca',U.open529()===0); mercado=1;
U.open529(); { const e=C.S.ents[1], s=C.S.st529.find(q=>q.o===2); C.Math=Object.create(Math); C.Math.random=()=>0.1; C.chooseJob(e); ok('vendedor vai para a barraca de dia',e.job&&e.job.kind==='wander'&&!e.base); e.x=s.x; e.y=s.y-1; e.job=null; C.chooseJob(e); ok('na barraca, apregoa',e.state==='idle'&&says.length===1); }
draws.length=0; U.drawSt529({set fillStyle(v){ draws.push(v); },fillRect(){}}); ok('desenha as barracas',draws.length>20);
ok('sincroniza e salva',C.META.includes('st529')&&(()=>{ const d=C.snapshot(); C.S.st529=null; C.loadFrom(JSON.stringify({st529:[{x:1,y:2,o:3,k:'pao',p:'padeiro'},{x:'a'}]})); return d.st529&&C.S.st529.length===1; })());
ok('versão',C.VER214==='529');
report('barracas 529');
