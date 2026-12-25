// Partes 557 e 558: aldeia vizinha (aparece, cresce, negocia, pede ajuda, aliada ou rival). Roda sem navegador. Uso: node test/aldeia-557.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=112,H=112,N=W*H, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, G={DEEP:0,WATER:1,SAND:2,GRASS:3,PATH:4,MOUNT:5,SNOW:6}, O={NONE:0,TREE:1,ROCK:2,ORE:3,BUSH:4,BUSHE:5,STUMP:6,BLD:7,FLOWER:8,OAK:11,GOLD:12,CRYSTAL:13,CLAY:14,PINE:15,COPPER:16,TIN:17,COAL:18,MARBLE:19,MITHRIL:20,HERB:21}, req=[];
const C=load(['557','558'],{ W,H,N,idx,inb,G,O,T:16, bldAt:()=>null, walk:(x,y)=>inb(x,y), entOf:id=>C.S.ents.find(e=>e.id===id)||null, remoteCtrl:new Map(), opRate89:()=>true, reqQ:req, dirName:()=>'ao leste',
  LABEL:{peixe:'Peixe',peixe_grande:'Peixe grande',areia:'Areia',seda:'Seda',madeira:'Madeira',tabuas:'Tábuas',couro:'Couro',pao:'Pão',trigo:'Trigo',frutas:'Frutas',la:'Lã',mel:'Mel',ervas:'Ervas',ferramentas:'Ferramentas',barras:'Barras',pedra:'Pedra',minerio:'Minério',carvao:'Carvão',cobre:'Cobre',estanho:'Estanho',carne:'Carne',tecido:'Tecido'},
  VALUE:{peixe:1,madeira:.4,tabuas:1.2,trigo:.5,ferramentas:4,barras:5}, BD:{}, playerTarget:()=>null, doAction:()=>{ C.__base=1; }, bldPanel:()=>'base', bldAction:()=>'base', reqApply:()=>'base', newDay(){}, drawGraves(){}, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r),
  openSheet:(k,t,b)=>{ C.__open=[k,t,b]; }, sheetOpen:null, placing:null, monDie(){}, harvest:()=>({type:'madeira',n:1}), computeJoy:()=>{ C.S.joyF=[]; C.S.joyT=45; }, workBld:(b,n)=>n, places218:()=>[], mlabels289(){}, hour:()=>12, R(){}, shade111:c=>c, updateHUD(){}, VER214:'556' },process.argv[2]);
