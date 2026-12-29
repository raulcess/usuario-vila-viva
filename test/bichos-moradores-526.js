// Parte 526: cão e gato dos moradores. Roda sem navegador. Uso: node test/bichos-moradores-526.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const BL={1:{id:1,type:'casa',done:true,x:10,y:10,w:2,h:2},2:{id:2,type:'casa',done:true,x:20,y:10,w:2,h:2},3:{id:3,type:'fazenda',done:true,x:30,y:10,w:2,h:2}};
const draws=[], req=[], snd=[]; let ints=0, rnd=0;
const C=load(['526'],{ T:16, CS:1, PROF:{lenhador:{},guarda:{},crianca:{child:true}}, BICHO:{cao:{n:'Cachorro',names:['Totó','Bidu']},gato:{n:'Gato',names:['Mingau','Nina']}},
  pick:a=>a[0], pop:()=>12, remoteCtrl:new Map(), hostile245:a=>a.kind==='slime', bfs:()=>({path:[[1,1]]}), nbGoal:f=>f, release(){}, setPath:(e,r,j)=>{ e.job=j; e.state='go'; }, goHome:e=>{ e.went=1; },
  floatText:(t,x,y)=>draws.push('txt:'+t), SND:{ctx:null}, sndVol:()=>1, tone(){}, night51:()=>true, hid51:e=>e.state==='sleep', drawBicho:(c,k)=>draws.push('bicho:'+k), esc:x=>String(x),
  newDay(){}, see805:()=>true, drawGraves(){}, arrive:e=>{ e.state='base'; }, bldPanel:()=>'<p>base</p>', bldAction:()=>'base', reqApply:()=>'base', entOf:id=>C.S.ents.find(e=>e.id===id), opRate89:()=>true,
  reqQ:req, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:raw=>JSON.parse(raw), setInterval:()=>ints++, VER214:'525' },process.argv[2]);
C.S.blds=BL; C.S.day=4; C.S.animals=[];
C.S.ents=[{id:1,name:'Raul',prof:'lenhador',homeId:1,x:9,y:9},{id:5,name:'Ana',prof:'lenhador',homeId:1,x:11,y:12,state:'idle'},{id:6,name:'Beto',prof:'lenhador',homeId:2,x:21,y:12,state:'idle'},{id:7,name:'Lia',prof:'crianca',homeId:2,x:22,y:12,state:'idle'},{id:8,name:'Guarda',prof:'guarda',x:24,y:14,state:'idle'}];
C.S.ctrl=1; const U=C.window.__vila.u526;
ok('casas com quem dorme nelas',U.homes526().get(1).length===2&&U.homes526().get(2).length===2&&!U.homes526().has(3));
ok('quantos bichos a vila aguenta',U.maxPets526(12)===3&&U.maxPets526(1)===1);
C.Math=Object.create(Math); C.Math.random=()=>0.01; U.day526();
ok('famílias adotam (um por casa, nunca o jogador nem criança)',C.S.ents[1].pet&&C.S.ents[1].pet.v526&&C.S.ents[2].pet&&!C.S.ents[0].pet&&!C.S.ents[3].pet,C.S.ents.map(e=>e.pet));
ok('cachorro e gato com nome',C.S.ents[1].pet.k==='cao'&&C.S.ents[1].pet.n==='Totó'&&C.S.ents[2].pet.n==='Bidu');
const n0=U.pets526().length; U.day526(); ok('casa que já tem bicho não ganha outro',U.pets526().length===n0);
ok('filhotes nascem com chance (até 3 ninhadas)',(C.S.pup526||[]).length>=1&&C.S.pup526[0].n>=2,C.S.pup526);
C.Math.random=()=>0.99;
{ const p=C.S.ents[0]; const r=U.take526(p,C.S.pup526[0].h); ok('jogador adota um filhote',r&&p.pet&&p.pet.k==='cao'&&!p.pet.v526&&C.S.pup526[0].n>=1); ok('quem já tem bicho não leva outro',U.take526(p,1)==='Você já tem um bicho.'); }
{ const H=C.bldPanel(BL[1],{pet:null}); ok('casa mostra os bichos e os filhotes',/Bichos da casa/.test(H)&&/Filhotes de Totó/.test(H)&&/data-b="ad526:1"/.test(H)&&/<p>base<\/p>/.test(H)); }
C.role='guest'; C.bldAction('ad526:1',{}); C.role='solo'; ok('convidado pede para quem hospeda',JSON.stringify(req[0])==='["ad526",1]');
{ const g={id:9,name:'Visita',prof:'lenhador'}; C.S.ents.push(g); C.reqApply(['ad526',1],9); ok('quem hospeda entrega o filhote ao convidado',g.pet&&g.pet.k==='cao'); }
C.S.day=20; U.day526(); ok('filhote que ninguém levou vai para casa sem bicho ou some',!(C.S.pup526||[]).some(q=>q.d===4));
C.S.animals.push({id:50,kind:'slime',x:13,y:12}); C.S.ents[1].bk526=0; C.S.ents[1].state='idle';
U.bark526(); ok('bicho late quando monstro chega perto',(C.S.bk526||[]).length===1&&C.S.bk526[0].k==='cao');
ok('guarda vai até o monstro',C.S.ents[4].job&&C.S.ents[4].job.kind==='b526');
U.bark526(); ok('espera antes de latir de novo',(C.S.bk526||[]).length===1);
U.show526(); ok('o latido aparece na tela',draws.includes('txt:Au! Au!'));
C.arrive(C.S.ents[4]); ok('guarda chega e volta ao normal',C.S.ents[4].state==='idle'&&!C.S.ents[4].job);
C.S.ents[1].state='sleep'; draws.length=0; U.drawDoor526({save(){},restore(){},translate(){},scale(){},fillText(){},set fillStyle(v){},set font(v){}}); ok('à noite o bicho dorme na porta de casa',draws.includes('bicho:cao'));
ok('sincroniza com convidados e salva',C.META.includes('pup526')&&C.META.includes('bk526'));
{ C.S.pup526=[{h:1,k:'cao',n:2,d:20,m:'Totó'}]; const d=C.snapshot(); ok('save guarda os filhotes',d.pup526&&d.pup526[0].m==='Totó'); C.S.pup526=null; C.loadFrom(JSON.stringify({pup526:[{h:1,k:'cao',n:2,d:3,m:'Totó'},{h:'x'}]})); ok('save lido e limpo',C.S.pup526.length===1); }
ok('roda a cada segundo e meio',ints===1);
ok('versão',C.VER214==='526');
report('bichos dos moradores 526');
