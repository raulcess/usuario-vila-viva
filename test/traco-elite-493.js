// Parte 493: traço de elite. Roda sem navegador. Uso: node test/traco-elite-493.js [caminho/vila-viva.html]
const {ok,report}=require('./_prog'); const {mk}=require('./_monstros492');
const C=mk(['493'],{},process.argv[2]); const R=C.window.__vila.u493, U=C.window.__vila.u458; const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'espada'},bag:{},hp:10}; C.__me=p; C.S.ctrl=1;
ok('8 traços',R.KEYS493.length===8);
ok('sorteio estável',R.pick493('javali',7)===R.pick493('javali',7));
const seen=new Set(); for(let i=0;i<200;i++) seen.add(R.pick493('urso',i)); ok('os 8 aparecem no sorteio',seen.size===8);
ok('só elite comum tem traço',R.trait493({kind:'javali',elite:1,id:1})&&!R.trait493({kind:'javali',id:1})&&!R.trait493({kind:'javali',elite:1,mboss:1,id:1})&&!R.trait493({kind:'javali',elite:1,boss:1,id:1}));
ok('nome com o traço',C.monName({kind:'javali',elite:1,id:3,tr493:'veloz'})==='Javali elite · Veloz');
ok('blindado: corte 0,55, impacto 0,8',R.armMul493('corte')===.55&&R.armMul493('impacto')===.8);
// Blindado
const b={id:2,kind:'aranha',x:6,y:5,hp:40,vh:8,elite:1,tr493:'blindado',face:-1}; C.S.animals.push(b); C.monHit(p,b,{x:6,y:5}); ok('Blindado leva menos dano (4×0,55 → 2)',40-b.hp===2,40-b.hp); ok('armadura começa em 35% da vida e gasta',b.ar493===12,b.ar493);
for(let i=0;i<8;i++) C.monHit(p,b,{x:6,y:5}); ok('armadura quebra e o dano volta ao normal',b.ar493===0&&C.__fl.includes('armadura quebrou!'));
const h=b.hp; C.monHit(p,b,{x:6,y:5}); ok('depois de quebrar: dano cheio',h-b.hp===4,h-b.hp);
// Furioso
const f={id:3,kind:'urso',x:6,y:6,hp:4,vh:1,elite:1,tr493:'furioso'}; C.monStep(f,.1); ok('Furioso com metade da vida: +40% de dano',f.fu493===1&&Math.abs(f.vd-1.4)<1e-9&&C.__fl.includes('Furioso!'));
// Veloz
const v={id:4,kind:'javali',x:7,y:7,hp:4,elite:1,tr493:'veloz'}; let dtSeen=0; const st=C.monStep; ok('Veloz anda mais rápido',R.fast493(v)===1.35);
// Venenoso / Sanguessuga na mordida
C.__vb=[]; C.varBite({id:5,kind:'urso',elite:1,tr493:'venenoso',hp:9},p); ok('Venenoso: a mordida envenena',C.__vb.includes('venenosa'),C.__vb);
const s={id:6,kind:'urso',elite:1,tr493:'sanguessuga',hp:5,vh:1}; C.varBite(s,p); ok('Sanguessuga: cura 12% da vida ao morder',s.hp===6,s.hp);
// Chamador
const n0=C.S.animals.length; const ch={id:7,kind:'javali',x:20,y:20,hp:30,vh:8,elite:1,tr493:'chamador'}; C.S.animals.push(ch); C.monHit(p,ch,{x:20,y:20}); ok('Chamador chama 2 bichos iguais no primeiro golpe',C.S.animals.filter(a=>a.kind==='javali'&&a.sum492).length===2);
C.monHit(p,ch,{x:20,y:20}); ok('Chamador chama só uma vez',C.S.animals.filter(a=>a.kind==='javali'&&a.sum492).length===2);
// Espinhoso
C.__hits.length=0; const e={id:8,kind:'aranha',x:6,y:4,hp:30,vh:6,elite:1,tr493:'espinhoso'}; C.S.animals.push(e); C.__now=10000; C.monHit(p,e,{x:6,y:4}); ok('Espinhoso devolve um quarto do golpe de perto',C.__hits.some(h=>h[0]==='golpe'&&h[1]===1),C.__hits);
// Explosivo
const B=C.window.__vila.u492; const x={id:9,kind:'urso',x:5,y:6,hp:1,elite:1,tr493:'explosivo'}; C.S.animals.push(x); C.__hits.length=0; C.__now=20000; C.monHit(p,x,{x:5,y:6}); ok('Explosivo: ao cair marca o chão em volta',B.TEL492.length===1&&C.__fl.includes('vai explodir!'));
C.__now=21200; C.S.center={x:100,y:100}; p.x=5; p.y=5; B.tick492(); ok('quem ficou perto apanha 1,6× o dano',C.__hits.some(h=>h[0]==='golpe'&&h[1]===2.4),C.__hits);
// caverna: veloz e furioso
C.DG={px:2,py:2,mon:[],ci:{t:1},floor:1}; const m={id:1,kind:'aranha',x:3,y:2,hp:3,max:10,dmg:1,elite:1,tr493:'furioso',speed:.4,bite:1,cd:1}; C.DG.mon.push(m); C.dgMonsters(p,.1); ok('caverna: Furioso fica mais forte',m.fu493===1&&Math.abs(m.dmg-1.4)<1e-9);
ok('versão',C.VER214==='493');
report('traço de elite 493');
