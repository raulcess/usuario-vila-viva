// Parte 341: minimapa melhor. Roda sem navegador: tira o bloco da Parte 341 do jogo e desenha numa tela de mentira.
// Uso: node test/minimapa-341.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const line=pre=>{ const i=html.indexOf(pre); if(i<0) throw new Error('sem '+pre); return html.slice(i,html.indexOf('\n',i)); };
const a=html.indexOf('// ===== Parte 341:'), b=html.indexOf("console.warn('Parte 341'",a); const blk=html.slice(a,html.indexOf('\n',b));
const src=[line('const DGC332='),line('const DGM332='),fn('kind332'),fn('trail290'),blk].join('\n');
function tela(w){ const calls=[]; return { calls, width:w, height:w, fillStyle:'', strokeStyle:'', lineWidth:1, font:'', textAlign:'', textBaseline:'', imageSmoothingEnabled:true,
  save(){}, restore(){}, clearRect(){}, beginPath(){ calls.push('bp'); }, arc(x,y,r){ calls.push(['arc',x,y,r,this.fillStyle]); }, clip(){}, fill(){ calls.push(['fill',this.fillStyle]); }, stroke(){}, moveTo(x,y){ calls.push(['mv',x,y]); }, lineTo(){}, closePath(){},
  drawImage(){ calls.push('img'); }, putImageData(){}, fillText(s){ calls.push(['t',s]); }, createImageData(W,H){ return {data:new Uint8ClampedArray(W*H*4),width:W}; }, getContext(){ return this; } }; }
const els={}; let created=[];
function mkEl(tag){ const e={tag,id:'',hidden:false,style:{},children:[],attrs:{},disabled:false,_ls:{},width:0,height:0,
  set innerHTML(v){ this._h=v; if(/data-z341/.test(v)) this.children=[{disabled:false,dataset:{z341:'-1'}},{disabled:false,dataset:{z341:'1'}}]; }, get innerHTML(){ return this._h; },
  setAttribute(k,v){ this.attrs[k]=v; }, addEventListener(k,f){ (this._ls[k]=this._ls[k]||[]).push(f); }, getBoundingClientRect(){ return {left:900,top:84,width:123,height:123,bottom:207}; } };
  if(tag==='canvas') Object.assign(e,tela(41)); created.push(e); return e; }
const mm=Object.assign(mkEl('canvas'),tela(123)); mm.id='mm160'; mm.width=123; mm.height=123; mm.getBoundingClientRect=()=>({left:900,top:84,width:123,height:123,bottom:207}); els.mm160=mm;
const document={ head:{appendChild(){}}, body:{appendChild(e){ if(e.id) els[e.id]=e; }}, createElement:mkEl, getElementById:id=>els[id]||null };
const W=60,H=60, explored=new Uint8Array(W*H).fill(1), ground=new Uint8Array(W*H).fill(3), obj=new Uint8Array(W*H), bmap=new Int16Array(W*H).fill(-1);
const BL=[{type:'casa',done:true},{type:'mercado',done:true},{type:'armazem',done:false}]; bmap[30*W+33]=0; bmap[28*W+26]=1; bmap[32*W+28]=2;
const p={id:1,x:30,y:30,face:[1,0]};
const ctx={ Math, JSON, document, window:{__vila:{}}, W, H, PREF:{}, lobby:false, sheetOpen:null, savePref(){}, console,
  S:{explored,ground,obj,bmap,blds:BL,ents:[p,{id:2,x:31,y:31}],inside:null}, DG:null, O:{ROCK:2}, WOODN:new Set([1]), br159i:()=>false, inb:(x,y)=>x>=0&&y>=0&&x<W&&y<H,
  SE:()=>({grass:['#5a8a3a','#5a8a3a'],path:['#a08060'],leaf:['#2f6a3a']}), me:()=>p, remoteCtrl:new Map(), PING145:new Map(), notesC160:()=>[], cw46:null, goalCur:null, CAD:{}, goalTarget:g=>g, party177:()=>[],
  $:id=>id==='mapwrap'?{hidden:true}:els[id], mm160Vis(){ els.mm160.hidden=!!(ctx.S.inside||ctx.DG); }, mm160Draw(){} };
