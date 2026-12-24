// Parte 478: fraquezas à vista. Roda sem navegador. Uso: node test/fraquezas-478.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[]; const grid=new Map();
const C=load(['458','478'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}},clava:{n:'Clava',slot:'arma',b:{dmg:1}}}, MON:{golem:{n:'Golem',hp:30},urso:{n:'Urso',hp:20},slime:{n:'Slime',hp:5}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null,
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), monHit:(p,a,t)=>{ const d=C.r155(C.playerDmg0(p)); a.hp-=d; C.floatText(`-${d}`,t.x,t.y,{col:'255,255,255'}); }, huntHit59(){}, playerTarget:()=>null, dgAction(){}, drawMon(){}, monMax:a=>30,
  targetAt:(x,y)=>{ const a=grid.get(y*100+x); return a?{kind:'hunt',label:'Lutar: '+C.MON[a.kind].n,x,y}:{kind:'none'}; }, dgTarget:p=>({k:'mon',m:{kind:'golem'},label:'Atacar: Golem'}),
  setInterval:()=>1, animalGrid:grid, idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:(t,x,y,o)=>fl.push([t,o&&o.col]), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, help177:()=>'a<br>Na forja dá para b', VER214:'477' },process.argv[2]);
const U=C.window.__vila.u478, W=C.window.__vila.u458; C.S.ctrl=1; C.S.animals=[];
const casca=['golem','tatu','tartaruga','caranguejo','besouro','escorpiao','jabuti'].find(k=>W.weak458(k,'impacto')>1);
ok('acha um bicho de casca no jogo',!!casca,casca);
ok('fraqueza do bicho de casca é martelo',U.weakName478(casca)==='martelo');
ok('bicho comum não tem fraqueza',U.tag478('slime_xyz','espada')==='');
ok('nome do alvo pede o martelo',U.tag478(casca,'espada')===' · use martelo');
ok('com martelo na mão mostra ✓',U.tag478(casca,'martelo')===' · martelo ✓');
const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'espada'},bag:{}}; C.__me=p; const a={kind:casca,x:6,y:5,hp:300,max:300}; grid.set(506,a); C.S.animals.push(a); C.MON[casca]=C.MON[casca]||{n:'Bicho de casca',hp:30};
ok('botão de ação mostra',C.targetAt(6,5).label==='Lutar: '+C.MON[casca].n+' · use martelo',C.targetAt(6,5).label);
fl.length=0; C.monHit(p,a,{x:6,y:5}); ok('espada no bicho de casca: número cinza',fl.some(f=>/^-/.test(f[0])&&f[1]==='165,165,170'),fl);
p.equip.arma='clava'; fl.length=0; C.__now=5000; C.monHit(p,a,{x:6,y:5}); ok('martelo nele: número dourado e aviso',fl.some(f=>/^-/.test(f[0])&&f[1]==='255,196,40')&&fl.some(f=>f[0]==='fraqueza!'),fl);
fl.length=0; C.__now=9000; C.monHit(p,a,{x:6,y:5}); ok('avisa fraqueza só uma vez',!fl.some(f=>f[0]==='fraqueza!'));
fl.length=0; C.floatText('-3',0,0,{col:'1,1,1'}); ok('fora do golpe não muda a cor',fl[0][1]==='1,1,1');
ok('na caverna também',/· (use martelo|martelo ✓)$/.test(C.dgTarget(p).label)||!U.weakName478('golem'),C.dgTarget(p).label);
ok('guia explica',C.help177().includes('dourado'));
ok('versão',C.VER214==='478');
report('fraquezas à vista 478');
