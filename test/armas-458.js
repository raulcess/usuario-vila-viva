// Parte 458: categorias de arma. Roda sem navegador. Uso: node test/armas-458.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const grid=new Map(); const fl=[];
const C=load(['458'],{ ITEMS:{clava:{n:'Clava',slot:'arma',b:{dmg:1}},lanca:{n:'Lança',slot:'arma',b:{dmg:2}},espada:{n:'Espada',slot:'arma',b:{dmg:3}},adaga_cobra:{n:'Adaga',slot:'arma',b:{dmg:5}},arco_negro:{n:'Arco',slot:'arma',b:{dmg:3}},gorro:{n:'Gorro',slot:'chapeu',b:{warm:1}}},
  MON:{urso:{n:'Urso'},golem:{n:'Golem'},morcego:{n:'Morcego'},slime:{n:'Slime'},neutro:{n:'X',neutral:1}}, BOSS:{}, BONUS_TXT:{dmg:n=>'golpe '+n}, RANGED59:null,
  playerDmg0:p=>1+((p.bn&&p.bn.dmg)||0), bonus:(e,k)=>(e.bn&&e.bn[k])||0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2),
  monHit:(p,a,t)=>{ let d=C.playerDmg0(p); const L=C.bonus(p,'luck'); C.__lastCritLuck=L; const crit=C.__crit!=null?C.__crit:Math.random()<.1+L*.04; if(crit) d*=2; a.hp-=C.r155(d); if(a.hp<=0) C.S.animals.splice(C.S.animals.indexOf(a),1); },
  huntHit59:(p,t)=>{}, playerTarget:p=>null, dgTarget:p=>null, dgAction:p=>{}, drawMon(){}, animalGrid:{get:i=>grid.get(i)}, idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null,
  dgWalk:()=>true, dgMonAt:()=>null, floatText:t=>fl.push(t), burst63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind, lastActAt:0, doAction(){}, setTimeout:(f)=>0, tilePx:()=>32, VER214:'457' },process.argv[2]);
const U=C.window.__vila.u458; C.S.animals=[]; C.S.ctrl=1;
ok('categorias pela chave',U.catOf458('lanca_osso')==='lanca'&&U.catOf458('martelo_troll')==='martelo'&&U.catOf458('clava')==='martelo'&&U.catOf458('adaga_venenosa')==='adaga'&&U.catOf458('faca_chifre')==='adaga'&&U.catOf458('punhos_colosso')==='punhos'&&U.catOf458('arco_negro')==='arco'&&U.catOf458('espada_dragao')==='espada'&&U.catOf458('lamina_brasa')==='espada'&&U.catOf458('arpao_serpente')==='lanca');
ok('fraquezas',U.weak458('golem','impacto')===1.5&&U.weak458('golem','corte')===.75&&U.weak458('ls_morcego','perfura')===1.5&&U.weak458('slime','corte')===1.25&&U.weak458('urso','corte')===1.25&&U.weak458('dragao','corte')===1);
ok('recarga pela categoria e luvas',U.cd458('espada',0)===600&&U.cd458('martelo',0)===950&&U.cd458('adaga',0)===450&&U.cd458(null,0)===900&&U.cd458('espada',.1)===540&&U.cd458('espada',.9)===420);
ok('pelas costas',U.costas458(5,1,4)&&!U.costas458(5,1,6)&&!U.costas458(5,0,4));
ok('linha para no bloqueio',U.line458(0,0,1,0,3,(x)=>x!==1).length===1&&U.line458(0,0,1,0,3,()=>true).length===3);
const p={id:1,x:5,y:5,face:[1,0],equip:{},bn:{}};
ok('soco 0,9 s; martelo 0,95 s',C.melCd252(p)===900&&(p.equip.arma='clava',C.melCd252(p)===950));
// dano com categoria e fraqueza
const g={kind:'golem',x:6,y:5,hp:50,face:-1}; C.S.animals.push(g); C.__crit=false; p.equip.arma='clava'; C.monHit(p,g,{x:6,y:5}); ok('martelo no golem: 1×1,6×1,5 = 2,4 → 2,5',50-g.hp===2.5,50-g.hp);
const g2={kind:'golem',x:6,y:5,hp:50,face:-1}; C.S.animals.push(g2); p.equip.arma='espada'; C.monHit(p,g2,{x:6,y:5}); ok('espada no golem: 1×0,75 → 1 (arredonda)',50-g2.hp===1,50-g2.hp);
const u={kind:'urso',x:6,y:5,hp:50,face:-1}; C.S.animals.push(u); p.equip.arma='adaga_cobra'; C.__crit=null; C.monHit(p,u,{x:6,y:5}); ok('adaga soma crítico no sorteio deste golpe',Math.abs(C.__lastCritLuck-3.75)<1e-9,C.__lastCritLuck);
ok('fora do golpe a sorte é normal',C.bonus(p,'luck')===0);
const u2={kind:'urso',x:6,y:5,hp:50,face:1}; C.S.animals.push(u2); C.__crit=false; C.monHit(p,u2,{x:4,y:5}); ok('adaga pelas costas: 0,75×1,25×1,5 = 1,4 → 1,5',50-u2.hp===1.5&&fl.includes('pelas costas!'),50-u2.hp);
// golpe com arco do sorteio não mexe
C.RANGED59={dmg:3}; const u3={kind:'urso',x:6,y:5,hp:50}; C.S.animals.push(u3); C.monHit(p,u3,{x:6,y:5}); ok('flecha não usa categoria',50-u3.hp===1,50-u3.hp); C.RANGED59=null;
// alcance da lança
p.equip.arma='lanca'; const far={kind:'urso',x:7,y:5,hp:9}; grid.set(C.idx(7,5),far); const t=C.playerTarget(p); ok('lança acerta 2 casas à frente',t&&t.kind==='hunt'&&t.x===7&&t.far458===2,t);
p.equip.arma='espada'; ok('espada não alcança 2 casas',C.playerTarget(p)===null);
grid.set(C.idx(7,5),{kind:'neutro',x:7,y:5,hp:9}); p.equip.arma='lanca'; ok('bicho que não briga não vira alvo',C.playerTarget(p)===null);
// ganchos
let pre=0,post=null; U.PRE458.push(c=>{ pre++; c.k*=2; }); U.POST458.push(c=>{ post=c; });
const s1={kind:'slime',x:6,y:5,hp:50}; C.S.animals.push(s1); p.equip.arma='espada'; C.monHit(p,s1,{x:6,y:5}); ok('PRE dobra e POST recebe o dano',pre===1&&post&&post.dmg===2.5&&!post.killed,post&&post.dmg);
const before=pre; U.extraHit458(p,{kind:'slime',x:6,y:6,hp:50},.5); ok('golpe extra não chama PRE',pre===before);
ok('texto do item mostra a categoria',C.BONUS_TXT.cat458('lanca').startsWith('Lança: alcança')&&C.ITEMS.lanca.b.cat458==='lanca'&&!C.ITEMS.gorro.b.cat458&&C.BONUS_TXT.dmg(3)==='dano +3');
ok('tonto: chefe não fica',U.stun458({kind:'urso',boss:1},1000)===false&&(()=>{ const a={kind:'urso'}; return U.stun458(a,1400)&&a.bite===1.4; })());
ok('versão',C.VER214==='458');
report('categorias de arma 458');
