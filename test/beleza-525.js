// Parte 525: beleza da vila. Roda sem navegador. Uso: node test/beleza-525.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=40,H=40, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, G={DEEP:0,WATER:1,SAND:2,GRASS:3,PATH:4}, O={NONE:0,FLOWER:7,TREE:1};
const B=[], drawn=[], says=[], CAT={arvore_peq:{k:'arvore_peq',n:'Arvorezinha no vaso',c:{madeira:2,argila:1}},fonte_peq:{k:'fonte_peq',n:'Fonte pequena',c:{pedra:8}},canteiro:{k:'canteiro',n:'Canteiro',c:{frutas:2},col:1},banco_praca:{k:'banco_praca',n:'Banco de praça',c:{tabuas:2}},vaso_flor:{k:'vaso_flor',n:'Vaso de flores',c:{argila:1,frutas:1},col:1},cerca_viva:{k:'cerca_viva',n:'Cerca viva',c:{madeira:1,frutas:1}}};
let ints=0;
const ground=new Array(W*H).fill(3); for(let x=0;x<W;x++) ground[idx(x,20)]=4; // uma rua
const C=load(['525'],{ W, H, idx, inb, G, O, T:16, PROF:{lenhador:{},crianca:{child:true},construtor:{build:true}},
  blds:()=>B, bldAt:(x,y)=>B.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)||null, graveAt:()=>null, pop:()=>12, remoteCtrl:new Map(),
  walk:(x,y)=>inb(x,y)&&C.S.ground[idx(x,y)]>=2&&C.S.ground[idx(x,y)]<=4&&!(C.S.decB&&C.S.decB[idx(x,y)])&&!B.some(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h),
  cat136:()=>CAT, piece136:(c,k,ci)=>drawn.push('base:'+k), dec136Rebuild(){ const D=C.S.dec136, A=new Uint8Array(W*H); for(const k in D) if(D[k].s.length) A[+k]=1; C.S.decB=A; },
  pay:(st,c)=>{ for(const k in c) st[k]-=c[k]; }, redrawArea(){}, release(){}, bfs:()=>({path:[[1,1]]}), nbGoal:f=>f, setPath:(e,r,j)=>{ e.job=j; e.state='go'; },
  adjacent:(e,x,y)=>Math.abs(e.x-x)+Math.abs(e.y-y)===1, faceTo(){}, npcSay:(e,t)=>says.push(t), pick:a=>a[0], arrive:e=>{ e.job=null; e.state='base'; },
  joy53:add=>add(1,'base'), governoHTML:()=>'<p>gov</p>', setInterval:()=>ints++, SE:()=>({snow:false}), season:()=>0, night51:()=>false, lobby:false, VER214:'524' },process.argv[2]);