const S=C.S; S.ground=new Array(N).fill(G.GRASS); S.obj=new Array(N).fill(O.NONE); S.explored=new Uint8Array(N); S.center={x:56,y:56}; S.day=1; S.stock={moedas:0}; S.seed=7; S.ents=[]; S.ctrl=1;
for(let y=0;y<H;y++) for(let x=0;x<8;x++) S.ground[idx(x,y)]=G.WATER;
const U=C.window.__vila.u557, U8=C.window.__vila.u558;
C.newDay(); ok('antes do dia 3 não há vizinhos',!S.nb557);
S.day=3; C.newDay(); const a=S.nb557; ok('no dia 3 aparece a aldeia longe da vila, num lugar livre',a&&Math.hypot(a.x-56,a.y-56)>=24&&Math.hypot(a.x-56,a.y-56)<=42&&C.__logs.some(t=>/Gente nova na ilha/.test(t)),a);
ok('tem nome, chefe, o que vende e o que procura',a.n.length>3&&a.ch.length>3&&Object.keys(a.st).length>=3);
ok('cabanas bloqueiam a passagem',(()=>{ const [x,y]=U.huts557(a)[0]; return !C.walk(x,y)&&C.walk(a.x,a.y); })());
for(let d=4;d<=12;d++){ S.day=d; C.newDay(); } ok('cresce com o tempo',a.pop>6);
// negociar
const P={id:1,name:'Raul',x:a.x+1,y:a.y,bag:{moedas:100}}; S.ents.push(P); C.me=()=>P;
ok('perto da fogueira vira alvo da ação',(()=>{ const t=C.playerTarget(P); return t&&t.kind==='nb557'; })());
C.doAction(); ok('a ação abre a aldeia',C.__open&&C.__open[2].type==='nb557'&&C.bldPanel(C.__open[2],P).includes('Vendem'));
const D=U.NB557[a.k], sk=D.spec.find(k=>C.LABEL[k]), wk=D.want.find(k=>C.LABEL[k]); const s0=a.st[sk];
C.bldAction(`nb557:buy:${sk}:5`,P); ok('compra o que eles vendem',P.bag[sk]===5&&a.st[sk]===s0-5&&P.bag.moedas<100);
P.bag[wk]=10; const m0=P.bag.moedas; C.bldAction(`nb557:sell:${wk}:5`,P); ok('vende o que eles procuram e a relação sobe',P.bag[wk]===5&&P.bag.moedas>m0&&a.rel>0);
P.x=a.x+20; ok('longe não negocia',/Chegue perto/.test(U.trade557(P,'buy',sk,1))); P.x=a.x+1;
// convidado
C.role='guest'; const Gst={id:9,name:'Gil',x:a.x,y:a.y+1,bag:{moedas:50}}; S.ents.push(Gst); const st0=a.st[sk]; U.trade557(Gst,'buy',sk,2); ok('convidado negocia na hora e avisa quem hospeda',Gst.bag[sk]===2&&req.some(r=>r[0]==='nb557'));
C.role='host'; C.reqApply(req[req.length-1],9); ok('quem hospeda acerta o estoque da aldeia',a.st[sk]===st0-2);
// pedidos
a.x558={d:0}; Math.random=()=>0.9; S.day=20; U8.new558(); const q=a.x558.q; ok('a aldeia pede material que falta',q&&q.t==='bring'&&C.__logs.some(t=>/pede ajuda/.test(t)));
P.bag[q.k]=40; const r0=a.rel; C.bldAction(`nb558:give:${q.n}`,P); ok('entregar cumpre o pedido, manda presente ao armazém e aproxima',!a.x558.q&&a.rel>=r0+12&&S.stock.moedas>0&&C.__logs.some(t=>/agradece/.test(t)));
Math.random=()=>0.1; a.x558.d=0; U8.new558(); ok('ou pede para derrubar bichos perto',a.x558.q.t==='kill');
{ const nk=a.x558.q.n; for(let k=0;k<nk;k++) C.monDie({x:a.x+2,y:a.y+2},P); ok('bichos derrubados perto contam e cumprem',!a.x558.q); }
// rival
const rel1=a.rel; for(let k=0;k<200;k++){ S.obj[idx(a.x+3,a.y+6)]=O.TREE; C.harvest(a.x+3,a.y+6); } ok('tirar lenha perto afasta e eles reclamam',a.rel<rel1&&C.__logs.some(t=>/reclamou/.test(t)));
a.rel=-50; S.day=21; C.newDay(); ok('rivais param de negociar e a vila fica de mal',/não quer negociar/.test(U.trade557(P,'buy',sk,1))&&C.__logs.some(t=>/rival/.test(t))&&(C.computeJoy(),S.joyF.some(f=>/aldeia/.test(f[1]))));
a.rel=70; S.day=24; const before=JSON.stringify(S.stock); C.newDay(); ok('aliados mandam presente e ajudam nas obras',JSON.stringify(S.stock)!==before&&C.workBld({},10)>10);
S.explored[idx(a.x,a.y)]=1; ok('aparece nos lugares para ir',C.places218(P).some(l=>l.n===a.n));
ok('salva e limpa',C.META.includes('nb557')&&U.clean557({k:'zz'})===null&&U.clean557({k:'pesca',x:3,y:4,n:'<b>x',st:{peixe:5,'<':2},pop:999}).pop===40);
ok('versão',C.VER214==='558');
report('aldeia 557-558');
