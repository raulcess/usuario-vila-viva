// Parte 467: luvas e braçadeiras. Roda sem navegador. Uso: node test/maos-467.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const C=load(['458','467'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}}}, MON:{}, BOSS:{}, BONUS_TXT:{}, RANGED59:null, SLOTS:[['arma','Arma'],['escudo','Escudo'],['chapeu','Chapéu']], SLOTPIX111:{}, MAT111:[],
  playerDmg0:p=>4, bonus:(e,k)=>{ let v=0; for(const s in e.equip){ const it=C.ITEMS[e.equip[s]]; if(it&&it.b[k]) v+=it.b[k]; } return v; }, melCd252:()=>600, r155:x=>x, monHit(){}, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){},
  animalGrid:new Map(), idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText(){}, burst63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, VER214:'466' },process.argv[2]);
const U=C.window.__vila.u467;
ok('espaço Mãos depois do Escudo',C.SLOTS.findIndex(s=>s[0]==='maos')===2);
ok('seis peças com receita',Object.keys(U.HAND467).every(k=>C.ITEMS[k]&&C.ITEMS[k].slot==='maos'&&C.ITEMS[k].cost&&C.ITEMS[k].at));
ok('teto de 30%',U.aspd467([.12,.08,.2])===.3&&Math.abs(U.aspd467([.08])-.08)<1e-9);
const p={id:1,equip:{arma:'espada',maos:'luvas_couro'}}; ok('luvas de couro: espada 0,6 s → 0,55 s',C.melCd252(p)===552,C.melCd252(p));
p.equip.maos='manoplas_aco'; ok('manoplas: empurrão e texto',C.bonus(p,'push')===1&&C.BONUS_TXT.push(1).includes('2 casas'));
ok('versão',C.VER214==='467');
report('luvas e braçadeiras 467');
