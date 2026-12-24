// Parte 449: armazém de bairro (depósito). Roda sem navegador. Uso: node test/deposito-449.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=60,H=60, idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
const B=[], SPOT443=[], WIDE443=[], draws=[], BD={casa:{n:'Casa'}}, NO_UPG=new Set();
let paths=[], deposited=0, popN=10;
const C=load(['449'],{ BD, NO_UPG, BLD_LABEL:{}, MIC289:{}, BIC144:{}, MKEY289:new Set(), BCAT341:{}, SPOT443, WIDE443, T:16, SE:()=>({snow:false}), R:(c,x,y,w,h,col)=>draws.push(col), idx, inb,
  blds:()=>B, countType:t=>B.filter(b=>b.type===t).length, pop:()=>popN, wants282:()=>['casa','fazenda'], release(){},
  bldAt:(x,y)=>B.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)||null, nbGoal:t=>(x,y)=>{ for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]) if(t(x+dx,y+dy)) return {x:x+dx,y:y+dy}; return null; },
  bfs:(sx,sy,goal)=>{ for(let r=0;r<40;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ if(Math.max(Math.abs(dx),Math.abs(dy))!==r) continue; const g=goal(sx+dx,sy+dy); if(g) return {path:[[sx+dx,sy+dy]],target:g}; } return null; },
  setPath:(e,r,j)=>paths.push([e.id,r.target,j.kind]), deposit:()=>{ deposited++; }, goReturn:()=>{ throw new Error('antigo'); },
  nearStore:e=>e.x<3, drawBld0:()=>draws.push('base'), bldPanel:()=>'<p>base</p>', prow:(t)=>`<b>${t}</b>`, RES:['madeira'], resHTML:(k,n)=>k+':'+n, VER214:'448' },process.argv[2]);
const U=C.window.__vila.u449; C.S.era=3; C.S.stock={madeira:40};
ok('prédio novo registrado',BD.deposito&&BD.deposito.vila&&NO_UPG.has('deposito')&&C.BLD_LABEL.deposito&&C.BCAT341.deposito==='estoque');
ok('quantos a vila quer',U.want449(19,3)===0&&U.want449(20,3)===1&&U.want449(32,3)===2&&U.want449(80,3)===3&&U.want449(40,1)===0);
ok('vila pequena não pede depósito',!C.wants282().includes('deposito'));
popN=24; ok('vila grande pede depósito logo depois das casas',C.wants282().join()==='casa,deposito,fazenda');
B.push({id:1,type:'deposito',done:true,x:40,y:40,w:2,h:2}); ok('já tem o que quer: não pede outro',!C.wants282().includes('deposito')); B.length=0;
ok('procura larga para depósito',WIDE443[0]('deposito')&&!WIDE443[0]('casa'));
B.push({id:2,type:'armazem',done:true,x:10,y:10,w:2,h:2},{id:3,type:'casa',done:true,x:30,y:30,w:2,h:2},{id:4,type:'casa',done:true,x:33,y:30,w:2,h:2},{id:5,type:'casa',done:true,x:12,y:14,w:2,h:2});
ok('perto do armazém: proibido',U.spot449(12,12,2,2,'deposito')===null);
ok('perto de casas longe do armazém: bom',U.spot449(31,33,2,2,'deposito')===1.2);
ok('longe de tudo: não serve',U.spot449(50,5,2,2,'deposito')===null);
ok('não mexe em outros tipos',U.spot449(12,12,2,2,'casa')===0);
B.push({id:6,type:'deposito',done:true,x:28,y:28,w:2,h:2});
paths=[]; C.goReturn({id:9,x:31,y:27}); ok('morador entrega no depósito mais perto',paths[0][2]==='return'&&C.bldAt(paths[0][1].x,paths[0][1].y).id===6,paths);
paths=[]; C.goReturn({id:10,x:9,y:12}); ok('perto do centro entrega no armazém',C.bldAt(paths[0][1].x,paths[0][1].y).id===2);
B[4].st=1; paths=[]; C.goReturn({id:11,x:31,y:27}); ok('depósito danificado não recebe',C.bldAt(paths[0][1].x,paths[0][1].y).id!==6); delete B[4].st;
ok('jogador pode doar perto do depósito',C.nearStore({x:30,y:31})&&!C.nearStore({x:50,y:50})&&C.nearStore({x:1,y:1}));
draws.length=0; C.drawBld0({},B[4]); ok('desenha o depósito',draws.length>10&&!draws.includes('base'));
const HP=C.bldPanel(B[4],{}); ok('painel: doar e estoque da vila',/Doar tudo/.test(HP)&&/madeira:40/.test(HP));
ok('versão',C.VER214==='449');
report('depósito 449');
