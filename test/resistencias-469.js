// Parte 469: resistências. Roda sem navegador. Uso: node test/resistencias-469.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const hits=[], drag=[]; let tick=null;
const C=load(['469'],{ ITEMS:{colar_serpente:{n:'Colar',slot:'amuleto',b:{fish:2}},manto_aranha:{n:'Manto',slot:'roupa',b:{def:1}},couraca_dragao:{n:'Couraça',slot:'roupa',b:{def:6}},casaco_polar:{n:'Casaco',slot:'roupa',b:{warm:5}},botas_brejo:{n:'Botas',slot:'botas',b:{speed:.1}}},
  BONUS_TXT:{}, bonus:(e,k)=>{ let v=0; for(const s in e.equip){ const it=C.ITEMS[e.equip[s]]; if(it&&typeof it.b[k]==='number') v+=it.b[k]; } return v; }, renderSheet(){},
  varBite:(m,t)=>{ if(m.fx==='poison') t.poisT=C.__now+7000; if(m.fx==='slow') t.slowT=C.__now+4000; }, dragHurt:(t,d)=>drag.push(d), dg152Tick(){}, applyHit:(d,s)=>hits.push(d),
  setInterval:f=>{ tick=f; return 1; }, floatText(){}, setTimeout:()=>0, VER214:'468' },process.argv[2]);
const U=C.window.__vila.u469; C.S.ctrl=1;
ok('itens ganharam resistência',C.ITEMS.colar_serpente.b.res_veneno===1&&C.ITEMS.couraca_dragao.b.res_fogo===1&&C.BONUS_TXT.res_veneno(1).includes('metade'));
ok('quanto sobra',U.left469(0)===1&&U.left469(1)===.5&&U.left469(2)===0);
const p={id:1,x:5,y:5,equip:{amuleto:'colar_serpente'}}; C.__me=p; C.__now=1000;
C.varBite({fx:'poison'},p); ok('uma peça: veneno dura metade',p.poisT===1000+3500,p.poisT);
p.equip.roupa='manto_aranha'; C.varBite({fx:'poison'},p); ok('duas peças: imune',p.poisT===0);
p.equip={botas:'botas_brejo'}; C.varBite({fx:'slow'},p); ok('lentidão dura metade',p.slowT===1000+2000);
p.equip={roupa:'couraca_dragao'}; C.dragHurt(p,4); ok('fogo do dragão pela metade',drag.pop()===2);
p.equip={roupa:'casaco_polar'}; ok('frio conta como roupa quente',C.bonus(p,'warm')===5+2);
// caverna
C.DG={px:2,py:2,poi152:{t:1,n:6,d:.5},slow152:2,tel152:[]}; p.equip={amuleto:'colar_serpente',botas:'botas_brejo'}; tick(); ok('caverna: veneno e teia pela metade',C.DG.poi152.n===3&&C.DG.slow152===1);
C.DG=null; C.S.fg456=[{x:5,y:5}]; p.equip={roupa:'couraca_dragao'}; C.applyHit(.5); ok('rastro da mula queima menos',hits.pop()===.25);
ok('Mochila mostra resistências',U.resHTML469({equip:{roupa:'couraca_dragao'}}).includes('fogo (metade)'));
ok('versão',C.VER214==='469');
report('resistências 469');