vm.createContext(ctx); vm.runInContext(src+'\nthis.F={zr341,bcol341,edge341,dgCells341,mmLvl341,get draw(){return mm160Draw}};',ctx); const F=ctx.F;
// 1) puras
ok('3 níveis de zoom, do perto ao longe',F.zr341(0)<F.zr341(1)&&F.zr341(1)<F.zr341(2)&&F.zr341(1)===20);
ok('nível inválido cai no do meio (o de antes, 41×41)',F.zr341(9)===20&&F.zr341('x')===20&&F.zr341(-1)===20);
const cc=F.bcol341('casa',true), cm=F.bcol341('mercado',true), cf=F.bcol341('ferraria',true), cg=F.bcol341('guilda',true), co=F.bcol341('algo_novo',true);
ok('casa, comércio, oficina e prédio público têm cores diferentes',new Set([cc,cm,cf,cg].map(String)).size===4,[cc,cm,cf,cg]);
ok('tipo desconhecido fica no marrom de antes',String(co)==='185,138,90',co);
const ob=F.bcol341('casa',false); ok('obra não pronta fica mais escura',ob.every((v,i)=>v<cc[i]),ob);
ok('bcol341 não estraga a tabela de cores',String(F.bcol341('casa',true))===String(cc));
const e1=F.edge341(30,30,35,30,20), e2=F.edge341(30,30,80,30,20), e3=F.edge341(30,30,30,10,20);
ok('alvo perto fica dentro do minimapa',e1.inside,e1); ok('alvo longe vira seta',!e2.inside&&Math.abs(e2.ang)<1e-9,e2); ok('seta aponta para cima quando o alvo está ao norte',!e3.inside&&Math.abs(e3.ang+Math.PI/2)<1e-9,e3);
const D={w:10,h:8,px:2,py:2,t:new Array(80).fill(1),seen:new Array(80).fill(0),obj:[]}; D.seen[2*10+2]=1; D.seen[2*10+3]=1; D.t[2*10+3]=0;
const cel=F.dgCells341(D,2); ok('caverna: casa vista vira chão, parede vira parede, não vista fica vazia',String(cel[12])===String(ctx.DGC332?ctx.DGC332.floor:[94,84,74])&&String(cel[13])==='28,24,21'&&cel[0]===null,cel.slice(10,15));
const Di=Object.assign({},D,{isl:1}); const ci=F.dgCells341(Di,2); ok('ilha: chão vira grama e parede vira água',String(ci[12])==='78,110,60'&&String(ci[13])==='34,92,136',ci.slice(12,14));
const Dc=Object.assign({},D,{px:0,py:0}); let er=null; try{ F.dgCells341(Dc,3); }catch(e){ er=e.message; } ok('na beira do mapa da caverna não quebra',!er,er);
// 2) desenho na vila
let err=null; try{ F.draw(); }catch(e){ err=e.stack; } ok('minimapa da vila desenha sem erro',!err,err);
ok('botões + e − aparecem ao lado',els.mmz341&&!els.mmz341.hidden&&els.mmz341.style.left==='870px',els.mmz341&&els.mmz341.style);
ok('no nível do meio, + e − ligados',!els.mmz341.children[0].disabled&&!els.mmz341.children[1].disabled);
ctx.PREF.mm341=0; F.draw(); ok('no mais perto, o + desliga',els.mmz341.children[0].disabled&&!els.mmz341.children[1].disabled);
ctx.PREF.mm341=1;
// clique no −
const clk=els.mmz341._ls.click[0]; clk({stopPropagation(){},target:{closest:()=>({dataset:{z341:'1'}})}}); ok('tocar no − afasta e guarda a escolha',ctx.PREF.mm341===2);
ctx.PREF.mm341=1;
// objetivo longe vira seta, perto vira estrela
mm.calls.length=0; ctx.goalCur={x:59,y:30}; F.draw(); const golds=mm.calls.filter(c=>Array.isArray(c)&&c[0]==='fill'&&c[1]==='#ffd45a').length; ok('objetivo longe desenha uma seta dourada na borda',golds===1,golds);
mm.calls.length=0; ctx.goalCur={x:34,y:31}; F.draw(); ok('objetivo perto desenha a estrela',mm.calls.some(c=>Array.isArray(c)&&c[0]==='fill'&&c[1]==='#ffd45a'));
ctx.CAD.hide=true; mm.calls.length=0; F.draw(); ok('objetivo escondido no caderno não aparece no minimapa',!mm.calls.some(c=>Array.isArray(c)&&c[0]==='fill'&&c[1]==='#ffd45a')); ctx.CAD.hide=false; ctx.goalCur=null;
// trilha
ctx.cw46={path:[[31,30],[32,30],[33,30],[34,30],[35,30]]}; mm.calls.length=0; F.draw(); const tr=mm.calls.filter(c=>Array.isArray(c)&&c[0]==='arc'&&c[4]==='#ffd45a').length; ok('trilha do Andar até aparece no minimapa',tr>=3,tr);
ctx.PREF.tr290=0; mm.calls.length=0; F.draw(); ok('trilha desligada nas configurações não aparece',!mm.calls.some(c=>Array.isArray(c)&&c[0]==='arc'&&c[4]==='#ffd45a')); ctx.PREF.tr290=1; ctx.cw46=null;
// 3) na caverna
ctx.DG={w:30,h:20,px:5,py:5,t:new Array(600).fill(1),seen:new Array(600).fill(1),obj:Array.from({length:600},(_,i)=>i===5*30+8?{k:'chest'}:i===6*30+4?{k:'up'}:null),face:[0,1],ci:{n:'Caverna Funda'}};
mm.calls.length=0; err=null; try{ F.draw(); }catch(e){ err=e.stack; } ok('na caverna o minimapa continua aparecendo',!mm.hidden&&!err,err);
ok('na caverna mostra baú e saída',mm.calls.some(c=>Array.isArray(c)&&c[0]==='fill'&&c[1]==='#f0d070')&&mm.calls.some(c=>Array.isArray(c)&&c[0]==='fill'&&c[1]==='#7fe07a'));
ok('dica do minimapa diz que é deste lugar',/deste lugar/.test(mm.attrs['aria-label']||''),mm.attrs);
ctx.party177=()=>[{x:6,y:6,n:'Bia'}]; mm.calls.length=0; F.draw(); ok('amigos no mesmo andar aparecem',mm.calls.some(c=>Array.isArray(c)&&c[0]==='fill'&&c[1]==='#7fc8ff'));
ctx.DG=null; ctx.S.inside={id:1}; F.draw(); ok('dentro de casa o minimapa some, como antes',mm.hidden&&els.mmz341.hidden); ctx.S.inside=null;
ctx.PREF.mm160=0; ctx.DG={w:5,h:5,px:1,py:1,t:new Array(25).fill(1),seen:new Array(25).fill(1),obj:[]}; F.draw(); ok('minimapa desligado nas configurações continua desligado na caverna',mm.hidden);
console.log(`\n${n}/${t} OK`); process.exit(n===t?0:1);
