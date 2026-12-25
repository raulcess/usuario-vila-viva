// Parte 552: jeito, nível e aventuras do companheiro. Roda sem navegador. Uso: node test/companheiro-jeito-552.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const req=[], ints=[]; let hits=[];
function mkDG(){ const w=20,h=12, t=new Array(w*h).fill(1); for(let x=0;x<w;x++){ t[x]=0; t[(h-1)*w+x]=0; } for(let y=0;y<h;y++){ t[y*w]=0; t[y*w+w-1]=0; } return {w,h,t,obj:new Map(),mon:[],px:5,py:5,fx:5,fy:5,moveP:1,floor:1,loot:{},ci:{key:'g1',n:'na Gruta Funda',t:2}}; }
const C=load(['550','551','552'],{ entOf:id=>C.S.ents.find(e=>e.id===id)||null, relOf:(a,b)=>(a&&b&&a.rel&&a.rel[b.id])||0, PROF:{guarda:{},curandeiro:{},mineiro:{},cacador:{},lenhador:{}}, isHurt:e=>!!(e.hurt&&e.hurt>C.S.t), remoteCtrl:new Map(),
  release(){}, deposit(){}, npcSay(){}, pick:a=>a[0], memAdd72(){}, relAdd(){}, walk:()=>true, bldAt:()=>null, hpMax:()=>10, hpOf:e=>e.hp!=null?e.hp:10, bfs:()=>null, nbGoal:f=>f, stepTo(){}, footstep(){}, faceTo(){}, floatText:(t)=>{ C.__ft.push(t); }, __ft:[], bonus:()=>0, monDie(){}, wolfDie(){}, MON:{slime:{}}, hostile245:()=>true,
  aiStep(){}, chooseJob(){}, pessoaHTML:()=>'', bldAction:()=>'base', reqApply:()=>'base', newDay(){}, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r), netEmit:(t,m)=>m, onSt:()=>1, reqQ:req, opRate89:()=>true, NET:{room:{peers:()=>[]}}, updateHUD(){}, sheetPid:0,
  DG:null, dgUpdate(){}, dgRender(){}, applyHit:d=>{ hits.push(d); }, AS520:null, def508:d=>d, NODE_RES:{9:'ferro'}, dgGive:(p,L)=>{ for(const k in L) p.bag[k]=(p.bag[k]||0)+L[k]; return Object.keys(L); }, dgKill:(m)=>{ C.DG.mon.splice(C.DG.mon.indexOf(m),1); },
  dgWalk:(x,y)=>{ const D=C.DG; return x>=0&&y>=0&&x<D.w&&y<D.h&&!!D.t[y*D.w+x]&&!D.obj.has(y*D.w+x); }, dgMonAt:(x,y)=>C.DG.mon.find(m=>m.x===x&&m.y===y), toast(){}, setInterval:f=>ints.push(f), ficha111:()=>'<p>ficha</p>', profLabel:e=>e.prof, VER214:'551' },process.argv[2]);
const S=C.S; S.t=1; S.day=9; S.animals=[]; S.ctrl=1; C.performance={now:()=>1000}; const U0=C.window.__vila.u550, U=C.window.__vila.u552;
const P={id:1,name:'Raul',x:10,y:10,bag:{}}, A={id:2,name:'Bia',prof:'guarda',x:11,y:10,rel:{1:40},sk:{},fem:1}, H={id:3,name:'Ivo',prof:'cacador',x:9,y:10,rel:{1:40},sk:{}};
S.ents=[P,A,H]; C.me=()=>P;
ok('jeitos por ofício, abrindo nos níveis 3, 6 e 10',U.perks552('guarda',6).filter(x=>x.on).length===2&&U.perks552('pedreiro',1)[0].t.includes('minério')&&U.perks552('padeiro',3)[0].on);
U0.join550(A,P); S.cp550[2].xp=12*99; // nível 10
C.DG=mkDG(); C.dgUpdate(P,.1); const c=C.DG.cp551; ok('guarda nível 10 desce com muito mais vida',c.lv===10&&c.max>=Math.round(10+2*9)*1.6*1.4);
C.DG.px=c.x+1; C.DG.py=c.y; if(!C.dgWalk(C.DG.px,C.DG.py)) C.DG.px=c.x-1; hits=[]; C.applyHit(4); ok('guarda nível 3+ segura metade',hits[0]===2,hits);
C.DG.mon.push({id:1,kind:'slime',x:C.DG.px,y:C.DG.py+1,hp:99,dmg:1,moveP:1,bite:5},{id:2,kind:'slime',x:C.DG.px,y:C.DG.py-1,hp:99,dmg:1,moveP:1,bite:5}); c.cd=9; c.moveP=1; C.dgUpdate(P,.1);
ok('guarda nível 6+ grita e deixa os bichos tontos',C.DG.mon.every(m=>m.st273>1000)&&C.__ft.includes('Para trás!'));
// fala da última aventura
C.DG=null; ints.forEach(f=>f()); ok('a aventura fica guardada com o nome do lugar',S.cp550[2].h&&S.cp550[2].h[0].n==='na Gruta Funda');
C.DG=mkDG(); C.__ft.length=0; C.dgUpdate(P,.1); ok('ao descer de novo, lembra da última aventura',C.__ft.some(t=>/Gruta Funda/.test(t))); C.DG=null; ints.forEach(f=>f());
// caçador
U0.leave550(A); U0.join550(H,P); S.cp550[3].xp=12*99; C.DG=mkDG(); C.dgUpdate(P,.1); const h=C.DG.cp551; ok('caçador atira mais longe',h.rng===4&&h.dbl===1&&h.crit>0);
// ficha do morador e do personagem
C.sheetPid=2; const F=C.html550(P,A); ok('ficha do morador mostra os jeitos e as aventuras',/Jeito de Bia/.test(F)&&/Aventuras juntos/.test(F)&&/Gruta Funda/.test(F));
const PF=C.ficha111(P); ok('Personagem lista seus companheiros',/Seus companheiros/.test(PF)&&/Bia/.test(PF)&&/Ivo/.test(PF)&&/está com você/.test(PF));
// sobe de nível: anúncio
C.DG=null; ints.forEach(f=>f()); S.cp550[3].xp=12; const iv=ints[ints.length-1]; iv(); S.cp550[3].xp=12*9; iv(); ok('anuncia quando sobe de nível e o que aprendeu',C.__logs.some(t=>/agora é companheiro de nível 4/.test(t)&&/Aprendeu|nível 4/.test(t)));
ok('versão',C.VER214==='552');
report('companheiro jeito 552');
