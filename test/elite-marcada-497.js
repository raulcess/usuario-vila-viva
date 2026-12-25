// Parte 497: elite marcada. Roda sem navegador. Uso: node test/elite-marcada-497.js [caminho/vila-viva.html]
const {ok,report}=require('./_prog'); const {mk}=require('./_monstros492');
let saved=null; const C=mk(['493','496','497'],{ mat346(){}, PFIELDS:[], OWN:[], enchHTML:()=>'', has:()=>true, pay(){}, loadFrom:()=>true, hour:()=>12, $:()=>({addEventListener(){}}),
  applyHit:(d,s)=>{ const p=C.__me; p.hp-=d; if(p.hp<=0){ p.hp=5; p.hurt=C.S.t+.1; } C.__hits.push(['golpe',d]); }, dirName:()=>'ao norte', snapshot:()=>({}), checkSave:r=>r, tough61(){}, mitems289:()=>[], W:1000 },process.argv[2]);
C.S.t=1; const N=C.window.__vila.u497; const p={id:1,x:20,y:5,face:[1,0],equip:{arma:'espada'},items:['espada'],bag:{},hp:3,name:'Ana',fame:0}; C.__me=p; C.S.ctrl=1;
ok('apelido estável',N.nick497('urso',4)===N.nick497('urso',4)&&N.NICK497.includes(N.nick497('urso',4)));
ok('prêmio cresce com as marcas',N.prize497(1).moedas===45&&N.prize497(3).moedas===75&&N.prize497(3).gema===4);
ok('limpa o save',N.clean497([{id:1,k:'urso',nick:'Sombra',tr:'veloz',x:3,y:4,n:9},{k:'nada',nick:'x'},null]).length===1&&N.clean497([{id:1,k:'urso',nick:'Sombra',n:9}])[0].n===3);
// derrubado por um elite
const a={id:7,kind:'urso',x:21,y:5,hp:20,vh:2,vd:1,elite:1,tr493:'veloz'}; C.S.animals.push(a); C.applyHit(5,a);
ok('elite que te derruba fica marcado',a.nem497&&C.S.nem497.length===1&&C.S.nem497[0].k==='urso');
ok('nome com apelido',C.monName(a)===a.nem497.nick+', Urso elite · Veloz',C.monName(a));
ok('fica mais forte',Math.abs(a.vh-2.5)<1e-9&&Math.abs(a.vd-1.15)<1e-9);
p.hp=3; C.S.t=2; C.applyHit(5,a); ok('derrubou de novo: marca 2',a.nem497.n===2);
const c={id:8,kind:'urso',x:22,y:5,hp:20}; C.S.animals.push(c); p.hp=3; C.S.t=3; C.applyHit(5,c); ok('bicho comum não marca',!c.nem497&&C.S.nem497.length===1);
p.hp=10; C.applyHit(1,{id:9,kind:'urso',elite:1}); ok('golpe que não derruba não marca',C.S.nem497.length===1);
// mapa
const items=C.mitems289([],[]); ok('aparece no mapa',items.some(i=>i.type==='elite497'&&i.n===a.nem497.nick));
// some e volta
const rec=C.S.nem497[0]; C.S.animals.splice(C.S.animals.indexOf(a),1); p.x=90; N.keep497(); const b=C.S.animals.find(o=>o.nem497); ok('se sumir, volta para o lugar dele com a mesma força',b&&b.nem497.id===rec.id&&b.elite&&b.tr493==='veloz'&&Math.abs(b.vh-1.25*1.25)<1e-9,b&&b.vh);
// save
const d=C.snapshot(); ok('vai no save',d.nem497&&d.nem497.length===1); C.S.nem497=[]; C.loadFrom(d); ok('volta do save',C.S.nem497.length===1&&C.S.nem497[0].nick===rec.nick);
// vencer
p.bag={}; C.monDie(b,p); ok('vencer dá prêmio e tira a marca',p.bag.moedas===60&&p.bag.gema===3&&p.bag.presa_elite===3&&!C.S.nem497.length,p.bag);
ok('no máximo 3 marcados',(()=>{ for(let i=0;i<5;i++){ const e={id:20+i,kind:'urso',x:30+i,y:5,hp:9,elite:1}; C.S.animals.push(e); p.hp=1; C.S.t+=1; C.applyHit(5,e); } return C.S.nem497.length===3; })());
ok('versão',C.VER214==='497');
report('elite marcada 497');
