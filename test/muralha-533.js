// Parte 533: muralha e portões. Roda sem navegador. Uso: node test/muralha-533.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=60,H=60,N=W*H, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, G={DEEP:0,WATER:1,SAND:2,GRASS:3,PATH:4}, O={NONE:0,FLOWER:7,STUMP:8,TREE:1};
const B=[{id:1,type:'casa',done:true,x:25,y:25,w:2,h:2},{id:2,type:'armazem',done:true,x:32,y:30,w:2,h:2}], SPOT443=[], req=[]; let hr=12, popN=25, ints=0;
// bfs simples sobre walk (o que o jogo usa para andar)
function bfs(sx,sy,goal,lim){ const seen=new Set([idx(sx,sy)]), q=[[sx,sy,[]]]; while(q.length){ const [x,y,p]=q.shift(); const g=goal(x,y); if(g&&(x!==sx||y!==sy)) return {path:p,target:g}; if(seen.size>(lim||9000)) return null; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, j=idx(nx,ny); if(seen.has(j)||!C.walk(nx,ny)) continue; seen.add(j); q.push([nx,ny,p.concat([[nx,ny]])]); } } return null; }
const C=load(['533'],{ W,H,N,idx,inb,G,O,T:16, blds:()=>B, bldAt:(x,y)=>B.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)||null, graveAt:()=>null, pop:()=>popN, remoteCtrl:new Map(), redrawArea(){},
  walk:(x,y)=>inb(x,y)&&C.S.ground[idx(x,y)]>=2&&C.S.ground[idx(x,y)]<=4&&C.S.obj[idx(x,y)]===0&&!B.some(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h),
  night51:()=>hr>=20||hr<5.5, monStep:a=>{ a.r=bfs(a.x,a.y,(x,y)=>x===a.tx&&y===a.ty?{x,y}:null,4000); }, wolfStep(){}, SPOT443, arrive:e=>{ e.state='base'; }, adjacent:(e,x,y)=>Math.abs(e.x-x)+Math.abs(e.y-y)===1, faceTo(){}, gainXP(){}, sfx(){}, npcSay(){}, pick:a=>a[0],
  pay:(st,c)=>{ for(const k in c) st[k]-=c[k]; }, bfs, nbGoal:f=>(x,y)=>{ for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) if(f(x+dx,y+dy)) return {x:x+dx,y:y+dy}; return null; }, release(){}, setPath:(e,r,j)=>{ e.job=j; e.state='go'; },
  hostile245:a=>a.kind==='slime', PROF:{construtor:{build:true},lenhador:{},crianca:{child:true}}, permOf89:()=>1, entOf:id=>C.S.ents.find(e=>e.id===id), opRate89:()=>true, reqQ:req, governoHTML:()=>'<p>gov</p>', bldAction:()=>'base', reqApply:()=>'base', drawGraves(){}, SE:()=>({snow:false}),
  META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:raw=>JSON.parse(raw), setInterval:()=>ints++, renderSheet(){}, lobby:false, VER214:'532' },process.argv[2]);
