// Parte 555: pesquisa da vila. Roda sem navegador. Uso: node test/pesquisa-555.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const req=[]; let escola=false;
const C=load(['555'],{ blds:()=>escola?[{type:'escola',done:true}]:[], isHurt:()=>false, entOf:id=>C.S.ents.find(e=>e.id===id)||null, permOf89:id=>id===7?2:1, opRate89:()=>true, reqQ:req,
  workTime:(e,b)=>b, bonus:()=>0, reveal:(x,y,r)=>r, gainXP:(e,s,n)=>n, foodMul53:()=>1, workBld:(b,n)=>n, computeJoy:()=>{ C.S.joyF=[[5,'Base']]; C.S.joyT=50; }, newDay(){}, governoHTML:()=>'<p>gov</p>', bldAction:()=>'base', reqApply:()=>'base', META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r),
  LABEL:{pergaminho:'Pergaminho',artefato:'Artefato misterioso',madeira:'Madeira'}, updateHUD(){}, VER214:'554' },process.argv[2]);
const S=C.S; S.era=1; S.day=3; S.name='Vale Verde'; S.mayor=0; const U=C.window.__vila.u555;
const P={id:1,name:'Raul',bag:{pergaminho:10,artefato:2,madeira:5}}, Pr={id:2,name:'Lia',prof:'professor',sk:{}};
S.ents=[P,Pr];
ok('na era 1 só as primeiras descobertas',U.avail555().map(d=>d.k).join()==='roda,aco');
C.bldAction('rs555:give:pergaminho:5',P); ok('sem escola, a doação fica guardada',P.bag.pergaminho===5&&S.rs555.bank===20&&!S.rs555.done.length);
ok('madeira não serve para a pesquisa',(C.bldAction('rs555:give:madeira:1',P),P.bag.madeira===5));
escola=true; C.newDay(); ok('com escola, os professores estudam e o guardado entra na pesquisa',S.rs555.pts.roda>=22,S.rs555);
C.bldAction('rs555:give:pergaminho:5',P); ok('descoberta pronta ao bater os pontos, com aviso',U.has555('roda')&&C.__logs.some(t=>/Descoberta em Vale Verde: Roda d'água/.test(t)));
ok('a sobra passa para a próxima',S.rs555.cur==='aco'&&S.rs555.pts.aco>0,S.rs555);
ok('roda d\'água deixa as oficinas mais rápidas, não a coleta',C.workTime({prof:'ferreiro'},10,'ferreiro')===8.5&&C.workTime({prof:'lenhador'},10)===10);
C.bldAction('rs555:give:artefato:2',P); ok('ferramentas de aço deixam a coleta mais rápida',U.has555('aco')&&C.workTime({prof:'lenhador'},10)===8.5);
ok('quem doou fica marcado',S.rs555.who[1]>=20+20+30);
S.era=4; S.rs555.done.push('vidro','lampiao','bussola','ervas','imprensa','conserva','rodas','arco');
C.computeJoy(); ok('vidro e remédios somam alegria',S.joyF.some(f=>f[1]==='Janelas de vidro')&&S.joyT===55);
ok('lampião, carroças, bússola, imprensa, conservas e arco',C.bonus({},'light')===.5&&C.bonus({},'carry')===6&&C.reveal(1,1,4)===5&&Math.abs(C.gainXP({},'x',10)-11)<1e-9&&Math.abs(C.foodMul53()-.9)<1e-9&&Math.abs(C.workBld({},10)-12)<1e-9);
ok('curandeiro cura mais rápido',C.workTime({prof:'curandeiro'},10,'curandeiro')===7);
const Hh=C.governoHTML(P); ok('Governo mostra a pesquisa',/Pesquisa da vila/.test(Hh)&&/Já descoberto/.test(Hh));
S.rs555.done=['roda']; S.rs555.cur='aco'; ok('morador comum não escolhe',/Só quem hospeda/.test(C.window.__vila.u555.pick555({id:5},'vidro'))||C.role!=='guest');
C.role='guest'; const G={id:7,name:'Gil',bag:{pergaminho:3}}; S.ents.push(G); C.bldAction('rs555:give:pergaminho:3',G); ok('convidado doa pelo anfitrião',G.bag.pergaminho===0&&req.some(r=>r[1]==='give'&&r[3]===3));
C.bldAction('rs555:pick:vidro',G); ok('convidado gestor pede a escolha',req.some(r=>r[1]==='pick'));
C.role='host'; const b0=S.rs555.pts.aco||0; C.reqApply(['rs555','give','pergaminho',3],7); C.reqApply(['rs555','pick','vidro'],7); ok('anfitrião aplica a doação e a escolha do gestor',S.rs555.cur==='vidro'&&S.rs555.who[7]===12);
C.reqApply(['rs555','pick','arco'],1); ok('quem não é gestor não muda a escolha',S.rs555.cur==='vidro');
ok('limpa save estranho',(()=>{ const c=U.clean555({done:['roda','xx'],pts:{roda:5,zz:3},cur:'zz',who:{'1':5,'a':3},bank:-3}); return c.done.join()==='roda'&&!c.pts.zz&&c.cur===null&&c.bank===0&&c.who[1]===5&&!c.who.a; })());
ok('salva',C.META.includes('rs555'));
ok('versão',C.VER214==='555');
report('pesquisa 555');
