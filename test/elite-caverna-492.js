// Parte 492: elite nas cavernas igual ao do mundo + base dos avisos no chão. Roda sem navegador. Uso: node test/elite-caverna-492.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const hits=[], fl=[], given=[];
const C=load(['492'],{ MON:{esqueleto:{n:'Esqueleto',hp:5,dmg:1.5,xp:9,loot:{osso:2}},slime:{n:'Slime',hp:3,dmg:1,run:.4,loot:{gosma:1}}}, DG:null, dgTarget:p=>C.__t, dgKill:(m,p)=>{ C.DG.mon.splice(C.DG.mon.indexOf(m),1); }, dgFloor:()=>{}, dgGive:(p,L)=>{ given.push(L); return Object.keys(L).map(k=>k+L[k]); },
  drawMon(){}, drawParts63(){}, monDie(){}, monName:a=>a.elite?'Esqueleto elite':'Esqueleto', floatText:t=>fl.push(t), burst63(){}, cnt(){}, applyHit:(d,s)=>hits.push(d), monDmg:a=>a.dmg||1, bonus:()=>0, DG240:{inv:0},
  dgWalk:()=>true, dgMonAt:()=>null, inb:()=>true, walk:()=>true, bldAt:()=>null, animalGrid:{get:()=>null,set(){},delete(){}}, idx:(x,y)=>y*100+x, moveAnimal(a,x,y){ a.x=x; a.y=y; }, mkAnimal:(k,x,y)=>({kind:k,x,y,hp:3}), pick:a=>a[0], setInterval:()=>0, setTimeout:()=>0, VER214:'491' },process.argv[2]);
const U=C.window.__vila.u492;
// pura
const L=U.loot492({osso:2,seda:3},()=>.99); ok('saque extra de elite: 1,7× arredondado para cima, 10 moedas, sem gema no sorteio alto',L.osso===2&&L.seda===3&&L.moedas===10&&!L.gema,L);
ok('saque extra: gema quando o sorteio é baixo',U.loot492({},()=>.1).gema===1&&U.loot492({},()=>.1).moedas===4);
ok('nome no alvo troca o simples pelo completo',U.label492('Atacar: Esqueleto · use martelo','Esqueleto','Esqueleto elite')==='Atacar: Esqueleto elite · use martelo');
ok('nome igual fica como está',U.label492('Atacar: Slime','Slime','Slime')==='Atacar: Slime');
ok('linha',JSON.stringify(U.line492(1,1,1,0,3))==='[[2,1],[3,1],[4,1]]');
ok('anel sem o centro',U.ring492(5,5,1,true).length===8&&!U.inTiles492(U.ring492(5,5,1,true),5,5)&&U.inTiles492(U.ring492(5,5,1),5,5));
ok('direção principal',JSON.stringify(U.dir492(0,0,3,1))==='[1,0]'&&JSON.stringify(U.dir492(0,0,1,-4))==='[0,-1]');
// alvo da caverna ganha o nome de elite
C.DG={px:5,py:5,mon:[],ci:{t:2},loot:{}}; const m={kind:'esqueleto',x:6,y:5,elite:1,hp:5,max:5,dmg:2}; C.DG.mon.push(m); C.__t={k:'mon',m,label:'Atacar: Esqueleto'};
ok('alvo na caverna: "Esqueleto elite"',C.dgTarget({}).label==='Atacar: Esqueleto elite');
// saque a mais ao vencer elite na caverna
const p={bag:{},fame:0}; C.dgKill(m,p); ok('vencer elite na caverna dá saque a mais',given.length===1&&given[0].osso===2&&given[0].moedas>=4&&fl.some(t=>/^Elite!/.test(t)));
const m2={kind:'esqueleto',x:6,y:5,hp:5,max:5}; C.DG.mon.push(m2); C.dgKill(m2,p); ok('bicho comum na caverna: sem saque a mais',given.length===1);
// aviso no chão
C.__now=1000; const r=[]; U.tele492({tiles:[[5,5]],ms:500,hit:()=>r.push('acertou'),miss:()=>r.push('errou')}); C.__now=1200; U.tick492(); ok('antes da hora nada acontece',!r.length&&U.TEL492.length===1);
C.__now=1600; U.tick492(); ok('na hora: quem está na casa apanha',r[0]==='acertou'&&!U.TEL492.length);
U.tele492({tiles:[[7,7]],ms:100,hit:()=>r.push('acertou'),miss:()=>r.push('errou')}); C.__now=1800; U.tick492(); ok('fora da casa: erra',r[1]==='errou');
const src={kind:'slime',hp:1}; C.DG.mon.push(src); U.tele492({src,tiles:[[5,5]],ms:100,hit:()=>r.push('morto bateu')}); C.DG.mon.splice(C.DG.mon.indexOf(src),1); C.__now=2000; U.tick492(); ok('bicho morto antes da hora não bate',r.length===2);
// golpe no jogador
C.__me={x:5,y:5}; U.hurt492({dmg:2},1.5,true); ok('golpe na caverna: dano do bicho × multiplicador',hits[0]===3,hits);
C.DG240.inv=99999; const h0=hits.length; U.hurt492({dmg:2},1,true); ok('esquiva no tempo: não apanha',hits.length===h0); C.DG240.inv=0;
// bicho chamado na caverna
const a=U.add492('slime',5,5,true); ok('chamar bicho na caverna',a&&C.DG.mon.includes(a)&&a.sum492&&a.hp>=3);
ok('versão',C.VER214==='492');
report('elite na caverna 492');
