// Parte 477: boneco de treino. Roda sem navegador. Uso: node test/boneco-477.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[]; let tick=null, worn=0, xp=0; const grid=new Map(); const MON={urso:{n:'Urso',hp:20}};
const C=load(['458','460','477'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}}}, MON, MONX:{}, BOSS:{}, BD:{quartel:{w:2,h:2}}, BONUS_TXT:{}, RANGED59:null, LABEL:{},
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, MEL252:{t:0}, r155:x=>Math.max(.5,Math.round(x*2)/2), monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); C.gainXP(p,'cacador',1); },
  huntHit59:(p,t)=>{ const a=grid.get(t.y*100+t.x); C.wear(p,'arma'); C.monHit(p,a,t); }, wear:()=>{ worn++; }, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, monMax:a=>a.max||20,
  setInterval:f=>{ if(!tick) tick=f; return 1; }, animalGrid:grid, idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, shakeNear63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, pushSpot245:()=>({x:9,y:9}), movMon245:(a,x,y)=>{ a.x=x; a.y=y; },
  mkAnimal:(kind,x,y)=>({id:77,kind,x,y,fx:x,fy:y,moveP:1,hp:MON[kind].hp,path:[]}), monStep:()=>{}, blds:()=>C.S.blds?Object.values(C.S.blds):[], role:'solo', lobby:false,
  quarHTML:()=>'<p>posto</p>', document:{createElement:()=>({style:{},setAttribute(){}}),body:{appendChild(){}}}, help177:()=>'a<br>Na forja dá para b', VER214:'476' },process.argv[2]);
C.gainXP=(e,s,n)=>{ xp+=n; };
const U=C.window.__vila.u477; C.S.ctrl=1; C.S.animals=[]; C.S.blds={b1:{id:'b1',type:'quartel',x:10,y:10,w:2,h:2,done:true}};
ok('golpes por segundo',U.dps477([{t:0,d:4},{t:1000,d:4},{t:2000,d:4}],2000)===6&&U.dps477([],0)===0);
ok('aparou só bem na hora',U.judge477(1000,true,800)==='aparou'&&U.judge477(1000,true,500)==='defendeu'&&U.judge477(1000,false,0)==='acertaria');
const p={id:1,x:13,y:12,face:[-1,0],equip:{arma:'espada'},bag:{},ms466:{espada:10}}; C.__me=p;
tick(); const d=C.S.animals.find(a=>a.dummy477); ok('boneco aparece do lado do posto',d&&d.x===12&&d.y===11&&d.hp===999,d);
ok('nome e é neutro (torres e guardas não atacam)',MON.boneco477.n==='Boneco de treino'&&MON.boneco477.neutral===1&&MON.boneco477.max===0);
p.x=12; p.y=12; C.__now=1000; C.huntHit59(p,{x:12,y:11}); ok('bater não gasta arma nem dá experiência',worn===0&&xp===0&&p.ms466.espada===10,[worn,xp,p.ms466]);
ok('anota o dano do golpe',U.TR477.last>0&&U.TR477.hits.length===1);
C.__now=1700; C.huntHit59(p,{x:12,y:11}); C.__now=2400; C.huntHit59(p,{x:12,y:11}); ok('golpe final não empurra o boneco',d.x===12&&d.y===11&&U.TR477.n===3,[d.x,d.y,U.TR477.n]);
const h=U.panel477(p); ok('painel mostra dano, sequência e por segundo',/Boneco de treino/.test(h)&&/●●●/.test(h)&&/por segundo/.test(h),h);
C.window.__vila.u462={DF462:{on:true,t0:0}}; d.next477=0; C.__now=5000; C.monStep(d,.1); ok('finge atacar com aviso',d.sw477===5700&&fl.includes('!'));
C.window.__vila.u462.DF462.t0=5550; C.__now=5700; C.monStep(d,.1); ok('aparar bem na hora conta',U.TR477.par===1&&fl.includes('Aparou!'));
d.hp=10; C.__now=9000; C.monStep(d,.1); ok('vida volta sozinha',d.hp===999);
d.x=20; C.monStep(d,.1); ok('não sai do lugar',d.x===12);
p.x=60; tick(); ok('some quando você vai longe',!C.S.animals.includes(d));
p.x=13; C.role='guest'; tick(); ok('convidado também tem o boneco (Parte 524)',C.S.animals.some(a=>a.dummy477));
ok('posto explica o boneco',/Boneco de treino/.test(C.quarHTML({},p))&&C.help177().includes('boneco de treino'));
ok('versão',C.VER214==='477');
report('boneco de treino 477');
