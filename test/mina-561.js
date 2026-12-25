// Partes 561 e 562: mina da vila (abre, cava, produz, veios ricos, vagoneta, frente de escavação). Roda sem navegador. Uso: node test/mina-561.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=40,H=40,N=W*H, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, G={DEEP:0,WATER:1,SAND:2,GRASS:3,PATH:4,MOUNT:5,SNOW:6}, O={NONE:0,TREE:1,ROCK:2,ORE:3,GOLD:12,CRYSTAL:13,COPPER:16,TIN:17,COAL:18,MARBLE:19,MITHRIL:20,CAVE:23}, req=[];
function mkF(){ const w=20,h=12,t=new Uint8Array(w*h); for(let y=2;y<10;y++) for(let x=2;x<18;x++) t[y*w+x]=1; return {w,h,t,obj:new Map(),mon:[{id:1,kind:'slime'},{id:2,kind:'aranha'},{id:3,kind:'golem',boss:1}],boss:'golem',sx:3,sy:3}; }
const C=load(['561','562'],{ W,H,N,idx,inb,G,O,T:16, bldAt:()=>null, entOf:id=>C.S.ents.find(e=>e.id===id)||null, remoteCtrl:new Map(), opRate89:()=>true, reqQ:req, PROF:{mineiro:{},pedreiro:{},lenhador:{}}, isHurt:()=>false, pop:()=>C.S.ents.length, redrawArea(){}, dirName:()=>'ao norte',
  LABEL:{minerio:'Minério',pedra:'Pedra',carvao:'Carvão',ouro:'Ouro',cristal:'Cristal',mithril:'Mithril',cobre:'Cobre',estanho:'Estanho'}, VALUE:{minerio:2,pedra:.5,carvao:.8,ouro:5}, caveInfo:(x,y)=>({x,y,t:1,n:'Gruta',floors:3,key:'g'}), dgGen:()=>mkF(), newDay(){}, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r),
  DG:null, dgUpdate(){}, dgTarget:()=>null, dgAction:()=>{ C.__base=1; }, dgRender(){}, governoHTML:()=>'', reqApply:()=>'base', toast:m=>{ C.__t=m; }, floatText(){}, updateHUD(){}, gainXP(){}, VER214:'560' },process.argv[2]);
