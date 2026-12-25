// Parte 496: saque de elite e reforço na forja. Roda sem navegador. Uso: node test/saque-elite-496.js [caminho/vila-viva.html]
const {ok,report}=require('./_prog'); const {mk}=require('./_monstros492');
const mats=[]; const C=mk(['496'],{ mat346:(k,n)=>mats.push(k), PFIELDS:[], OWN:[], enchHTML:()=>'', has:(b,c)=>Object.keys(c).every(k=>(b[k]||0)>=c[k]), pay:(b,c)=>{ for(const k in c) b[k]-=c[k]; }, loadFrom:()=>true, hour:()=>12, $:()=>({addEventListener(){}}), hpMax:()=>10, hpOf:p=>p.hp },process.argv[2]);
const R=C.window.__vila.u496; const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'espada'},items:['espada','lanca'],bag:{},hp:5}; C.__me=p; C.S.ctrl=1;
ok('6 materiais registrados',mats.length===6&&mats.includes('presa_elite')&&mats.includes('lasca_elite'));
ok('material pelo tipo do bicho',R.mat496('urso')==='presa_elite'&&R.mat496('golem')==='placa_elite'&&R.mat496('slime')==='gosma_elite'&&R.mat496('esqueleto')==='osso_elite'&&R.mat496('aranha')==='lasca_elite');
ok('quantos caem',R.n496(false,()=>.9)===1&&R.n496(false,()=>.1)===2&&R.n496(true,()=>.9)===2&&R.n496(true,()=>.1)===3);
ok('custo por nível',JSON.stringify(R.cost496('presa_elite',2))==='{"moedas":30,"presa_elite":4}');
ok('nível só do mesmo tipo',R.lvOf496({k:'feroz',lv:2},'feroz')===2&&R.lvOf496({k:'feroz',lv:2},'leve')===0);
// saque no mundo
const L={carne:3}; C.eliteLoot61(L,{kind:'urso',elite:1}); ok('elite no mundo deixa o material',L.presa_elite>=1);
const L2={}; C.eliteLoot61(L2,{kind:'golem',elite:1,mboss:1}); ok('ancestral deixa 2 ou 3',L2.placa_elite>=2);
// saque na caverna
C.DG={px:1,py:1,mon:[],loot:{}}; const m={kind:'slime',x:2,y:1,elite:1}; C.DG.mon.push(m); C.dgKill(m,p); ok('elite na caverna deixa o material',p.bag.gosma_elite>=1);
// forja
p.bag={presa_elite:2,moedas:15}; ok('reforço Feroz 1',R.put496(p,'espada','presa_elite')&&p.ref496.espada.k==='feroz'&&p.ref496.espada.lv===1&&p.bag.presa_elite===0);
ok('sem material: não reforça',!R.put496(p,'espada','presa_elite'));
const html=R.refHTML496(p); ok('forja mostra o reforço da arma',/Feroz 1/.test(html)&&/data-ref496/.test(html));
// efeitos
const a={id:3,kind:'aranha',x:6,y:5,hp:40,vh:8}; C.S.animals.push(a); C.monHit(p,a,{x:6,y:5}); ok('Feroz 1: +6% de dano (4×1,06 → 4)',40-a.hp===4);
p.ref496.espada={k:'caca',lv:3}; a.elite=1; const h=a.hp; C.monHit(p,a,{x:6,y:5}); ok('de Caça 3 em elite: +30% (4×1,3 → 5)',h-a.hp===5,h-a.hp);
p.ref496.espada={k:'firme',lv:2}; ok('Firme 2: +1 de defesa',C.bonus(p,'def')===1);
p.ref496.espada={k:'leve',lv:3}; ok('Leve 3: golpe 12% mais rápido',Math.abs(C.bonus(p,'aspd')-.12)<1e-9);
p.ref496.espada={k:'vivo',lv:2}; p.hp=5; a.elite=0; C.__now=5000; C.monHit(p,a,{x:6,y:5}); ok('Vivo 2: cura 0,5 ao acertar',p.hp===5.5,p.hp);
ok('limpa o save',JSON.stringify(R.clean496({espada:{k:'feroz',lv:9},xx:{k:'feroz',lv:1},lanca:{k:'nada',lv:1}}))==='{"espada":{"k":"feroz","lv":3}}');
ok('versão',C.VER214==='496');
report('saque de elite 496');
