// Parte 551: morador junto na caverna, ilha e região. Roda sem navegador. Uso: node test/companheiro-caverna-551.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const req=[], ints=[]; let hits=[], killed=[];
function mkDG(){ const w=20,h=12, t=new Array(w*h).fill(1); for(let x=0;x<w;x++){ t[x]=0; t[(h-1)*w+x]=0; } for(let y=0;y<h;y++){ t[y*w]=0; t[y*w+w-1]=0; } return {w,h,t,obj:new Map(),mon:[],px:3,py:5,fx:3,fy:5,moveP:1,floor:1,loot:{},ci:{key:'g1',n:'Gruta',t:2}}; }
const C=load(['550','551'],{ entOf:id=>C.S.ents.find(e=>e.id===id)||null, relOf:(a,b)=>(a&&b&&a.rel&&a.rel[b.id])||0, PROF:{guarda:{},curandeiro:{},mineiro:{},cacador:{},crianca:{child:true}}, isHurt:e=>!!(e.hurt&&e.hurt>C.S.t), remoteCtrl:new Map(),
  release(){}, deposit(){}, npcSay(){}, pick:a=>a[0], memAdd72:(e,k,o,v,s)=>{ (e.mm=e.mm||[]).push({k,o,s}); }, relAdd:(a,b,n)=>{ a.rel=a.rel||{}; a.rel[b.id]=(a.rel[b.id]||0)+n; }, walk:()=>true, bldAt:()=>null,
  hpMax:()=>10, hpOf:e=>e.hp!=null?e.hp:10, bfs:()=>null, nbGoal:f=>f, stepTo(){}, footstep(){}, faceTo(){}, floatText(){}, bonus:()=>0, monDie(){}, wolfDie(){}, MON:{slime:{}}, hostile245:()=>true,
  aiStep:e=>{ e.__base=1; }, chooseJob(){}, pessoaHTML:()=>'', bldAction:()=>'base', reqApply:()=>'base', newDay(){}, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r), netEmit:(t,m)=>m, onSt:()=>1, reqQ:req, opRate89:()=>true, NET:{room:{peers:()=>[]}}, updateHUD(){}, sheetPid:0,
  DG:null, dgUpdate(){}, dgRender(){}, applyHit:d=>{ hits.push(d); }, AS520:null, def508:d=>d, NODE_RES:{9:'ferro'}, dgGive:(p,L)=>{ for(const k in L) p.bag[k]=(p.bag[k]||0)+L[k]; return Object.keys(L); }, dgKill:(m,p)=>{ C.DG.mon.splice(C.DG.mon.indexOf(m),1); killed.push(m.kind); },
  dgWalk:(x,y)=>{ const D=C.DG; return x>=0&&y>=0&&x<D.w&&y<D.h&&!!D.t[y*D.w+x]&&!D.obj.has(y*D.w+x); }, dgMonAt:(x,y)=>C.DG.mon.find(m=>m.x===x&&m.y===y), toast(){}, setInterval:f=>ints.push(f), VER214:'550' },process.argv[2]);
