// Parte 538: esquiva e golpe especial nas cavernas. Roda sem navegador. Uso: node test/caverna-esquiva-538.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const walls=new Set(['5,3']); const hurt=[]; let worldDodge=0, worldSig=0;
const C=load(['538'],{DG240:{cd:0,inv:0,n:0},DGCOST240:25,DGINV240:450,DGCD240:900,STA160:{v:100,tired:false,last:0},SG245:{cd:0,n:0},
  SIG245:{guarda:{n:'Empurrão com escudo',cd:8000},cacador:{n:'Tiro duplo',cd:6000}}, zz66:false, cnt(){}, burst63(){}, floatText(){}, shake63(){}, dgReveal(){}, updateHUD(){}, wear(){},
  dgWalk:(x,y)=>x>=0&&y>=0&&x<20&&y<20&&!walls.has(x+','+y), dgMonAt:(x,y)=>C.DG.mon.find(m=>m.x===x&&m.y===y),
  dgHurt273:(p,m,d)=>{ hurt.push([m.id,d]); m.hp-=d; }, dgStun273:(m,ms)=>{ m.st=ms; return true; }, playerDmg:()=>4, arrowType59:p=>p.bag.flecha>0?'flecha':null, bowDmg59:()=>3,
  dodge240(){ worldDodge++; return true; }, sig245(){ worldSig++; return true; }, threat240(){ return 'mundo'; }, setTimeout:f=>f()},FILE);
const U=C.window.__vila.u538; ok('carregou',!!U);
ok('pura: pula 2 casas para longe',JSON.stringify(U.spot538(5,5,6,5,null,()=>true))==='{"x":3,"y":5,"dx":-1,"dy":0}');
ok('pura: parede no meio, pula 1 de lado',(()=>{ const s=U.spot538(5,5,5,6,null,(x,y)=>!(x===5&&y===4)); return s&&s.x===3&&s.y===5; })());
const p={id:1,prof:'guarda',bag:{flecha:3},equip:{}}; C.__me=p; C.S.inside=null;
// fora da caverna: segue o de antes
C.DG=null; C.dodge240(); C.sig245(); ok('fora da caverna usa o de antes',worldDodge===1&&worldSig===1&&C.threat240(p)==='mundo');
// na caverna
const m1={id:7,x:6,y:5,hp:10}, m2={id:8,x:5,y:6,hp:10}; C.DG={px:5,py:5,face:[1,0],mon:[m1,m2]};
ok('ameaça na caverna é o monstro mais perto',C.threat240(p)===m1||C.threat240(p)===m2);
C.__now=1000; ok('esquiva funciona na caverna',C.dodge240()===true&&!(C.DG.px===5&&C.DG.py===5)&&C.DG240.inv===1450&&C.STA160.v===80);
ok('não esquiva para cima de monstro nem parede',!C.DG.mon.some(m=>m.x===C.DG.px&&m.y===C.DG.py)&&!walls.has(C.DG.px+','+C.DG.py));
C.__now=1100; ok('respeita a espera',C.dodge240()===false);
C.STA160.v=10; C.__now=5000; ok('sem fôlego avisa',C.dodge240()===false&&C.__toasts.some(t=>/Sem fôlego/.test(t))); C.STA160.v=100;
// armadura pesada gasta mais
C.window.__vila.u468={PESO468:{pesada:{dodge:1.5}},pesoOf468:()=>'pesada'}; p.equip.roupa='x'; ok('armadura pesada gasta mais fôlego',U.cost538(p)===38); p.equip.roupa=null;
// golpe especial do guarda: empurra e fere quem está colado
C.DG={px:5,py:5,face:[1,0],mon:[{id:9,x:6,y:5,hp:10},{id:10,x:9,y:9,hp:10}]}; C.__now=9000; ok('empurrão com escudo na caverna',C.sig245()===true&&hurt.some(h=>h[0]===9)&&C.DG.mon[0].x===8&&C.DG.mon[0].st===1200&&!hurt.some(h=>h[0]===10));
C.__now=9500; ok('golpe especial respeita a recarga',C.sig245()===false);
// caçador: dois tiros
p.prof='cacador'; p.equip.arco='arco'; C.SG245.cd=0; hurt.length=0; C.__now=20000; ok('tiro duplo na caverna gasta 1 flecha e acerta 2 vezes',C.sig245()===true&&hurt.length===2&&p.bag.flecha===2);
const h=fs.readFileSync(FILE,'utf8'); ok('botão de correr guarda o lugar nas cavernas',/b\.style\.visibility=DG\?'hidden':''/.test(h));
ok('versão',C.VER214==='538');
report('esquiva nas cavernas 538');
