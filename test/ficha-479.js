// Parte 479: ficha de combate. Roda sem navegador. Uso: node test/ficha-479.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const BON={dmg:3,def:2,luck:1,aspd:0,res_fogo:1};
const C=load(['458','479'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}},martelo_troll:{n:'Martelo do troll',slot:'arma',b:{dmg:4}}}, MON:{}, BOSS:{}, BONUS_TXT:{}, RANGED59:null,
  playerDmg0:p=>1+BON.dmg, bonus:(p,k)=>BON[k]||0, melCd252:()=>600, r155:x=>x, monHit(){}, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, monMax:()=>10,
  setInterval:()=>1, animalGrid:new Map(), idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText(){}, burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, hpMax:()=>12, bowDmg59:()=>3, bowRange59:()=>5, ficha111:()=>'<p>ficha</p>', help177:()=>'a<br>Na forja dá para b', VER214:'478' },process.argv[2]);
C.window.__vila.u462={myBlk462:p=>p.equip.escudo?.5:.3,twoHand462:w=>/martelo/.test(w||'')};
C.window.__vila.u468={pesoOf468:()=>'media',done468:()=>['couro'],SET468:{couro:{n:'Conjunto de couro'}}};
C.window.__vila.u469={RES469:{res_veneno:[],res_fogo:[],res_frio:[],res_lento:[]}};
C.window.__vila.u466={lv466:()=>3,xpOf466:()=>60,mul466:l=>1+.04*(l-1)};
const U=C.window.__vila.u479; const p={id:1,equip:{arma:'espada',escudo:'escudo_ferro',arco:'arco_curto'},items:['espada']};
const s=U.stats479(p);
ok('dano por golpe com maestria (4×1×1,08 → 4,5)',s.hit===4.5,s.hit);
ok('golpes por segundo da espada (1000/600)',Math.abs(s.aps-1000/600)<1e-9,s.aps);
ok('crítico: 10% + sorte 4% + maestria 5%',Math.round(s.crit*100)===19,s.crit);
ok('defesa, bloqueio e vida',s.def===2&&s.blk===.5&&s.hp===12);
ok('armadura e conjunto',s.peso==='media'&&s.sets[0]==='Conjunto de couro');
ok('resistência ao fogo',s.res.res_fogo===1&&!s.res.res_veneno);
ok('arco',s.bow.dmg===3&&s.bow.range===5);
p.equip.arma='martelo_troll'; const m=U.stats479(p); ok('martelo: golpe mais forte e mais lento',m.hit>s.hit&&m.aps<s.aps&&m.two===true,[m.hit,m.aps]);
const h=C.ficha111(p); ok('aparece na ficha',/<p>ficha<\/p>/.test(h)&&/Ficha de combate/.test(h)&&/Golpes por segundo/.test(h)&&/Bloqueio/.test(h)&&/fogo \(metade\)/.test(h)&&/escudo fica nas costas/.test(h),h);
ok('número com vírgula',U.fmt479(1.6666)==='1,7');
ok('guia explica',C.help177().includes('ficha de combate'));
ok('versão',C.VER214==='479');
report('ficha de combate 479');