const S=C.S; S.ground=new Array(N).fill(G.GRASS); S.obj=new Array(N).fill(O.NONE); S.amt=new Array(N).fill(0); S.center={x:20,y:25}; S.era=1; S.day=4; S.stock={tabuas:0}; C.performance={now:()=>C.__now}; C.__now=5000;
for(let y=0;y<12;y++) for(let x=0;x<W;x++) S.ground[idx(x,y)]=G.MOUNT;
S.ents=[]; for(let k=0;k<12;k++) S.ents.push({id:10+k,name:'M'+k,prof:k<3?'mineiro':k<4?'pedreiro':'lenhador',sk:{}});
const U=C.window.__vila.u561, U2=C.window.__vila.u562;
C.newDay(); ok('vila pequena não tem mina',!S.mn561);
S.era=2; C.newDay(); const m=S.mn561; ok('no Vila com 12 moradores abre a mina na borda da serra mais perto',m&&S.obj[idx(m.x,m.y)]===O.CAVE&&S.ground[idx(m.x,m.y)]===G.MOUNT&&m.y===11&&C.__logs.some(t=>/abriu a mina/.test(t)));
ok('a entrada vira a Mina da vila',C.caveInfo(m.x,m.y).n==='Mina da vila'&&C.caveInfo(m.x,m.y).floors===1&&C.caveInfo(3,3).n==='Gruta');
S.day=5; C.newDay(); ok('mineiros e pedreiros trazem minério e pedra todo dia',S.stock.minerio>=8&&S.stock.pedra>=8&&m.last.minerio===8);
for(let d=6;d<12;d++){ S.day=d; C.newDay(); } ok('sem tábuas não escora o próximo andar e avisa',m.dep===1&&C.__logs.some(t=>/precisa de 10 tábuas/.test(t)));
S.stock.tabuas=50; S.day=12; C.newDay(); ok('com tábuas a mina desce um andar',m.dep===2&&S.stock.tabuas===40&&C.__logs.some(t=>/chegou ao andar 2/.test(t)));
ok('mais fundo traz carvão, ouro, cristal e mithril',(()=>{ const r=()=>0; const a=U.yield561(1,r), b=U.yield561(11,r); return !a.carvao&&!a.ouro&&b.carvao&&b.ouro&&b.cristal&&b.mithril; })());
// andar da mina
const ci=C.caveInfo(m.x,m.y), F=C.dgGen(ci,1); ok('andar da mina: sem chefe, quase sem bichos, com tochas e veios',!F.boss&&F.mon.length<=1&&[...F.obj.values()].some(o=>o.k==='torch')&&[...F.obj.values()].filter(o=>o.k==='ore').length>=8);
m.dep=11; const F2=C.dgGen(C.caveInfo(m.x,m.y),11); ok('no fundo aparecem veios de ouro, cristal ou mithril',[...F2.obj.values()].some(o=>o.k==='ore'&&[O.GOLD,O.CRYSTAL,O.MITHRIL].includes(o.o))); m.dep=2;
// vagoneta e frente
const P={id:1,name:'Raul',x:5,y:5,bag:{minerio:10,ouro:2,moedas:0},sk:{},fame:0}; S.ents.push(P); C.me=()=>P;
C.DG=Object.assign(mkF(),{ci:C.caveInfo(m.x,m.y),floor:1,px:3,py:3,face:[1,0],seen:new Uint8Array(240).fill(1)}); C.dgUpdate(P,.1);
ok('no primeiro andar aparece a vagoneta',[...C.DG.obj.values()].some(o=>o.k==='cart562'));
const cart=[...C.DG.obj.entries()].find(([i,o])=>o.k==='cart562')[0]; C.DG.px=cart%20-1; C.DG.py=(cart/20)|0; C.DG.face=[1,0]; const st=S.stock.minerio;
ok('a vagoneta vira alvo',C.dgTarget(P).k==='cart562'); C.dgAction(P); ok('leva o minério para o armazém e a vila paga um pouco',S.stock.minerio===st+10&&P.bag.minerio===0&&P.bag.moedas>0&&/vagoneta levou 12/.test(C.__t));
C.DG.floor=2; C.DG.ci=C.caveInfo(m.x,m.y); C.DG.mk562=null; C.dgUpdate(P,.1); ok('no andar mais fundo aparece a frente de escavação',[...C.DG.obj.values()].some(o=>o.k==='dig562'));
const dg=[...C.DG.obj.entries()].find(([i,o])=>o.k==='dig562')[0]; C.DG.px=dg%20-1; C.DG.py=(dg/20)|0; C.DG.face=[1,0]; const p0=m.prog; C.dgAction(P); ok('cavar na frente ajuda o próximo andar',m.prog>p0&&P.bag.pedra===1);
C.dgAction(P); ok('um golpe de cada vez',P.bag.pedra===1); C.__now+=2000;
ok('Governo mostra a mina',/Mina da vila/.test(C.governoHTML(P))&&/andares/.test(C.governoHTML(P)));
C.role='guest'; P.bag.carvao=4; C.DG.floor=1; C.DG.mk562=null; C.DG.obj.forEach((o,i)=>{ if(o.k==='cart562') C.DG.obj.delete(i); }); C.dgUpdate(P,.1); const c2=[...C.DG.obj.entries()].find(([i,o])=>o.k==='cart562')[0]; C.DG.px=c2%20-1; C.DG.py=(c2/20)|0; C.dgAction(P);
ok('convidado manda pela vagoneta e quem hospeda põe no armazém',req.some(r=>r[0]==='mn562'&&r[1]==='cart'&&r[2].carvao===4)); C.role='host'; const cv=S.stock.carvao||0; S.ents.push({id:9,name:'Gil'}); C.reqApply(req[req.length-1],9); ok('',S.stock.carvao===cv+4);
ok('salva e limpa',C.META.includes('mn561')&&U.clean561({x:3,y:4,dep:99,last:{'<':3,ouro:2}}).dep===12&&!('<' in U.clean561({x:1,y:1,last:{'<':3}}).last));
ok('versão',C.VER214==='562');
report('mina 561-562');
