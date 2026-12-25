// Parte 550: moradores que vão junto. Roda sem navegador. Uso: node test/companheiro-550.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=40,H=40, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H, req=[], hp={}, peers=[];
function bfs(sx,sy,goal,lim){ const seen=new Set([idx(sx,sy)]), q=[[sx,sy,[]]]; while(q.length){ const [x,y,p]=q.shift(); const g=goal(x,y); if(g&&(x!==sx||y!==sy)) return {path:p,target:g}; if(seen.size>(lim||9000)) return null; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, j=idx(nx,ny); if(!inb(nx,ny)||seen.has(j)) continue; seen.add(j); q.push([nx,ny,p.concat([[nx,ny]])]); } } return null; }
const C=load(['550'],{ W,H,inb,idx, entOf:id=>C.S.ents.find(e=>e.id===id)||null, relOf:(a,b)=>(a&&b&&a.rel&&a.rel[b.id])||0, PROF:{guarda:{},curandeiro:{},lenhador:{},crianca:{child:true}}, isHurt:e=>!!(e.hurt&&e.hurt>C.S.t), remoteCtrl:new Map(),
  release(){}, deposit(){}, npcSay(){}, pick:a=>a[0], memAdd72:(e,k,o)=>{ (e.mm=e.mm||[]).push({k,o}); }, relAdd:(a,b,n)=>{ a.rel=a.rel||{}; a.rel[b.id]=(a.rel[b.id]||0)+n; }, walk:(x,y)=>inb(x,y), bldAt:()=>null,
  hpMax:()=>10, hpOf:e=>e.hp!=null?e.hp:10, bfs, nbGoal:f=>(x,y)=>{ for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) if(f(x+dx,y+dy)) return {x:x+dx,y:y+dy}; return null; }, stepTo:(e,x,y)=>{ e.x=x; e.y=y; e.moveP=1; }, footstep(){}, faceTo(){}, floatText(){},
  bonus:()=>0, monDie:(a,k)=>{ C.S.animals.splice(C.S.animals.indexOf(a),1); C.__dead=k.name; }, wolfDie(){}, MON:{slime:{n:'Slime'},coelho:{n:'Coelho',neutral:1}}, hostile245:a=>a.kind==='slime',
  aiStep:(e)=>{ e.__base=1; }, chooseJob:e=>{ e.__job=1; }, pessoaHTML:()=>'<p>pessoa</p>', bldAction:()=>'base', reqApply:()=>'base', newDay(){}, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r),
  netEmit:(t,m)=>m, onSt:()=>1, reqQ:req, opRate89:()=>true, NET:{room:{peers:()=>peers},hostPeer:'h'}, updateHUD(){}, sheetPid:0, VER214:'549' },process.argv[2]);