C.S.ground=new Array(N).fill(3); C.S.obj=new Array(N).fill(0); C.S.center={x:29,y:28}; C.S.era=3; C.S.day=8; C.S.stock={madeira:500,pedra:500}; C.S.animals=[];
C.S.ents=[{id:1,name:'Raul',prof:'lenhador',x:1,y:1},{id:5,name:'Zé',prof:'construtor',x:29,y:33,state:'idle'}]; C.S.ctrl=1;
const U=C.window.__vila.u533;
popN=10; ok('vila pequena não tem muralha',U.plan533()===null&&!C.S.wl533); popN=25;
const w=U.plan533(); ok('vilarejo planeja a paliçada em volta dos prédios, com folga',w&&w.t==='p'&&w.r[0]<=25-6&&w.r[2]>=33+6&&C.__logs.some(t=>/paliçada/.test(t)),w&&w.r);
ok('quatro portões, um em cada lado',w.g.length>=4);
ok('a vila não constrói colado na muralha',SPOT443[0](w.r[0]+1,w.r[1]+3,2,2,'casa')===null&&SPOT443[0](28,28,2,2,'casa')===0);
// ergue tudo
for(let k=0;k<400;k++){ U.tick533(); const e=C.S.ents[1]; if(e.job&&e.job.kind==='w533'){ const j=e.job, n=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[j.x+dx,j.y+dy]).find(([x,y])=>C.walk(x,y)); if(n){ e.x=n[0]; e.y=n[1]; } C.arrive(e); } }
const st=U.stats533(); ok('moradores erguem a paliçada trecho por trecho, pagos pelo armazém',st.pronto===st.plan&&st.pronto>40&&C.S.stock.madeira===500-2*st.pronto,st);
const wl=C.S.wl533, seg=+Object.keys(wl.s)[0], sx=seg%W, sy=Math.floor(seg/W);
ok('trecho pronto fecha a passagem',!C.walk(sx,sy));
const out={x:wl.r[0]-3,y:wl.r[1]-3}, inside={x:29,y:33};
ok('gente de fora entra pelo portão de dia e de noite',!!bfs(out.x,out.y,(x,y)=>x===inside.x&&y===inside.y?{x,y}:null,8000)&&(hr=22,!!bfs(out.x,out.y,(x,y)=>x===inside.x&&y===inside.y?{x,y}:null,8000)));
{ const a={kind:'slime',x:out.x,y:out.y,tx:inside.x,ty:inside.y}; hr=22; C.monStep(a); const night=!!a.r; hr=12; C.monStep(a); ok('à noite os portões fecham para os bichos (de dia passam)',!night&&!!a.r); }
ok('de dentro sempre tem saída',U.conn533(U.cleanWall533(C.S.wl533),-1));
{ hr=22; const a={kind:'slime',x:sx,y:sy-1,angry:5,mode:'hunt'}; if(!C.walk(a.x,a.y)) a.y=sy+1; C.S.animals.push(a); C.Math=Object.create(Math); C.Math.random=()=>0.1; for(let k=0;k<10;k++) U.siege533(); ok('bicho quebra o trecho e vira entulho que dá para passar',C.S.wl533.s[seg][0]===0&&C.walk(sx,sy)&&C.__logs.some(t=>/quebraram/.test(t))); C.S.animals.length=0; hr=12; }
{ const T2=U.todo533(U.cleanWall533(C.S.wl533)); ok('conserto vem primeiro',T2[0].a==='consertar'&&T2[0].i===seg); }
C.S.era=4; U.plan533(); ok('na Pequena cidade vira muro de pedra',C.S.wl533.t==='m'&&U.todo533(U.cleanWall533(C.S.wl533)).some(t=>t.a==='pedra'));
B.push({id:3,type:'casa',done:true,x:wl.r[2]+2,y:30,w:2,h:2}); const r0=C.S.wl533.r.slice(); U.plan533(); ok('vila que cresce além da muralha ganha muralha maior',C.S.wl533.r[2]>r0[2]+2&&C.__logs.some(t=>/mais para fora/.test(t)));
{ const H2=C.governoHTML({id:1}); ok('governo mostra a muralha',/Muralha/.test(H2)&&/portões/.test(H2)&&/data-b="wl533:off"/.test(H2)); }
C.bldAction('wl533:off',{id:1,name:'Raul'}); ok('dá para desistir da muralha (metade do material volta)',!C.S.wl533&&C.S.wl533off===1&&C.walk(sx,sy));
C.role='guest'; C.bldAction('wl533:on',{id:7}); C.role='solo'; ok('convidado comum não decide',req.length===0);
C.permOf89=()=>2; C.reqApply(['wl533',1],1); ok('gestor convidado liga de novo pelo anfitrião',C.S.wl533off===0);
ok('sincroniza e salva',C.META.includes('wl533')&&C.META.includes('wl533off')&&(()=>{ U.plan533(); const d=C.snapshot(); C.S.wl533=null; C.loadFrom(JSON.stringify(d)); return !!C.S.wl533&&C.S.wl533.r.length===4; })());
ok('versão',C.VER214==='533');
report('muralha 533');
