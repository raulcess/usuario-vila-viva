// Parte 465: encaixar gema na arma. Roda sem navegador. Uso: node test/gema-465.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const grid=new Map(), fl=[];
const C=load(['458','464','465'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}},gorro:{n:'Gorro',slot:'chapeu',b:{}}}, MON:{urso:{n:'Urso'}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null, role:'solo',
  PFIELDS:[], OWN:[], SV372:[], LABEL:{gema:'Gemas',resina:'Resina',cristal:'Cristal',veneno:'Veneno',moedas:'Moedas'},
  has:(bag,c)=>Object.entries(c).every(([k,n])=>(bag[k]||0)>=n), pay:(bag,c)=>Object.entries(c).forEach(([k,n])=>bag[k]-=n), enchHTML:()=>'<ench>', loadFrom:()=>true,
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), MEL252:{t:0},
  monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, monStep:(a,dt)=>dt, monDie(){}, setInterval:()=>1, hpMax:()=>10, hpOf:p=>p.hp, updateHUD(){}, movMon245(){},
  animalGrid:{get:i=>grid.get(i)}, idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  gainXP(){}, sfx(){}, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, VER214:'464' },process.argv[2]);
const U=C.window.__vila.u465, X=C.window.__vila.u464; C.S.animals=[]; C.S.ctrl=1;
ok('campo novo vai para o save',C.SV372.includes('gem465')&&C.PFIELDS.includes('gem465'));
ok('limpa o save: só arma e gema que existe',JSON.stringify(U.clean465({espada:'fogo',gorro:'gelo',x:'nada'},k=>C.ITEMS[k]&&C.ITEMS[k].slot==='arma'))==='{"espada":"fogo"}');
const p={id:1,x:5,y:5,hp:5,face:[1,0],items:['espada','gorro'],equip:{arma:'espada'},bag:{gema:1,resina:3,moedas:20}};
ok('forja mostra o encaixe ao lado de Aprimorar',C.enchHTML(p).startsWith('<ench>')&&C.enchHTML(p).includes('data-gem465="espada|fogo"')&&!C.enchHTML(p).includes('gorro|'));
ok('sem material não encaixa',!U.put465(p,'espada','gelo'));
ok('encaixa a gema de fogo e cobra',U.put465(p,'espada','fogo')&&p.gem465.espada==='fogo'&&p.bag.gema===0&&p.bag.resina===0&&p.bag.moedas===0);
const a={kind:'urso',x:6,y:5,hp:30}; C.S.animals.push(a); C.monHit(p,a,{x:6,y:5}); ok('golpe com gema de fogo queima',X.DOT464.some(d=>d.a===a&&d.fx==='brasa'));
p.gem465.espada='gelo'; const b={kind:'urso',x:6,y:5,hp:30}; C.S.animals.push(b); C.monHit(p,b,{x:6,y:5}); ok('gema de gelo deixa lento',b.slow464>0);
delete p.equip.arma; ok('sem arma em uso, sem gema',U.gemOf465(p)===null);
ok('versão',C.VER214==='465');
report('gema na arma 465');
