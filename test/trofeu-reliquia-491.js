// Parte 491: troféus e relíquias com golpe. Roda sem navegador. Uso: node test/trofeu-reliquia-491.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], tt=[], hits=[], POST=[], CAT={}, GRP=[['blocos','Blocos']]; let extra=0, stun=0;
const ITEMS={presa_rei:{n:'Presa do Rei Javali'},adaga_cobra:{n:'Adaga da Cobra-rainha'},capa_vampiro:{n:'Capa do Conde Morcego'},elmo_ossudo:{n:'Elmo do Cavaleiro Ossudo'},martelo_troll:{n:'Martelo do Rei Troll'},mascara_saqueador:{n:'Máscara'}};
const C=load(['491'],{ window:{__vila:{u458:{POST458:POST,extraHit458:()=>{ extra++; },stun458:()=>{ stun++; return true; },hostile458:()=>true}}}, ITEMS, BOSS:{javali:{n:'Rei Javali'},cobra:{n:'Cobra-rainha'}}, MON:{javali:{n:'Javali'}},
  GRP136:GRP, cat136:()=>CAT, src137:()=>'base', srcShort137:()=>'b', piece136(){}, drawMon(){}, bestHTML225:()=>'<b>bichos</b>', monDie:(a)=>{ C.S.animals.splice(C.S.animals.indexOf(a),1); }, dgKill(){}, applyHit:d=>hits.push(d),
  hpOf:p=>p.hp, hpMax:p=>p.max, floatText:t=>fl.push(t), toast:m=>tt.push(m), burst63(){}, sfx(){}, fmt155:x=>x, setTimeout:(f)=>{ f(); return 0; }, VER214:'490' },process.argv[2]);
const U=C.window.__vila.u491; C.S.ctrl=1; C.S.animals=[]; C.lobby=false; C.__now=1000;
ok('todas as relíquias de chefe têm golpe',Object.keys(U.ECO491).length>=40&&Object.values(U.ECO491).every(e=>U.TXT491[e[0]]&&e[2]));
ok('troféus na decoração',GRP.some(g=>g[0]==='trofeus')&&CAT.trofeu_javali&&CAT.trofeu_cobra.g==='trofeus'&&C.src137('trofeu_javali').includes('Rei Javali'));
ok('primeiro troféu sempre, depois 20%',U.trophy491(false,.9)&&U.trophy491(true,.1)&&!U.trophy491(true,.5));
ok('golpe só quando sorteia e esfriou',U.roll491(.2,.1,0,5)&&!U.roll491(.2,.3,0,5)&&!U.roll491(.2,.1,9,5));
ok('proteção só com a vida baixa',U.guard491(4,10,2,0,5)&&!U.guard491(9,10,2,0,5)&&!U.guard491(4,10,2,9,5));
const p={id:1,x:5,y:5,hp:10,max:10,bag:{},equip:{amuleto:'presa_rei'},items:['presa_rei']}; C.__me=p;
const a={kind:'javali',x:6,y:5,hp:9}; C.S.animals.push(a); const Mr=Math.random; Math.random=()=>0;
POST[0]({p,a,dmg:2,killed:false}); ok('Presa do Rei Javali: investida extra',extra===1&&fl.includes('Investida do Rei Javali!'));
p.equip={arma:'adaga_cobra'}; POST[0]({p,a,dmg:2,killed:false}); ok('Adaga da Cobra-rainha envenena',a.hp<9&&fl.includes('envenenado!'));
p.equip={roupa:'capa_vampiro'}; p.hp=5; POST[0]({p,a,dmg:4,killed:false}); ok('Capa do Conde Morcego suga vida',p.hp>5);
p.equip={arma:'martelo_troll'}; const b={kind:'javali',x:7,y:5,hp:9}; C.S.animals.push(b); POST[0]({p,a,dmg:2,killed:false}); ok('Martelo do Rei Troll acerta em volta',b.hp<9);
Math.random=Mr;
p.equip={chapeu:'elmo_ossudo'}; p.hp=3; C.applyHit(2); ok('Elmo segura o golpe com a vida baixa',hits.length===0&&fl.includes('Juramento do Cavaleiro!')); C.applyHit(2); ok('só uma vez a cada 2 minutos',hits.length===1);
p.equip={chapeu:'mascara_saqueador'}; const c={kind:'javali',x:8,y:5,hp:0,boss:true}; C.S.animals.push(c); C.monDie(c,p); ok('Máscara: moedas a mais',p.bag.moedas===2);
ok('chefe dá troféu',p.dc137&&p.dc137.trofeu_javali===1&&tt.some(t=>/Troféu: Rei Javali/.test(t)));
const h=C.bestHTML225(p); ok('Bestiário lista relíquias e golpes',/Relíquias de chefe/.test(h)&&/Presa do Rei Javali/.test(h));
ok('versão',C.VER214==='491');
report('troféu e relíquia 491');