C.S.ground=ground; C.S.obj=new Array(W*H).fill(0); C.S.dec136={}; C.S.center={x:20,y:18}; C.S.stock={madeira:50,frutas:50,pedra:60,tabuas:40,argila:40,pedra_lapidada:20}; C.S.era=1;
C.S.ents=[{id:2,prof:'lenhador',x:10,y:21,state:'idle',carry:{n:0}},{id:3,prof:'crianca',x:11,y:21,state:'idle',carry:{n:0}}];
const U=C.window.__vila.u525;
ok('árvore de rua e chafariz guardados como peças que o save conhece',JSON.stringify(U.store525('arvore_rua'))==='["arvore_peq",9]'&&JSON.stringify(U.store525('chafariz'))==='["fonte_peq",9]'&&U.store525('canteiro')[0]==='canteiro');
ok('peça do jogador continua sendo dele',U.logic525(['arvore_peq',0,5])==='arvore_peq'&&U.logic525(['arvore_peq',9,-525])==='arvore_rua'&&U.logic525(['fonte_peq',9,-525])==='chafariz');
ok('quantos enfeites a vila quer',U.want525(0,0)===4&&U.want525(2,30)===24&&U.want525(7,300)===70);
ok('alegria da beleza',U.joy525(4)===0&&U.joy525(12)===2&&U.joy525(200)===10);
ok('era 1: só árvore, canteiro e banco',U.kinds525(1).every(k=>['arvore_rua','canteiro','banco_praca'].includes(k))&&U.kinds525(3).includes('vaso_flor'));
const sp=U.spot525('arvore_rua'); ok('lugar do enfeite fica do lado da rua',sp&&Math.abs(sp.y-20)===1&&C.S.ground[idx(sp.x,sp.y)]!==4,sp);
B.push({id:1,type:'casa',done:true,x:sp.x-1,y:sp.y-3,w:2,h:2}); ok('não tapa a frente de um prédio',!U.free525(sp.x,sp.y,false)); B.length=0;
ok('não põe em cima da rua',!U.free525(5,20,false));
ok('morador adulto vai plantar',(()=>{ U.tick525(); const e=C.S.ents[0]; return e.job&&e.job.kind==='b525'&&!C.S.ents[1].job; })());
{ const e=C.S.ents[0], j=e.job; e.x=j.x; e.y=j.y+(j.y<20?-1:1); C.arrive(e); }
ok('ao chegar, a árvore entra na rua e o armazém paga',U.count525().n===1&&C.S.stock.madeira===48&&C.S.stock.frutas===49&&C.S.ents[0].state==='idle');
ok('peça da vila é da vila (não conta para jogador)',Object.values(C.S.dec136)[0].s[0][2]===-525&&Object.values(C.S.dec136)[0].s[0][1]===9);
ok('árvore bloqueia o caminho dela',C.S.decB[+Object.keys(C.S.dec136)[0]]===1);
C.S.ents[0].job={kind:'outro'}; C.arrive(C.S.ents[0]); ok('outras tarefas seguem como antes',C.S.ents[0].state==='base');
ok('sem material sobrando, não põe',(()=>{ const s=C.S.stock.madeira; C.S.stock.madeira=10; const r=U.put525(5,19,'arvore_rua'); C.S.stock.madeira=s; return r===false; })());
C.S.era=2; ok('era 2 pede fonte na praça antes',U.list525()[0]==='fonte_peq');
C.S.era=4; ok('era 4 pede chafariz',U.list525()[0]==='chafariz');
{ const s=U.spot525('chafariz'); ok('chafariz num lugar aberto perto do centro',!!s&&Math.hypot(s.x-20,s.y-21)<=12,s); ok('chafariz entra',U.put525(s.x,s.y,'chafariz')&&U.count525().ch===1); }
ok('beleza perto das casas e do centro',U.beauty525()>=6);
{ const F=[]; C.joy53((n,t)=>F.push([n,t])); ok('beleza vira alegria',F.some(f=>f[1]==='Beleza da vila'&&f[0]>=1)&&F.some(f=>f[1]==='base')); }
ok('painel do governo mostra a beleza',/pontos de beleza/.test(C.governoHTML({}))&&/<p>gov<\/p>/.test(C.governoHTML({})));
drawn.length=0; const fake={fillStyle:'',fillRect(){ drawn.push('px'); }}; C.piece136(fake,'arvore_peq',9,0,0,0,0); ok('árvore de rua tem desenho próprio',drawn.length>8&&!drawn.includes('base:arvore_peq'));
drawn.length=0; C.piece136(fake,'arvore_peq',0,0,0,0,0); ok('arvorezinha do jogador desenha como antes',drawn.join()==='base:arvore_peq');
drawn.length=0; C.piece136(fake,'fonte_peq',9,0,0,1.3,0); ok('chafariz tem desenho próprio com água',drawn.length>12);
ok('rodando sozinho a cada poucos segundos',ints===2);
C.S.ents.forEach(e=>{ e.job=null; e.state='idle'; }); ok('à noite não planta',(()=>{ C.night51=()=>true; U.tick525(); C.night51=()=>false; return !C.S.ents.some(e=>e.job); })());
ok('convidado não planta (quem hospeda decide)',(()=>{ C.role='guest'; U.tick525(); C.role='solo'; return !C.S.ents.some(e=>e.job); })());
ok('versão',C.VER214==='525');
report('beleza 525');