const S=C.S; S.t=1; S.day=4; S.animals=[]; S.ctrl=1;
const P={id:1,name:'Raul',x:10,y:10,moveP:1}, A={id:2,name:'Bia',prof:'guarda',x:3,y:3,moveP:1,rel:{1:30},sk:{}}, B={id:3,name:'Zé',prof:'lenhador',x:5,y:5,moveP:1,rel:{1:5},sk:{}}, K={id:4,name:'Nina',prof:'crianca',x:6,y:6,rel:{1:90}}, Cu={id:5,name:'Dona Lia',prof:'curandeiro',x:12,y:12,moveP:1,rel:{1:40},sk:{}}, G={id:9,name:'Convidado',x:20,y:20,moveP:1};
S.ents=[P,A,B,K,Cu,G]; const U=C.window.__vila.u550;
ok('pouca afinidade não vai',/não confia/.test(U.why550(B,P)));
ok('criança não vai',/Criança/.test(U.why550(K,P)));
ok('amigo vai',U.why550(A,P)===null);
B.partner=1; ok('da família vai mesmo com pouca afinidade',U.why550(B,P)===null); delete B.partner;
C.bldAction('cp550:in:2',P); ok('chamar pela ficha liga o companheiro',U.cpOf550(A)&&U.cpOf550(A).p===1&&C.__logs.some(t=>/foi junto/.test(t)));
ok('um de cada vez por jogador',/já tem alguém junto/.test(U.why550(Cu,P)));
ok('ficha mostra quem está junto e o botão de dispensar',/está com você/.test(C.pessoaHTML(P,C.sheetPid=2))&&/cp550:out:2/.test(U.html550(P,A)));
// segue de perto
for(let k=0;k<40;k++) C.aiStep(A,.3,false); ok('segue o jogador até ficar perto',Math.abs(A.x-P.x)+Math.abs(A.y-P.y)<=2&&!A.__base,[A.x,A.y]);
ok('não pega outro serviço enquanto está junto',(C.chooseJob(A),!A.__job));
// bicho vem para cima
const sl={kind:'slime',x:P.x+3,y:P.y,hp:4}; S.animals.push(sl); for(let k=0;k<60&&S.animals.length;k++){ A.gcd=0; C.aiStep(A,.3,false); }
ok('enfrenta o bicho que vem para cima do jogador',!S.animals.length&&C.__dead==='Bia'&&S.cp550[2].k===1);
S.animals.push({kind:'coelho',x:P.x+1,y:P.y+1,hp:1}); for(let k=0;k<10;k++) C.aiStep(A,.3,false); ok('não ataca bicho manso',S.animals.length===1); S.animals.length=0;
// longe demais: aparece perto
P.x=35; P.y=35; C.aiStep(A,.3,false); ok('se o jogador some longe, reaparece perto',Math.abs(A.x-P.x)+Math.abs(A.y-P.y)<=2);
// dentro de casa: volta à rotina
S.inside={id:1}; C.aiStep(A,.3,false); ok('com o jogador dentro de casa, faz o de sempre',A.__base===1); S.inside=null;
// machucado volta para casa
A.hurt=S.t+1; C.aiStep(A,.3,false); ok('machucado volta para casa e sai do grupo',!U.cpOf550(A)&&C.__logs.some(t=>/se machucou/.test(t))&&A.mm.some(m=>m.k==='a'&&m.o===1)); A.hurt=0;
// curandeiro cura
C.bldAction('cp550:in:5',P); P.hp=3; Cu.x=P.x-1; Cu.y=P.y; C.aiStep(Cu,.3,false); ok('curandeiro cura quem acompanha quando está mal',P.hp>3,P.hp);
C.bldAction('cp550:out:5',P); ok('dispensar devolve à vila e conta a aventura',!U.cpOf550(Cu)&&S.cp550[5].adv===1);
// convidado
C.role='guest'; C.bldAction('cp550:in:2',G); C.role='host'; ok('convidado pede pelo anfitrião',req.length===1&&req[0][0]==='cp550');
A.rel[9]=30; C.remoteCtrl.set(9,1); C.reqApply(req[0],9); ok('anfitrião liga o companheiro do convidado',U.cpOf550(A)&&U.cpOf550(A).p===9);
peers.push({presence:{c:9}}); for(let k=0;k<40;k++) C.aiStep(A,.3,false); ok('segue o convidado igual',Math.abs(A.x-G.x)+Math.abs(A.y-G.y)<=2,[A.x,A.y]);
peers[0].presence.dg=['gruta',1]; A.__base=0; C.aiStep(A,.3,false); ok('convidado na caverna: o morador não fica parado no mundo seguindo nada',A.__base===1); delete peers[0].presence.dg;
U.leave550(A); Cu.rel[9]=40; C.reqApply(['cp550',1,5],9); Cu.x=G.x+1; Cu.y=G.y; G.hp=2; Cu.hc550=0; ok('curandeiro também cura o convidado (vai na mensagem)',(C.aiStep(Cu,.3,false),U.HQ550().length===1&&U.HQ550()[0][0]===9));
{ const m=C.netEmit('st',{}); ok('cura vai junto das posições',Array.isArray(m.cp550h)&&m.cp550h[0][0]===9); }
{ C.role='guest'; S.ctrl=9; G.hp=2; C.me=()=>G; C.lobby=false; C.onSt({peer:'h',data:{cp550h:[[9,3]]}}); ok('convidado recebe a cura',G.hp===5); C.role='host'; S.ctrl=1; }
C.remoteCtrl.delete(9); C.newDay(); ok('quem saiu do jogo deixa o morador voltar no fim do dia',!U.cpOf550(Cu)&&C.__logs.some(t=>/saiu da vila/.test(t)));
ok('nível sobe com a experiência',U.lv550(0)===1&&U.lv550(12)===2&&U.lv550(99999)===10);
ok('salva e limpa o que veio estranho',C.META.includes('cp550')&&JSON.stringify(U.clean550({'2':{p:1,xp:5,on:1},'x':{p:1},'3':{p:0}}))==='{"2":{"p":1,"d":0,"xp":5,"adv":0,"k":0,"on":1}}');
ok('versão',C.VER214==='550');
report('companheiro 550');
