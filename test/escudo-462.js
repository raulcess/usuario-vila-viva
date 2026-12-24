// Parte 462: escudo e defender. Roda sem navegador. Uso: node test/escudo-462.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], hits=[]; const listeners={};
const C=load(['458','462'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}},clava:{n:'Clava',slot:'arma',b:{dmg:1}}}, MON:{urso:{n:'Urso'}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null,
  SLOTS:[['machado','Machado'],['arma','Arma'],['arco','Arco']], SLOTPIX111:{}, MAT111:[], KBA159:[['Space','Ação'],['ShiftLeft','Correr']],
  playerDmg0:p=>4, bonus:()=>0, melCd252:()=>600, r155:x=>x, MEL252:{t:0}, STA160:{v:100,tired:false,last:0}, input:{act:false},
  monHit(){}, huntHit59(){}, playerTarget:()=>({kind:'hunt'}), dgTarget:()=>null, dgAction(){}, drawMon(){}, doAction:()=>{ C.__acts=(C.__acts||0)+1; }, drawParts63(){}, lerp:(a,b)=>b,
  varBite(){}, applyHit:(d,s)=>hits.push(d), threat240:()=>null, typing:()=>false, MG:false, $:()=>null, document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){},getBoundingClientRect:()=>({})}),body:{appendChild(){}},getElementById:()=>null,querySelector:()=>null},
  addEventListener:(n,f)=>{ (listeners[n]=listeners[n]||[]).push(f); }, setInterval:()=>0,
  animalGrid:new Map(), idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  lastActAt:0, setTimeout:()=>0, tilePx:()=>32, SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, hiss(){}, VER214:'461' },process.argv[2]);
const U=C.window.__vila.u462; C.S.ctrl=1; C.S.inside=false;
ok('escudos e espaço novo',C.ITEMS.escudo_ferro.slot==='escudo'&&C.SLOTS.findIndex(s=>s[0]==='escudo')===2&&C.BONUS_TXT.blk462(.7).includes('70%'));
ok('duas mãos',U.twoHand462('clava')&&U.twoHand462('punhos_colosso')&&U.twoHand462('arpao_serpente')&&!U.twoHand462('espada')&&!U.twoHand462('lanca'));
ok('quanto bloqueia',U.blk462(.7,true,false)===.7&&U.blk462(.7,true,true)===.3&&U.blk462(0,false,false)===.15);
ok('frente e costas',U.front462(5,5,1,0,6,5)&&U.front462(5,5,1,0,5,6)&&!U.front462(5,5,1,0,4,5));
const p={id:1,x:5,y:5,fx:5,fy:5,face:[1,0],equip:{arma:'espada',escudo:'escudo_ferro'},bag:{}}; C.__me=p; const a={kind:'urso',x:6,y:5};
C.applyHit(2,a); ok('sem defender o golpe entra inteiro',hits.pop()===2);
U.start462('tab'); C.applyHit(2,a); ok('defendendo com escudo de ferro: 70% fica no escudo',Math.abs(hits.pop()-.6)<1e-9&&C.STA160.v===100-16);
const b={kind:'urso',x:4,y:5}; C.applyHit(2,b); ok('pelas costas não bloqueia',hits.pop()===2);
C.applyHit(2,null); ok('golpe sem atacante (raio, frio) não é bloqueado',hits.pop()===2);
p.equip.escudo='escudo_mithril'; const n0=hits.length; C.applyHit(1,a); ok('golpe pequeno some no escudo de mithril',hits.length===n0&&fl.includes('bloqueou!'));
C.STA160.v=5; C.applyHit(2,a); ok('sem fôlego a guarda quebra',hits.pop()===2&&!U.DF462.on&&fl.includes('Guarda quebrada!'));
ok('não levanta a guarda logo depois de quebrar',!U.start462('tab'));
C.STA160.v=100; U.DF462.brk=0; U.start462('tab'); C.__acts=0; C.doAction(); ok('defendendo não ataca',C.__acts===0); ok('defendendo anda mais devagar',C.bonus(p,'speed')===-.35);
U.stop462('tab'); C.doAction(); ok('soltou: ataca de novo',C.__acts===1);
p.equip.arma='clava'; ok('com clava (duas mãos) o escudo não conta',U.myBlk462(p)===.3);
ok('Tab aparece em Configurações',C.KBA159.some(k=>k[0]==='Tab'));
ok('versão',C.VER214==='462');
report('escudo e defender 462');
