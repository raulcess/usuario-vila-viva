// Partes 559 e 560: moldar o terreno (jogador e moradores). Roda sem navegador. Uso: node test/terreno-559.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=40,H=40,N=W*H, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, G={DEEP:0,WATER:1,SAND:2,GRASS:3,PATH:4,MOUNT:5,SNOW:6}, O={NONE:0,TREE:1,ROCK:2,STUMP:6,FLOWER:8,CAVE:23}, req=[], ints=[];
function bfs(sx,sy,goal){ const seen=new Set([idx(sx,sy)]), q=[[sx,sy,[]]]; while(q.length){ const [x,y,p]=q.shift(); const g=goal(x,y); if(g&&(x!==sx||y!==sy)) return {path:p,target:g}; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, j=idx(nx,ny); if(!inb(nx,ny)||seen.has(j)) continue; seen.add(j); q.push([nx,ny,p.concat([[nx,ny]])]); } } return null; }
const C=load(['559','560'],{ W,H,N,idx,inb,G,O,T:16, bldAt:(x,y)=>x===30&&y===30?{}:null, entOf:id=>C.S.ents.find(e=>e.id===id)||null, remoteCtrl:new Map(), opRate89:()=>true, permOf89:()=>1, reqQ:req, PROF:{construtor:{},lenhador:{}}, isHurt:()=>false,
  has:(b,c)=>Object.entries(c).every(([k,n])=>(b[k]|0)>=n), pay:(b,c)=>{ for(const k in c) b[k]-=c[k]; }, redrawArea(){}, gainXP(){}, updateHUD(){}, playerTarget:()=>null, doAction:()=>{ C.__base=1; }, openSheet(){}, closeSheet(){}, renderSheet(){}, bldAction:()=>'base', reqApply:()=>'base', newDay(){},
  signHTML100:()=>'<p>placas</p>', META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r), sheetOpen:null, placing:null, arrive:e=>{ e.__arr=1; }, adjacent:(e,x,y)=>Math.abs(e.x-x)+Math.abs(e.y-y)===1, faceTo(){}, release(){}, setPath:(e,r,j)=>{ e.job=j; e.state='go'; e.path=r.path; }, bfs, nbGoal:f=>(x,y)=>{ for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) if(f(x+dx,y+dy)) return {x:x+dx,y:y+dy}; return null; },
  night51:()=>false, drawGraves(){}, R(){}, setInterval:f=>ints.push(f), VER214:'558' },process.argv[2]);
