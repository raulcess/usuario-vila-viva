// Parte 443: ruas da vila. Roda sem navegador. Uso: node test/ruas-443.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=40,H=40,N=W*H, G={DEEP:0,WATER:1,SAND:2,GRASS:3,PATH:4,MOUNT:5}, O={NONE:0,TREE:1,BLD:2,FLOWER:3,STUMP:4};
const idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
const S={day:5,center:{x:20,y:20},ground:new Uint8Array(N).fill(G.GRASS),obj:new Uint8Array(N),amt:new Uint8Array(N),traffic:new Uint8Array(N),ents:[],stock:{}};
const walk=(x,y)=>inb(x,y)&&S.obj[idx(x,y)]!==O.BLD&&S.obj[idx(x,y)]!==O.TREE;
function bfs(sx,sy,goal,max){ const seen=new Set([idx(sx,sy)]), Q=[[sx,sy,[]]]; let h=0; while(h<Q.length&&h<max){ const [x,y,p]=Q[h++]; const g=goal(x,y); if(g) return {path:p,target:g}; for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){ const nx=x+dx, ny=y+dy; if(!inb(nx,ny)||seen.has(idx(nx,ny))||!walk(nx,ny)) continue; seen.add(idx(nx,ny)); Q.push([nx,ny,[...p,[nx,ny]]]); } } return null; }
const fits=(x,y,w,h)=>{ for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){ if(!inb(xx,yy)||S.obj[idx(xx,yy)]!==O.NONE) return false; } return true; };
const draws=[], redraw=[];
let pg=0, sp0=0, foot=[], comp=[];
const C=load(['443'],{ W,H,N,T:16,G,O,S,idx,inb,walk,bfs,fits,touch282:()=>true,flood282:()=>null,loose282:()=>false,pick:a=>a[0],SE:()=>({snow:false}),hash2:(a,b)=>((a*31+b*17)%100)/100,
  R:(c,x,y,w,h,col)=>draws.push(col), gctx:{}, redrawArea:(x0,y0)=>redraw.push([x0,y0]), VER214:'442',
  spot282:()=>{ sp0++; return {x:0,y:0}; }, propGate83:w=>{ pg++; return true; },
  footstep:(x,y)=>{ const i=idx(x,y); S.traffic[i]++; if(S.traffic[i]>=45) S.ground[i]=G.PATH; foot.push(i); },
  drawGround:()=>{}, completeBld:b=>{ b.done=true; comp.push(b.id); }, BD:{casa:{n:'Casa'},serraria:{n:'Serraria'},poste:{n:'Poste'}} },process.argv[2]);
const U=C.window.__vila.u443;
for(let x=0;x<W;x++) S.ground[idx(x,24)]=G.PATH; // uma rua na linha 24
ok('conta caminho tapado',U.cover443(10,23,2,2)===2&&U.cover443(10,20,2,2)===0);
ok('porta de frente para a rua',U.front443(10,22,2,2)===2); ok('encostada de lado',U.front443(10,21,2,2)===0&&U.front443(9,25,2,2)===1);
ok('tapar a rua perde pontos',U.score443(10,23,2,2,'casa')<U.score443(10,22,2,2,'casa'));
C.propGate83('casa'); ok('planejador marca o tipo',pg===1);
const s=C.spot282(2,2); ok('casa nova fica de frente para a rua e não em cima dela',s&&s.y===22&&U.cover443(s.x,s.y,2,2)===0,s);
ok('usou o lugar novo, não o antigo',sp0===0);
// gancho que proíbe tudo perto e só aceita longe, com procura larga
U.SPOT443.push((x,y,w,h,t)=>t==='deposito'?(Math.hypot(x-20,y-20)>=12?5:null):0); U.WIDE443.push(t=>t==='deposito');
U.setCur('deposito'); const d=C.spot282(2,2); ok('gancho proíbe perto e a procura larga acha longe',d&&Math.hypot(d.x-20,d.y-20)>=12,d);
U.setCur('casa'); const s2=C.spot282(2,2); ok('gancho não mexe em outros tipos',s2&&Math.hypot(s2.x-20,s2.y-20)<12,s2);
// grama gasta
ok('marcas de grama gasta por passos',U.wear443(5)===0&&U.wear443(12)===1&&U.wear443(30)===2&&U.wear443(44)===3);
S.traffic[idx(5,5)]=11; C.footstep(5,5); ok('ao ganhar marca, redesenha',redraw.some(([x,y])=>x===5&&y===5));
redraw.length=0; C.footstep(5,5); ok('sem marca nova não redesenha',!redraw.length);
draws.length=0; S.traffic[idx(6,6)]=30; C.drawGround(6,6); ok('desenha grama gasta',draws.length===10,draws.length);
draws.length=0; S.traffic[idx(7,7)]=2; C.drawGround(7,7); ok('grama nova não muda',draws.length===0);
// prédio novo ligado à rua
const b={id:3,type:'serraria',x:15,y:14,w:2,h:2,owner:'vila',done:false}; for(let yy=14;yy<16;yy++)for(let xx=15;xx<17;xx++) S.obj[idx(xx,yy)]=O.BLD;
C.completeBld(b); let n=0; for(let y=16;y<24;y++) if(S.ground[idx(16,y)]===G.PATH) n++;
ok('prédio pronto ganha caminho até a rua',comp.includes(3)&&n===8,n);
const b2={id:4,type:'serraria',x:30,y:2,w:2,h:2,owner:'vila',done:false}; for(let yy=2;yy<4;yy++)for(let xx=30;xx<32;xx++) S.obj[idx(xx,yy)]=O.BLD;
C.completeBld(b2); ok('rua longe demais: não faz caminho comprido',S.ground[idx(31,4)]===G.GRASS);
const b3={id:5,type:'serraria',x:5,y:18,w:2,h:2,owner:'player',done:false}; C.completeBld(b3); ok('obra de jogador não ganha caminho automático',S.ground[idx(6,20)]===G.GRASS);
const b4={id:6,type:'serraria',x:22,y:14,w:2,h:2,owner:'vila',done:true,st:1}; C.completeBld(b4); ok('conserto não abre caminho novo',S.ground[idx(23,16)]===G.GRASS);
C.role='guest'; const b5={id:7,type:'serraria',x:25,y:14,w:2,h:2,owner:'vila',done:false}; C.completeBld(b5); ok('convidado não mexe no chão',S.ground[idx(26,16)]===G.GRASS); C.role='host';
ok('versão',C.VER214==='443');
report('ruas 443');
