// Parte 464: efeito único nas armas raras e de chefe. Roda sem navegador. Uso: node test/efeitos-464.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const grid=new Map(), fl=[]; let ticker=null; const died=[];
const C=load(['458','464'],{ ITEMS:{adaga_cobra:{n:'Adaga',slot:'arma',b:{dmg:5}},martelo_troll:{n:'Martelo',slot:'arma',b:{dmg:7}},lamina_rubra:{n:'Lâmina',slot:'arma',b:{dmg:1}},lanca_eclipse:{n:'Lança',slot:'arma',b:{dmg:1}},arpao_serpente:{n:'Arpão',slot:'arma',b:{dmg:7}},espada:{n:'Espada',slot:'arma',b:{dmg:3}}},
  MON:{urso:{n:'Urso'},golem:{n:'Golem'}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null, role:'solo',
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), MEL252:{t:0},
  monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); if(a.hp<=0) C.S.animals.splice(C.S.animals.indexOf(a),1); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, monStep:(a,dt)=>dt, monDie:(a)=>{ died.push(a); C.S.animals.splice(C.S.animals.indexOf(a),1); },
  setInterval:f=>{ ticker=f; return 1; }, hpMax:()=>10, hpOf:p=>p.hp, updateHUD(){}, movMon245:(a,x,y)=>{ a.x=x; a.y=y; },
  animalGrid:{get:i=>grid.get(i),set:(i,a)=>grid.set(i,a),delete:i=>grid.delete(i)}, idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, VER214:'463' },process.argv[2]);
const U=C.window.__vila.u464; C.S.animals=[]; C.S.ctrl=1;
ok('texto da arma mostra o efeito',C.ITEMS.adaga_cobra.b.fx464==='adaga_cobra'&&C.BONUS_TXT.fx464('adaga_cobra').startsWith('Veneno')&&!C.ITEMS.espada.b.fx464);
ok('golpe final sempre dispara; senão 20%',U.burst464(true,.9)&&U.burst464(false,.1)&&!U.burst464(false,.5));
ok('8 vizinhos',U.ring464(5,5).length===8);
const p={id:1,x:5,y:5,hp:5,face:[1,0],equip:{arma:'adaga_cobra'}}; const a={kind:'urso',x:6,y:5,hp:10}; C.S.animals.push(a);
C.__now=1000; C.monHit(p,a,{x:6,y:5}); const hp0=a.hp; ok('veneno marcado',U.DOT464.length===1&&U.DOT464[0].fx==='veneno');
C.__now=2010; ticker(); C.__now=3020; ticker(); ok('veneno tira 0,5 por segundo',Math.abs(hp0-a.hp-1)<1e-9,hp0-a.hp);
a.hp=.4; C.__now=4030; ticker(); ok('quem morre de veneno deixa o saque (monDie)',died.includes(a)&&U.DOT464.length===0);
// lâmina rubra
p.equip.arma='lamina_rubra'; const b={kind:'urso',x:6,y:5,hp:20}; C.S.animals.push(b); C.monHit(p,b,{x:6,y:5}); ok('lâmina rubra devolve 0,5 de vida',p.hp===5.5);
// fura-casca
p.equip.arma='lanca_eclipse'; const g={kind:'golem',x:6,y:5,hp:50}; C.S.animals.push(g); C.monHit(p,g,{x:6,y:5}); ok('lança do eclipse no golem: casca não reduz (4×1,1 = 4,5)',50-g.hp===4.5,50-g.hp);
// tremor no golpe final
p.equip.arma='martelo_troll'; const m={kind:'urso',x:6,y:5,hp:50}, n={kind:'urso',x:7,y:6,hp:50}; [m,n].forEach(z=>{ C.S.animals.push(z); grid.set(C.idx(z.x,z.y),z); });
U.FX464.martelo_troll&&C.window.__vila.u458.PRE458.push(c=>{ if(C.__final) c.final460=true; }); C.__final=true; C.monHit(p,m,{x:6,y:5}); C.__final=false; ok('tremor acerta quem está em volta e deixa tonto',n.hp<50&&n.st458>0&&fl.includes('Tremor!'),n.hp);
// arpão puxa
grid.clear(); p.equip.arma='arpao_serpente'; const q={kind:'urso',x:7,y:5,hp:50}; C.S.animals.push(q); grid.set(C.idx(7,5),q); C.monHit(p,q,{x:7,y:5}); ok('arpão puxa de 2 casas para 1 e deixa lento',q.x===6&&q.slow464>0);
ok('versão',C.VER214==='464');
report('efeitos das armas 464');
