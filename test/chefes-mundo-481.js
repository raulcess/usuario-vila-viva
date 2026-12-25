// Parte 481: chefes do mundo com golpes próprios. Roda sem navegador. Uso: node test/chefes-mundo-481.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], hits=[], tips={}; let stepped=0; const MUL=[];
const C=load(['481'],{ window:{__vila:{u458:{MUL458:MUL,CAT458:{martelo:{tipo:'impacto'},espada:{tipo:'corte'}}},u471:{front471:(ax,ay,face,px,py)=>py===ay&&Math.sign(px-ax)===Math.sign(face)},u480:{addTip480:(k,t)=>{ (tips[k]=tips[k]||[]).push(t); }}}},
  MON:{javali:{n:'Javali',hp:8},aranha:{n:'Aranha',hp:4},esqueleto:{n:'Esqueleto'},lobo:{n:'Lobo',hp:4},sapo:{n:'Sapo'},arvore_viva:{n:'Árvore'},troll:{n:'Troll'},yeti:{n:'Yeti'},lobisomem:{n:'Lobisomem'},saqueador:{n:'Saqueador',hp:5}},
  BOSS:{javali:{n:'Rei Javali'},aranha:{n:'Mãe-aranha'},esqueleto:{n:'Cavaleiro Ossudo'},saqueador:{n:'Chefe dos Saqueadores'}}, META:[], DIRS:[[1,0],[-1,0],[0,1],[0,-1]],
  monStep:(a,dt)=>{ stepped++; }, monDie:(a,k)=>{ a.dead=1; }, monMax:a=>a.max||20, biteEnt:(a,t)=>hits.push([a.kind,t.id]), applyHit:d=>hits.push(['poça',d]), nearFoe:()=>C.__me,
  moveAnimal:(a,x,y)=>{ a.x=x; a.y=y; }, mkAnimal:(k,x,y)=>({kind:k,x,y}), animalGrid:{get:()=>null,set(){},delete(){}}, idx:(x,y)=>y*100+x, inb:()=>true, walk:(x,y)=>!(x===8&&y===5), bldAt:()=>null,
  floatText:t=>fl.push(t), burst63(){}, shake63(){}, shakeNear63(){}, lsKick196(){}, drawParts63(){}, setInterval:()=>0, Date:{now:()=>C.__now}, VER214:'480' },process.argv[2]);
const U=C.window.__vila.u481; C.S.ctrl=1; C.S.animals=[]; const p={id:1,x:5,y:5}; C.S.ents=[p]; C.__me=p; C.role='solo'; C.lobby=false; C.DG=null; C.__now=1000;
ok('9 chefes do mundo, cada um com golpes',Object.keys(U.M481).length===9&&Object.values(U.M481).every(L=>L.length>=1));
ok('dicas vão para o Bestiário',tips.javali&&tips.javali.length===2&&tips.esqueleto.some(t=>/levanta/.test(t)));
ok('faixa da investida para no obstáculo',U.lane481(5,5,[1,0],6,(x,y)=>x<8).c.length===2&&U.lane481(5,5,[1,0],6,(x,y)=>x<8).stop&&!U.lane481(5,5,[1,0],2,()=>true).stop);
ok('círculo em volta sem o centro',U.ring481(5,5,1).length===4&&U.ring481(5,5,2).length===12&&U.ring481(5,5,2,2).length===8);
ok('espalha sem repetir',(()=>{ const c=U.scatter481(5,5,3,2,Math.random); return c.length<=4&&new Set(c.map(q=>q+'')).size===c.length; })());
ok('furioso abaixo da metade',U.fury481(9,20)&&!U.fury481(10,20));
ok('escolhe golpe no alcance e frio',U.choose481([{k:'a',r:2},{k:'b',r:8}],5,{},0).k==='b'&&U.choose481([{k:'a',r:8}],5,{a:9},1)===null);
// javali investe e bate na pedra
const j={id:5,kind:'javali',boss:true,x:2,y:5,hp:20,max:20,face:1}; C.S.animals.push(j); j.sk481=0; C.monStep(j,.1); ok('Rei Javali avisa a investida',j.pend481&&j.pend481.k==='inv'&&C.S.wb481.length===1&&j.pend481.n===3,j.pend481);
C.__now=5000; C.monStep(j,.1); ok('investida acerta quem ficou na faixa',hits.some(h=>h[0]==='javali'));
ok("bateu na pedra: tonto, sem mais investida",j.x===7&&(j.st481||0)>C.__now&&!j.pend481&&fl.includes('Bateu e ficou tonto!'),[j.x,j.st481,j.pend481]);
const s0=stepped; C.monStep(j,.1); ok('tonto não anda',stepped===s0);
ok('tonto leva +50%',MUL.reduce((m,f)=>m*f({a:j,p,cat:'espada'}),1)===1.5);
// fúria
j.st481=0; j.st458=0; j.hp=8; j.sk481=5; C.monStep(j,.1); ok('fúria abaixo da metade',j.fu481===1&&fl.includes('Furioso!'));
// aranha teias
const r={id:6,kind:'aranha',boss:true,x:5,y:8,hp:20,max:20}; C.S.animals.push(r); r.sk481=0; r.cd481={}; C.monStep(r,.1); ok('Mãe-aranha marca teias',r.pend481&&r.pend481.k==='teias');
C.__now=9000; C.monStep(r,.1); ok('teia vira poça que deixa lento',C.S.hz481.some(h=>h.k==='teia')&&(p.slowT||0)>C.__now);
r.cd481={teias:1e9}; r.sk481=0; C.monStep(r,.1); ok('Mãe-aranha chama filhotes',C.S.animals.filter(a=>a.sm481===6).length===2);
// cavaleiro: escudo e levantar
const e={id:7,kind:'esqueleto',boss:true,x:7,y:5,hp:20,max:20,face:-1,sh481:C.__now+3000}; C.S.animals.push(e);
const m1=MUL.reduce((m,f)=>m*f({a:e,p,cat:'espada'}),1), m2=MUL.reduce((m,f)=>m*f({a:e,p,cat:'martelo'}),1); e.face=1; const m3=MUL.reduce((m,f)=>m*f({a:e,p,cat:'espada'}),1);
ok('escudo de frente segura, martelo e costas passam',m1===.4&&m2===1&&m3===1,[m1,m2,m3]);
e.hp=0; C.monDie(e,p); ok('levanta uma vez com 40%',!e.dead&&e.hp===8&&e.rv481===1); e.hp=0; C.monDie(e,p); ok('na segunda cai de vez',e.dead===1);
// saqueador apita abaixo de 60%
const b={id:8,kind:'saqueador',boss:true,x:12,y:12,hp:11,max:20}; C.S.animals.push(b); b.sk481=9; C.monStep(b,.1); ok('Chefe dos Saqueadores chama reforço uma vez',C.S.animals.filter(a=>a.sm481===8).length===2&&b.sm481d===1);
// convidado e caverna não decidem
const g={id:9,kind:'troll',boss:true,x:3,y:3,hp:20,max:20}; C.S.animals.push(g); g.sk481=0; C.role='guest'; const s1=stepped; C.monStep(g,.1); ok('convidado não decide golpe',!g.pend481&&stepped===s1+1); C.role='solo';
ok('bicho comum segue normal',(()=>{ const n={kind:'javali',x:1,y:1,hp:5}; C.S.animals.push(n); const s2=stepped; C.monStep(n,.1); return stepped===s2+1&&!n.pend481; })());
ok('versão',C.VER214==='481');
report('chefes do mundo 481');
