// Parte 530: bairros com nome. Roda sem navegador. Uso: node test/bairros-530.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=80,H=80, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, G={DEEP:0,WATER:1,SAND:2,GRASS:3,PATH:4,MOUNT:5}, O={NONE:0,TREE:1,PINE:2};
const B=[{id:1,type:'casa',done:true,x:50,y:20,w:2,h:2},{id:2,type:'casa',done:true,x:53,y:20,w:2,h:2},{id:3,type:'casa',done:true,x:50,y:24,w:2,h:2},{id:4,type:'poco',done:true,x:20,y:22,w:1,h:1},{id:5,type:'deposito',done:true,x:20,y:60,w:2,h:2},{id:6,type:'casa',done:true,x:21,y:19,w:2,h:2}];
const req=[], jobs=[]; let ints=0;
const C=load(['530'],{ W,H,idx,inb,G,O,T:16, blds:()=>B, bldAt:()=>null, walk:()=>true, esc:x=>String(x), permOf89:()=>1, entOf:id=>C.S.ents.find(e=>e.id===id), opRate89:()=>true, reqQ:req, $:id=>id.startsWith('bn530_')?{value:'Vila das Rosas'}:null,
  put525:()=>true, canPay525:()=>true, cost525:()=>({}), free525:()=>true, worker525:()=>C.S.ents[1], bfs:()=>({path:[[1,1]]}), nbGoal:f=>f, release(){}, setPath:(e,r,j)=>{ e.job=j; jobs.push(j); }, night51:()=>false, lobby:false,
  governoHTML:()=>'<p>gov</p>', bldAction:()=>'base', reqApply:()=>'base', drawGraves(){}, mlabels289(){ C.__m=(C.__m||0)+1; }, MAPG145:null, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:raw=>JSON.parse(raw), setInterval:()=>ints++, renderSheet(){}, VER214:'529' },process.argv[2]);
C.S.ground=new Array(W*H).fill(3); C.S.obj=new Array(W*H).fill(0); C.S.center={x:22,y:22}; C.S.zn448=[{x:51,y:22,k:'casas'}]; C.S.dec136={}; C.S.blds={}; B.forEach(b=>C.S.blds[b.id]=b);
C.S.ents=[{id:1,name:'Raul',homeId:6},{id:7,name:'Ana',homeId:1},{id:8,name:'Beto',homeId:2},{id:9,name:'Lia',homeId:3}]; C.S.ctrl=1;
const U=C.window.__vila.u530;
const L=U.list530raw(); ok('centro, área de casas e depósito viram bairros',L.length===3&&L[0].n==='Centro'&&L[1].key==='z:51,22'&&L[2].key==='d:5',L);
ok('cada bairro tem cor e nome',L.every(b=>b.col&&b.n&&b.n.length>2)&&L[1].n!==L[2].n);
for(let i=0;i<W*H;i++) if(i%W<30&&Math.floor(i/W)>55) C.S.ground[i]=1; ok('perto da água vira Beira-Rio',/Beira-Rio/.test(U.list530raw()[2].n));
const ST=U.stats530(L); ok('conta casas e moradores de cada bairro',ST['z:51,22'].casas===3&&ST['z:51,22'].gente===3&&ST.c.gente===1&&ST.c.poco===1);
ok('diz o que falta',U.lack530(ST['z:51,22']).some(t=>/poço/.test(t))&&U.lack530(ST['z:51,22']).some(t=>/pracinha/.test(t)));
ok('prédio pertence ao bairro mais perto',U.of530(50,21,L).key==='z:51,22'&&U.of530(70,70,L)===null);
ok('nome personalizado e limpo',U.rename530('z:51,22','  Rua <b>Nova</b> http://x.y ')==='Rua bNova/b'&&U.list530raw()[1].n==='Rua bNova/b');
ok('nome vazio volta ao automático',U.rename530('z:51,22','')===''&&U.list530raw()[1].n!=='Rua bNova/b');
{ const H2=C.governoHTML({id:1,name:'Raul'}); ok('governo mostra bairros e renomear',/Bairros/.test(H2)&&/data-b="bn530:1"/.test(H2)&&/moradores/.test(H2)); }
C.bldAction('bn530:1',{id:1,name:'Raul'}); ok('quem hospeda renomeia',U.list530raw()[1].n==='Vila das Rosas'&&C.__logs.some(t=>/Vila das Rosas/.test(t)));
C.role='guest'; C.bldAction('bn530:2',{id:7,name:'Ana'}); ok('convidado comum não renomeia',req.length===0); C.permOf89=()=>2; C.bldAction('bn530:2',{id:7,name:'Ana'}); C.role='solo'; ok('gestor convidado pede ao anfitrião',req.length===1&&req[0][0]==='bn530'&&req[0][1]==='d:5');
C.reqApply(['bn530','d:5','Largo Azul'],7); ok('anfitrião aplica',U.list530raw()[2].n==='Largo Azul');
U.tick530(); ok('a vila faz a pracinha do bairro com 3 casas',jobs.length===1&&jobs[0].kind==='b525'&&Math.abs(jobs[0].x-51)<=4);
ok('mapa ganha nomes e cores dos bairros',(()=>{ C.mlabels289(); return C.__m===1; })());
ok('sincroniza e salva',C.META.includes('bn530')&&(()=>{ const d=C.snapshot(); C.S.bn530=null; C.loadFrom(JSON.stringify({bn530:{'z:51,22':'X','lixo':'Y'}})); return d.bn530&&C.S.bn530['z:51,22']==='X'&&!C.S.bn530.lixo; })());
ok('versão',C.VER214==='530');
report('bairros 530');
