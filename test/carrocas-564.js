// Partes 564 e 565: carroças da vila e carroça de mão. Roda sem navegador. Uso: node test/carrocas-564.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=60,H=60,N=W*H, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, req=[]; let hr=9;
function bfs(sx,sy,goal,lim){ const seen=new Set([idx(sx,sy)]), q=[[sx,sy,[]]]; while(q.length){ const [x,y,p]=q.shift(); const g=goal(x,y); if(g&&(x!==sx||y!==sy)) return {path:p,target:g}; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, j=idx(nx,ny); if(!inb(nx,ny)||seen.has(j)) continue; seen.add(j); q.push([nx,ny,p.concat([[nx,ny]])]); } } return null; }
const B=[{id:1,type:'armazem',x:30,y:30,w:2,h:2,done:true},{id:2,type:'cais',x:50,y:30,w:2,h:2,done:true}];
const C=load(['564','565'],{ W,H,N,idx,inb,T:16, blds:()=>B, bfs, nbGoal:f=>(x,y)=>f(x,y)?{x,y}:null, hour:()=>hr, has:(s,c)=>Object.entries(c).every(([k,n])=>(s[k]|0)>=n), pay:(s,c)=>{ for(const k in c) s[k]-=c[k]; }, entOf:id=>C.S.ents.find(e=>e.id===id)||null, permOf89:()=>1, opRate89:()=>true, reqQ:req,
  LABEL:{madeira:'Madeira',tabuas:'Tábuas',barras:'Barras',peixe:'Peixe',peixe_grande:'Peixe grande',minerio:'Minério',pao:'Pão',trigo:'Trigo'}, VALUE:{madeira:.4,pao:2,trigo:.5,minerio:2}, newDay(){}, governoHTML:()=>'', bldAction:()=>'base', reqApply:()=>'base', drawGraves(){}, R(){}, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r), renderSheet(){}, updateHUD(){},
  PFIELDS:[], OWN:[], bonus:()=>0, pen158:()=>1, ficha111:()=>'', VER214:'563' },process.argv[2]);
const S=C.S; S.center={x:30,y:30}; S.era=2; S.day=4; S.explored=new Uint8Array(N).fill(1); S.stock={madeira:100,tabuas:50,barras:10,minerio:0,pao:80,trigo:5}; S.mayor=0; S.ents=[];
const U=C.window.__vila.u564, U5=C.window.__vila.u565;
ok('na era 2 cabem 2 carroças',C.K564.max(2)===2);
C.bldAction('cr564:make',{id:1,name:'Raul'}); ok('quem hospeda manda fazer, paga o armazém e ela já tem rota',S.cr564.n===1&&S.stock.madeira===70&&S.cr564.rt.length===1&&S.cr564.rt[0].to==='cais');
const q=U.pos564(S.cr564.rt[0]); ok('de manhã a carroça vai pela rota',q&&q.go&&q.x>30&&q.x<50);
hr=22; ok('à noite fica parada no armazém',(()=>{ const z=U.pos564(S.cr564.rt[0]); return Math.abs(z.x-30)<1&&Math.abs(z.y-30)<1; })()); hr=15; ok('à tarde volta cheia',U.pos564(S.cr564.rt[0]).full);
C.newDay(); ok('a rota do cais traz peixe',S.stock.peixe===6&&C.__logs.some(t=>/Carroça do cais/.test(t)));
// mina e aldeia
C.mn561=()=>({x:20,y:20,last:{minerio:8,pedra:8}}); C.NB557={roca:{want:['pao','trigo'],spec:['frutas','la']}}; const A={k:'roca',x:10,y:50,rel:10,st:{frutas:50,la:50}}; C.nb557=()=>A; C.LABEL.frutas='Frutas'; C.LABEL.la='Lã'; C.VALUE.frutas=.5; C.VALUE.la=1.5;
C.bldAction('cr564:make',{id:1,name:'Raul'}); ok('segunda carroça e não passa do limite da era',S.cr564.n===2&&/comporta 2/.test(U.make564('x')));
C.newDay(); ok('as rotas vão para a mina e a aldeia',S.cr564.rt.map(t=>t.to).join()==='mina,aldeia');
const m0=S.stock.minerio, p0=S.stock.pao, r0=A.rel; C.newDay(); ok('da mina traz mais minério',S.stock.minerio===m0+2);
ok('da aldeia leva as sobras e traz o que eles fazem, e aproxima',S.stock.pao<p0&&S.stock.frutas>0&&A.rel>r0);
C.role='guest'; C.bldAction('cr564:make',{id:7}); ok('convidado comum não decide',!req.length); C.role='host';
ok('Governo mostra as carroças',/Carroças da vila/.test(C.governoHTML({id:1})));
// carroça de mão
const P={id:1,name:'Raul',x:5,y:5,face:[1,0],bag:{madeira:30,tabuas:10,barras:3}}; S.ents.push(P); S.ctrl=1;
ok('ficha oferece a carroça de mão',/Fazer uma carroça de mão/.test(C.ficha111(P)));
C.bldAction('cart565:make',P); ok('faz a carroça com o material da mochila e já puxa',P.cart565===1&&P.cartOn565===1&&P.bag.madeira===10);
ok('puxando: carrega 40 a mais e anda um pouco mais devagar',C.bonus(P,'carry')===40&&C.pen158(P)===1.2);
C.DG={}; ok('na caverna a carroça fica fora',C.bonus(P,'carry')===0&&C.pen158(P)===1); C.DG=null;
C.bldAction('cart565:toggle',P); ok('soltar volta ao normal',C.bonus(P,'carry')===0);
ok('sincroniza com os outros (campo do personagem)',C.PFIELDS.includes('cart565')&&C.OWN.includes('cartOn565'));
ok('salva e limpa',C.META.includes('cr564')&&U.clean564({n:99,rt:[{to:'mina',p:[1,2,'x',-3]}]}).n===6&&U.clean564({rt:[{to:'mina',p:[1,2,'x',-3]}]}).rt[0].p.join()==='1,2');
ok('versão',C.VER214==='565');
report('carroças 564-565');