const S=C.S; S.t=1; S.day=3; S.animals=[]; S.ctrl=1; const U0=C.window.__vila.u550, U=C.window.__vila.u551;
const P={id:1,name:'Raul',x:10,y:10,bag:{}}, A={id:2,name:'Bia',prof:'guarda',x:11,y:10,rel:{1:40},sk:{},homeId:7}, M={id:3,name:'Téo',prof:'mineiro',x:9,y:10,rel:{1:40},sk:{}};
S.ents=[P,A,M]; C.me=()=>P;
ok('sem companheiro, desce sozinho',(C.DG=mkDG(),C.dgUpdate(P,.1),C.DG.cp551===null));
U0.join550(A,P); C.DG=mkDG(); C.dgUpdate(P,.1); const c=C.DG.cp551;
ok('quem está junto desce com você e aparece do lado',c&&c.n==='Bia'&&Math.abs(c.x-3)+Math.abs(c.y-5)<=2);
ok('na vila ele some enquanto está lá embaixo',S.cp550[2].away===1&&A.inHome===7&&(A.__base=0,C.aiStep(A,.1,false),!A.__base));
ok('guarda tem mais vida',c.max>U.mk551({id:9,name:'x',prof:'mineiro'},{xp:0}).max);
// segue
C.DG.px=12; C.DG.py=5; for(let k=0;k<60;k++){ c.moveP=1; C.dgUpdate(P,.4); } ok('anda atrás de você',Math.abs(c.x-12)+Math.abs(c.y-5)===1,[c.x,c.y]);
// luta
C.DG.mon.push({id:1,kind:'slime',x:c.x,y:c.y+1,hp:3,dmg:1,bite:0,moveP:1}); if(!C.dgWalk(c.x,c.y+1)) C.DG.mon[0].y=c.y-1; for(let k=0;k<20&&C.DG.mon.length;k++){ c.cd=0; c.moveP=1; C.dgUpdate(P,.1); }
ok('ataca o bicho do lado (o saque é seu)',!C.DG.mon.length&&killed.includes('slime')&&c.k===1);
ok('bicho do lado morde ele, não só você',(()=>{ C.DG.mon.push({id:2,kind:'slime',x:c.x+(c.x>1?-1:1),y:c.y,hp:99,dmg:2,bite:0,moveP:1}); if(!C.dgWalk(C.DG.mon[0].x,C.DG.mon[0].y)){ C.DG.mon[0].x=c.x; C.DG.mon[0].y=c.y+1; } C.DG.px=c.x+5>18?c.x-5:c.x+5; const h0=c.hp; c.cd=9; C.dgUpdate(P,.1); return c.hp<h0; })());
C.DG.mon.length=0; C.DG.px=c.x+1; C.DG.py=c.y; if(!C.dgWalk(C.DG.px,C.DG.py)){ C.DG.px=c.x-1; }
hits=[]; C.applyHit(5); ok('o guarda do lado segura parte do golpe',hits[0]===3,hits);
// cai
c.hp=0.5; C.DG.mon.push({id:3,kind:'slime',x:c.x,y:c.y+1,hp:99,dmg:2,bite:0,moveP:1}); if(!C.dgWalk(c.x,c.y+1)) C.DG.mon[0].y=c.y-1; C.DG.px=c.x+4>18?c.x-4:c.x+4; c.cd=9; C.dgUpdate(P,.1); ok('se cair, sai da luta',c.hp<=0);
// volta
C.DG=null; ints.forEach(f=>f()); ok('na volta a vila sabe: caiu, volta ferido e sai do grupo',!S.cp550[2].away&&A.hurt>S.t&&!U0.cpOf550(A)&&C.__logs.some(t=>/caiu lá embaixo/.test(t))&&A.inHome!==7);
// mineiro tira minério
U0.join550(M,P); C.DG=mkDG(); C.DG.px=3; C.DG.py=5; C.dgUpdate(P,.1); const m=C.DG.cp551; C.DG.px=m.x+1; C.DG.py=m.y; if(!C.dgWalk(C.DG.px,C.DG.py)) C.DG.px=m.x-1; const oy=m.y+1<11?m.y+1:m.y-1; C.DG.obj.set(oy*C.DG.w+m.x,{k:'ore',o:9}); m.wc=0; m.moveP=1; C.dgUpdate(P,.1);
ok('mineiro tira o minério do lado para você',P.bag.ferro>=1&&!C.DG.obj.size);
C.DG.floor=2; m.moveP=1; C.dgUpdate(P,.1); ok('desce de andar junto',m.fl===2);
m.k=4; C.DG=null; ints.forEach(f=>f()); ok('volta bem e ganha experiência e lembrança',S.cp550[3].xp>=4*3+2*4&&S.cp550[3].adv===1&&M.mm.some(x=>x.k==='a'&&x.o===1)&&U0.cpOf550(M));
// convidado
C.role='guest'; req.length=0; S.cp550[3].away=0; delete S.cp550[3].away; C.DG=mkDG(); C.dgUpdate(P,.1); ok('convidado avisa quem hospeda que o morador desceu',req.some(r=>r[0]==='cp551'&&r[1]===1&&r[2]===3));
C.DG.cp551.k=2; C.DG=null; ints.forEach(f=>f()); ok('e na volta manda o resultado',req.some(r=>r[0]==='cp551'&&r[1]===0&&r[3]===2)); C.role='host';
{ const G={id:9,name:'Gil'}; S.ents.push(G); S.cp550[3].p=9; C.reqApply(['cp551',1,3],9); const aw=S.cp550[3].away===1; C.reqApply(['cp551',0,3,999,99,1,0],9); ok('quem hospeda aplica e limita o que o convidado manda',aw&&!S.cp550[3].away&&S.cp550[3].k<=4+200); C.reqApply(['cp551',1,3],1); ok('só quem está com o morador pode',!S.cp550[3].away); }
ok('sonho, mergulho, mar aberto e expedição ficam de fora',!U.okDg551({dream412:1})&&!U.okDg551({lm417:1})&&!U.okDg551({kr490:{}})&&!U.okDg551({exp:'x'})&&U.okDg551({isl:{}}));
ok('versão',C.VER214==='551');
report('companheiro na caverna 551');
