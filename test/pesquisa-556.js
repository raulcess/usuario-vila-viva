// Parte 556: grandes descobertas, títulos e Gazeta. Roda sem navegador. Uso: node test/pesquisa-556.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const ints=[];
const C=load(['555','556'],{ blds:()=>[{type:'escola',done:true}], isHurt:()=>false, entOf:id=>C.S.ents.find(e=>e.id===id)||null, permOf89:()=>2, opRate89:()=>true, reqQ:[],
  workTime:(e,b)=>b, bonus:()=>0, reveal:(x,y,r)=>r, gainXP:(e,s,n)=>n, foodMul53:()=>1, workBld:(b,n)=>n, computeJoy:()=>{ C.S.joyF=[]; C.S.joyT=45; }, newDay(){}, governoHTML:()=>'', bldAction:()=>'base', reqApply:()=>'base', META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r),
  LABEL:{artefato:'Artefato'}, updateHUD(){}, titleAdd81:(e,k,t)=>{ e.tt=[{k,t}]; }, jnCat171:()=>'outro', setInterval:f=>ints.push(f), VER214:'555' },process.argv[2]);
const S=C.S; S.era=7; S.day=9; S.t=9.5; S.name='Vale'; const U=C.window.__vila.u555;
const P={id:1,name:'Raul',bag:{artefato:20}}, F={id:2,name:'Ana',fem:1,bag:{artefato:20}}, Hu={id:3,name:'Zé',hurt:10.5};
S.ents=[P,F,Hu]; S.rs555={done:['roda','aco','vidro','lampiao','bussola','ervas','imprensa','conserva','rodas','arco']};
ok('nas eras de cidade abrem as grandes descobertas',U.avail555().map(d=>d.k).join()==='luneta,altoforno,oficios,saude,irriga');
C.bldAction('rs555:give:artefato:5',P); ok('quem doou 60 pontos vira Estudioso',P.tt&&P.tt[0].t==='Estudioso');
C.bldAction('rs555:give:artefato:14',F); ok('com 200, Sábia',F.tt&&F.tt[0].t==='Sábia');
S.rs555.done.push('luneta','altoforno','oficios','saude','irriga');
ok('luneta, alto-forno, escola de ofícios e irrigação',C.bonus({},'sight')===1&&Math.abs(C.workTime({prof:'ferreiro'},10,'ferreiro')-10*.85*.85)<1e-9&&Math.abs(C.gainXP({},'x',10)-12.1)<1e-9&&Math.abs(C.foodMul53()-.81)<1e-9);
C.computeJoy(); ok('casa de saúde soma alegria',S.joyF.some(f=>f[1]==='Casa de saúde'));
ints.forEach(f=>f()); ok('ferido se recupera na metade do tempo',Math.abs(Hu.hurt-10)<1e-9);
ok('Governo mostra quem mais ajudou',/Quem mais ajudou/.test(C.html555(P))&&/Ana/.test(C.html555(P)));
ok('descoberta entra na Gazeta como conquista',C.jnCat171('Descoberta em Vale: Luneta!')==='conq');
ok('versão',C.VER214==='556');
report('pesquisa 556');
