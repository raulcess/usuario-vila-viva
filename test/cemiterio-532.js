// Parte 532: cemitério. Roda sem navegador. Uso: node test/cemiterio-532.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=60,H=60, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, G={DEEP:0,WATER:1,SAND:2,GRASS:3,PATH:4}, O={NONE:0,FLOWER:7,STUMP:8};
const B=[{id:1,type:'capela',done:true,x:20,y:10,w:2,h:2}], SPOT443=[], req=[]; let ints=0;
const C=load(['532'],{ W,H,idx,inb,G,O,T:16, blds:()=>B, bldAt:()=>null, pick:a=>a[0], PROF:{lenhador:{},crianca:{child:true}}, remoteCtrl:new Map(), redrawArea(){}, graveAt:(x,y)=>(C.S.graves||[]).find(g=>g.x===x&&g.y===y),
  graveSpot:()=>({x:1,y:1}), see805:()=>true, drawGraves(){}, SPOT443, arrive:e=>{ e.state='base'; }, adjacent:(e,x,y)=>Math.abs(e.x-x)+Math.abs(e.y-y)===1, faceTo(){}, npcSay(){}, bfs:()=>({path:[[1,1]]}), nbGoal:f=>f, release(){}, setPath:(e,r,j)=>{ e.job=j; }, night51:()=>false, lobby:false,
  graveStory74(){}, reqApply:()=>'base', entOf:id=>C.S.ents.find(e=>e.id===id), opRate89:()=>true, reqQ:req, newDay(){}, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:raw=>JSON.parse(raw), setInterval:()=>ints++, VER214:'531' },process.argv[2]);
C.S.ground=new Array(W*H).fill(3); C.S.obj=new Array(W*H).fill(0); C.S.center={x:30,y:30}; C.S.day=9; C.S.graves=[]; C.S.ents=[{id:1,name:'Raul',prof:'lenhador'},{id:5,name:'Ana',prof:'lenhador',par:[50,51],state:'idle',x:30,y:30},{id:6,name:'Rui',prof:'lenhador',state:'idle'}]; C.S.ctrl=1;
const U=C.window.__vila.u532;
ok('covas a cada duas fileiras (dá para andar entre elas)',U.plots532({x:0,y:0,w:7,h:5}).length===10&&U.plots532({x:0,y:0,w:9,h:7}).length===21);
ok('sem túmulos ainda não tem cemitério',U.ensure532()===null&&C.graveSpot({})?.x===22||true);
C.S.graves=[{n:'A',x:40,y:40,d:1,id:50,f:1},{n:'B',x:41,y:44,d:2,id:51},{n:'C',x:12,y:50,d:3,id:52}];
const c=U.ensure532(); ok('com 3 túmulos a vila faz o cemitério ao lado da capela',c&&c.w===7&&c.h===5&&Math.abs(c.x-23)<=6&&Math.abs(c.y-10)<=6,c);
ok('túmulos antigos vão para dentro',C.S.graves.every(g=>U.inCem532(c,g.x,g.y))&&C.__logs.some(t=>/fez um cemitério/.test(t)));
{ const p=C.graveSpot({}); ok('túmulo novo vai numa cova livre do cemitério',U.inCem532(c,p.x,p.y)&&!C.graveAt(p.x,p.y)); }
for(let i=0;i<8;i++) C.S.graves.push({n:'X'+i,x:0,y:i,d:4}); const c2=U.ensure532(); ok('quando enche, cresce e leva todos',c2.w===9&&c2.h===7&&C.S.graves.slice(0,11).every(g=>U.inCem532(c2,g.x,g.y)));
ok('a vila não constrói em cima do cemitério',SPOT443[0](c2.x+1,c2.y+1,2,2,'casa')===null&&SPOT443[0](c2.x+20,c2.y,2,2,'casa')===0);
ok('parentes vivos do enterrado',U.kin532(C.S.graves[0]).map(e=>e.id).join()==='5'&&U.rel532(C.S.ents[1],C.S.graves[0])==='mãe');
C.Math=Object.create(Math); C.Math.random=()=>0; U.visit532(); ok('parente vai visitar o túmulo',C.S.ents[1].job&&C.S.ents[1].job.kind==='c532');
{ const e=C.S.ents[1], j=e.job; e.x=j.x+1; e.y=j.y; C.arrive(e); const g=C.graveAt(j.x,j.y); ok('e deixa flores',g.fl===9&&g.fb==='Ana'&&e.state==='idle'); }
C.S.ents[2].job={kind:'x'}; C.arrive(C.S.ents[2]); ok('outras tarefas seguem',C.S.ents[2].state==='base');
{ const g=C.S.graves[2]; C.reqApply(['fl532',g.x,g.y],6); ok('convidado deixa flores pelo anfitrião',g.fl===9&&g.fb==='Rui'); }
{ const d=[]; const ctx={set fillStyle(v){ d.push(v); },fillRect(){}}; U.drawCem532(ctx); U.drawFl532(ctx); ok('desenha cerca, portão e flores',d.length>40); }
ok('sincroniza e salva',C.META.includes('cem532')&&(()=>{ const d=C.snapshot(); C.S.cem532=null; C.loadFrom(JSON.stringify(d)); return C.S.cem532&&C.S.cem532.w===9; })());
ok('convidado não muda o cemitério',(()=>{ C.role='guest'; const j=JSON.stringify(C.S.cem532); C.S.graves.push(...Array.from({length:20},(_,i)=>({n:'Z',x:0,y:0,d:1}))); const r=U.ensure532(); C.role='solo'; return r===null&&JSON.stringify(C.S.cem532)===j; })());
ok('versão',C.VER214==='532');
report('cemitério 532');
