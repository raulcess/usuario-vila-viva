// Parte 468: armadura leve, média e pesada, e conjuntos. Roda sem navegador. Uso: node test/armadura-468.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
let dodged=0;
const C=load(['468'],{ ITEMS:{armadura_couro:{n:'Armadura de couro',slot:'roupa',b:{def:2,warm:1}},botas:{n:'Botas de couro',slot:'botas',b:{speed:.15}},armadura_bronze:{n:'Armadura de bronze',slot:'roupa',b:{def:3}},couraca_dragao:{n:'Couraça',slot:'roupa',b:{def:6}},capa:{n:'Capa',slot:'roupa',b:{warm:1}},manto_troll:{n:'Manto',slot:'roupa',b:{def:2,warm:3}},casaco:{n:'Casaco',slot:'roupa',b:{def:1}}},
  BONUS_TXT:{}, bonus:(e,k)=>{ let v=0; for(const s in e.equip){ const it=C.ITEMS[e.equip[s]]; if(it&&typeof it.b[k]==='number') v+=it.b[k]; } return v; }, renderSheet(){},
  dodge240:()=>{ dodged++; C.STA160.v-=25; return true; }, DGCOST240:25, DG240:{cd:0}, STA160:{v:100,tired:false}, setTimeout:()=>0, VER214:'467' },process.argv[2]);
const U=C.window.__vila.u468; C.S.ctrl=1;
ok('peso pela defesa',U.peso468(6)==='pesada'&&U.peso468(4)==='pesada'&&U.peso468(3)==='media'&&U.peso468(1)==='leve'&&U.peso468(0)==='leve');
ok('peças novas',['capuz_couro','elmo_bronze','grevas_bronze','elmo_mithril','botas_mithril'].every(k=>C.ITEMS[k]));
ok('texto: peso e conjunto',C.ITEMS.couraca_dragao.b.peso468==='pesada'&&C.ITEMS.capa.b.peso468===undefined&&C.ITEMS.armadura_couro.b.set468==='couro'&&C.BONUS_TXT.set468('couro').includes('3 peças'));
ok('conjunto completo',JSON.stringify(U.sets468(['armadura_couro','botas','capuz_couro','x']))==='["couro"]'&&U.sets468(['armadura_couro','botas']).length===0);
const p={id:1,equip:{roupa:'armadura_couro',botas:'botas',chapeu:'capuz_couro'}}; C.__me=p;
ok('conjunto de couro: +1 defesa (2+1+1)',C.bonus(p,'def')===4,C.bonus(p,'def'));
ok('velocidade: botas + conjunto + roupa média',Math.abs(C.bonus(p,'speed')-.23)<1e-9,C.bonus(p,'speed'));
p.equip={roupa:'couraca_dragao'}; ok('pesada deixa mais lento',Math.abs(C.bonus(p,'speed')+.08)<1e-9);
C.STA160.v=100; C.dodge240(); ok('pesada: esquiva gasta 25+13',C.STA160.v===62,C.STA160.v);
C.STA160.v=30; const d0=dodged; ok('pesada sem fôlego suficiente não esquiva',C.dodge240()===false&&dodged===d0);
p.equip={roupa:'casaco'}; C.STA160.v=100; C.dodge240(); ok('leve: esquiva gasta 25−5',C.STA160.v===80,C.STA160.v);
p.equip={}; C.STA160.v=100; C.dodge240(); ok('sem roupa conta como leve',C.STA160.v===80);
ok('Mochila mostra conjunto',U.setHTML468({items:['armadura_couro'],equip:{roupa:'armadura_couro'}}).includes('Conjunto de couro · 1/3'));
ok('versão',C.VER214==='468');
report('armadura e conjuntos 468');