const S=C.S; S.ground=new Array(N).fill(G.GRASS); S.obj=new Array(N).fill(O.NONE); S.amt=new Array(N).fill(0); S.explored=new Uint8Array(N).fill(1); S.day=5; S.ents=[]; S.stock={pedra:100}; C.performance={now:()=>C.__now}; C.__now=10000;
for(let y=0;y<H;y++) for(let x=0;x<10;x++) S.ground[idx(x,y)]=G.WATER; for(let y=0;y<H;y++) for(let x=30;x<40;x++) S.ground[idx(x,y)]=G.MOUNT;
const U=C.window.__vila.u559, U6=C.window.__vila.u560;
const P={id:1,name:'Raul',x:10,y:5,face:[-1,0],bag:{pedra:8}}; S.ents.push(P); C.me=()=>P;
ok('obras aparecem em Cercas e caminhos',/Obras de terreno/.test(C.signHTML100(P))&&/Aterrar/.test(C.signHTML100(P)));
C.bldAction('tm559:aterrar',P); ok('escolher a obra liga o modo e a ação mostra o rótulo',U.tm()&&U.tm().k==='aterrar'&&C.playerTarget(P).label==='Aterrar (4 pedras)');
C.doAction(); ok('aterrar: água rasa vira areia e gasta 4 pedras',S.ground[idx(9,5)]===G.SAND&&P.bag.pedra===4&&!C.__base);
C.doAction(); ok('espera um instante entre obras',S.ground[idx(8,5)]===G.WATER);
C.__now+=1000; P.x=9; C.doAction(); ok('água longe da terra não aterra (só encostada)',S.ground[idx(8,5)]===G.SAND);
C.__now+=1000; P.x=8; C.doAction(); ok('sem pedras não aterra',S.ground[idx(7,5)]===G.WATER);
C.bldAction('tm559:canal',P); P.x=15; P.y=15; P.face=[1,0]; C.__now+=1000; C.doAction(); ok('cavar canal: chão vira água e sai areia ou argila',S.ground[idx(16,15)]===G.WATER&&((P.bag.areia|0)+(P.bag.argila|0))===1);
C.bldAction('tm559:morro',P); P.x=29; P.y=10; P.face=[1,0]; C.__now+=2000; C.doAction(); ok('desmontar morro: borda vira chão e sai pedra',S.ground[idx(30,10)]===G.GRASS&&P.bag.pedra===3);
C.__now+=2000; P.x=29; P.y=29; C.doAction(); ok('prédio protege',S.ground[idx(30,29)]===G.GRASS||!C.bldAt(30,29));
C.bldAction('tm559:muda',P); P.x=20; P.y=20; P.face=[0,1]; C.__now+=2000; C.doAction(); ok('plantar muda',S.obj[idx(20,21)]===O.STUMP&&S.tr559[idx(20,21)]===5);
S.day=7; C.newDay(); ok('a muda vira árvore em 2 dias e o dia fica no diário',S.obj[idx(20,21)]===O.TREE&&C.__logs.some(t=>/mexeu no terreno/.test(t))&&C.__logs.some(t=>/virou árvore/.test(t)));
S.obj[idx(25,25)]=O.CAVE; ok('perto de caverna não mexe',!!U.can559('canal',25,26));
C.openSheet('mochila'); ok('abrir outro menu sai do modo',!U.tm());
// convidado
C.role='guest'; const Gst={id:9,name:'Gil',x:20,y:10,face:[0,1],bag:{}}; S.ents.push(Gst); C.me=()=>Gst; U.set({k:'canal'}); C.__now+=2000; C.doAction(); ok('convidado pede a obra a quem hospeda',req.some(r=>r[0]==='tm559'&&r[1]==='canal'));
C.role='host'; C.reqApply(req[req.length-1],9); ok('quem hospeda faz a obra do convidado',S.ground[idx(20,11)]===G.WATER);
C.reqApply(['tm559','canal',2,2],9); ok('longe de quem pediu não faz',S.ground[idx(2,2)]===G.WATER&&S.ground[idx(2,3)]===G.WATER);
// moradores fazem as marcas
C.me=()=>P; U.set({k:'aterrar'}); U6.mode(true); P.x=10; P.y=12; P.face=[-1,0]; S.ground[idx(10,12)]=G.GRASS; C.__now+=2000; C.doAction(); ok('com Marcar ligado, a ação marca em vez de fazer',S.tk560[idx(9,12)]==='aterrar'&&S.ground[idx(9,12)]===G.WATER);
const B={id:3,name:'Zé',prof:'construtor',x:12,y:12,state:'idle',carry:{n:0}}; S.ents.push(B); ints.forEach(f=>f()); ok('construtor pega a marca',B.job&&B.job.kind==='tk560');
P.x=20; P.y=30; B.x=10; B.y=12; const p0=S.stock.pedra; C.arrive(B); ok('faz a obra com pedra do armazém e a marca some',S.ground[idx(9,12)]===G.SAND&&S.stock.pedra===p0-4&&!S.tk560[idx(9,12)]);
ok('salva e limpa',C.META.includes('tk560')&&C.META.includes('tr559')&&JSON.stringify(U6.clean560({'5':'aterrar','x':'canal','7':'bomba'}))==='{"5":"aterrar"}');
ok('versão',C.VER214==='560');
report('terreno 559-560');
