// Parte 563: água e saúde da cidade. Roda sem navegador. Uso: node test/agua-563.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=60,H=60,N=W*H, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, G={WATER:1,SAND:2,GRASS:3}, req=[]; let B=[], nb=100;
const C=load(['563'],{ W,H,N,idx,inb,G,T:16, blds:()=>B, BD:{poco:{cost:{madeira:4,pedra:12}}}, fits:(x,y)=>inb(x,y)&&!B.some(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h), addBld:(t,x,y,d,o)=>{ const b={id:nb++,type:t,x,y,w:1,h:1,done:d,owner:o}; B.push(b); return b; },
  has:(s,c)=>Object.entries(c).every(([k,n])=>(s[k]|0)>=n), pay:(s,c)=>{ for(const k in c) s[k]-=c[k]; }, entOf:id=>C.S.ents.find(e=>e.id===id)||null, remoteCtrl:new Map(), permOf89:()=>1, opRate89:()=>true, reqQ:req, PROF:{lenhador:{},crianca:{child:true}}, release(){},
  pop:()=>C.S.ents.length, LABEL:{pedra:'Pedra',tijolo:'Tijolo',pedra_lapidada:'Pedra lapidada'}, newDay(){}, computeJoy:()=>{ C.S.joyF=[]; C.S.joyT=45; }, governoHTML:()=>'', bldAction:()=>'base', reqApply:()=>'base', drawGraves(){}, R(){}, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r), renderSheet(){}, VER214:'562' },process.argv[2]);
const S=C.S; S.ground=new Array(N).fill(G.GRASS); S.explored=new Uint8Array(N).fill(1); S.day=5; S.stock={madeira:50,pedra:200,tijolo:100,pedra_lapidada:30}; S.mayor=0;
B=[{id:1,type:'casa',x:10,y:10,w:2,h:2,done:true},{id:2,type:'casa',x:40,y:40,w:2,h:2,done:true},{id:3,type:'casa',x:44,y:40,w:2,h:2,done:true},{id:4,type:'poco',x:13,y:10,w:1,h:1,done:true},{id:5,type:'casa',x:20,y:50,w:2,h:2,done:true}];
for(let x=0;x<W;x++) S.ground[idx(x,54)]=G.WATER;
const U=C.window.__vila.u563;
const cv=U.cover563(); ok('casa perto do poço tem água, perto do rio também, longe de tudo não',cv.get(1)===true&&cv.get(5)===true&&cv.get(2)===false&&cv.get(3)===false);
S.ents=[]; for(let k=0;k<10;k++) S.ents.push({id:100+k,name:'M'+k,prof:'lenhador',homeId:k<5?2:1}); Math.random=()=>0.01;
C.newDay(); ok('quem mora em casa sem água adoece mais',S.ents.filter(e=>e.homeId===2&&e.sick).length===5&&!S.ents.some(e=>e.homeId===1&&e.sick)&&C.__logs.some(t=>/falta de água/.test(t)));
ok('a vila abre um poço perto das casas sem água',B.some(b=>b.type==='poco'&&!b.done)&&C.__logs.some(t=>/começou um poço/.test(t)));
C.computeJoy(); ok('casas sem água pesam na alegria',S.joyF.some(f=>f[1]==='Casas sem água'&&f[0]<0));
B.find(b=>b.type==='poco'&&!b.done).done=true; S.day=6; C.newDay(); C.computeJoy(); ok('com água em todas as casas a alegria sobe',U.stats563().dry===0&&S.joyF.some(f=>f[1]==='Água em todas as casas'));
ok('e quem está doente melhora antes',S.ents.filter(e=>e.sick).every(e=>e.sick<=S.day+2));
for(let k=0;k<20;k++) S.ents.push({id:200+k,name:'N'+k,prof:'lenhador',homeId:1}); ok('cidade com mais de 20 moradores precisa de esgoto',U.dirty563());
C.computeJoy(); ok('sujeira pesa na alegria',S.joyF.some(f=>f[1]==='Sujeira na cidade'));
C.role='guest'; const H2=C.governoHTML({id:1}); C.role='host'; ok('Governo mostra água e esgoto (sem botão para quem não decide)',/Água: /.test(H2)&&/Esgoto: nenhum/.test(H2)&&!/ag563:esg/.test(H2));
C.bldAction('ag563:esg',{id:1,name:'Raul'}); ok('quem hospeda manda fazer o esgoto com o armazém',S.ag563.esg===1&&S.stock.pedra===200-12-60&&!U.dirty563());
C.role='guest'; C.bldAction('ag563:esg',{id:7,name:'Gil'}); ok('convidado comum não decide',!req.length); C.permOf89=()=>2; C.bldAction('ag563:esg',{id:7,name:'Gil'}); ok('gestor convidado pede',req.length===1); C.role='host';
S.ents.push({id:7,name:'Gil',prof:'lenhador'}); C.reqApply(req[0],7); ok('quem hospeda faz a segunda etapa',S.ag563.esg===2);
B.push({id:9,type:'casa',x:30,y:20,w:2,h:2,done:true}); S.day=7; ok('com o Arco de pedra o poço vira aqueduto e alcança mais',(()=>{ C.has555=k=>k==='arco'; B.push({id:10,type:'poco',x:40,y:20,w:1,h:1,done:true}); const a=U.cover563().get(9); return a===true; })());
ok('salva',C.META.includes('ag563')&&U.clean563({esg:9,sk:5}).esg===2);
ok('versão',C.VER214==='563');
report('água 563');
