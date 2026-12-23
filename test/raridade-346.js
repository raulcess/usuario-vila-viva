// Parte 346: raridade e dificuldade das criaturas (e a base das criaturas novas). Roda sem navegador.
// Uso: node test/raridade-346.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const a=html.indexOf('// ===== Parte 346:'), b=html.indexOf("console.warn('Parte 346'",a); const blk=html.slice(a,html.indexOf('\n',b));
const canvas=()=>({getContext:()=>({fillRect(){}}),toDataURL:()=>'data:x'});
const spawned=[]; let rnd=0;
const ctx={ Math:Object.create(Math), Object, String, console, window:{}, document:{createElement:canvas}, setInterval:()=>0,
  RARN:['comum','incomum','rara','épica','única'], PROD:{}, LABEL:{}, WEIGHT:{}, VALUE:{}, RES:[], ICONS:{}, RECIPES:[], MON:{}, MONK:[], MON_HPX:1.7, SPR202:{}, MONX:{}, FLY202:{}, NIGHT62:new Set(), H225:{}, SPOT203:{}, BOSS:{},
  draw202(){}, risk225:m=>['médio','#e8c34a'], monDaily(){ spawned.push('dia0'); }, monNight(){ spawned.push('noite0'); }, role:'solo', S:{day:20,season:3,animals:[]},
  monCount:k=>ctx.S.animals.filter(x=>x.kind===k).length, spawnMon:k=>{ const x={kind:k}; ctx.S.animals.push(x); spawned.push(k); return x; }, pack203(){ spawned.push('pack'); }, addLog(){} };
ctx.Math.random=()=>rnd;
vm.createContext(ctx); vm.runInContext(blk,ctx); const U=ctx.window.__vila.u346;
// dificuldade e raridade
ok('dificuldade pela vida × dano',U.dif346({hp:6,dmg:1})===1&&U.dif346({hp:10,dmg:1.5})===2&&U.dif346({hp:30,dmg:1.5})===3&&U.dif346({hp:60,dmg:1.8})===4&&U.dif346({hp:100,dmg:3})===5);
ok('neutro e sem dano é ★',U.dif346({hp:50,dmg:0})===1&&U.dif346({hp:50,dmg:2,neutral:1})===1);
ok('quem tem dificuldade própria usa a sua',U.dif346({hp:3,dmg:1,dif:4})===4);
ok('estrelas cheias e vazias',U.stars346(3)==='★★★☆☆'&&U.stars346(9)==='★★★★★'&&U.stars346(0)==='★☆☆☆☆');
ok('mais rara nasce menos',U.rmul346(0)>U.rmul346(1)&&U.rmul346(1)>U.rmul346(2)&&U.rmul346(2)>U.rmul346(3)&&U.rmul346(3)>U.rmul346(4));
let r=ctx.risk225({hp:10,dmg:1.5}); ok('bestiário: perigo ganha estrelas',r[0]==='médio ★★☆☆☆'&&r[1]==='#e8c34a',r);
r=ctx.risk225({hp:10,dmg:1.5,dif:3,rar:2}); ok('bestiário: criatura nova mostra a raridade',r[0]==='médio ★★★☆☆ · rara',r);
// material e criatura
U.mat346('carapaca','Carapaça','concha','#c8482a','#6a2010',9);
ok('material novo tem nome, ícone, peso e valor',ctx.PROD.carapaca.n==='Carapaça'&&ctx.LABEL.carapaca==='Carapaça'&&ctx.ICONS.carapaca==='data:x'&&ctx.WEIGHT.carapaca>0&&ctx.VALUE.carapaca===3&&ctx.RES.includes('carapaca'));
U.mat346('carapaca','Outra','pele','#000',null,1); ok('material repetido não troca o nome',ctx.PROD.carapaca.n==='Carapaça'&&ctx.RES.filter(k=>k==='carapaca').length===1);
const spr={p:{o:'#000'},f:[['.'.repeat(16)]]};
U.new346('bicho',{m:{n:'Bicho',hp:10,dmg:1,loot:{carapaca:1}},spr,rar:1,dif:2,onde:'praias',spot:()=>true,fly:1,night:1,boss:{n:'Rei Bicho'}});
const M=ctx.MON.bicho; ok('criatura nova entra no jogo com a vida ajustada',M&&M.hp===17&&ctx.MONK.includes('bicho')&&M.rar===1&&M.dif===2);
ok('desenho, voo, noite, onde, lugar e chefe registrados',ctx.SPR202.bicho===spr&&ctx.MONX.bicho===ctx.draw202&&ctx.FLY202.bicho&&ctx.NIGHT62.has('bicho')&&ctx.H225.bicho==='praias'&&ctx.SPOT203.bicho&&ctx.BOSS.bicho.n==='Rei Bicho');
ok('o desenho original fica intacto (vida não é ajustada duas vezes)',U.new346('b2',{m:{n:'B2',hp:10,dmg:1}})&&ctx.MON.b2.hp===17);
// aparecer
U.new346('dia',{m:{n:'D',hp:4,dmg:1},rar:0}); U.new346('noturno',{m:{n:'N',hp:4,dmg:1},rar:0}); U.new346('raro',{m:{n:'R',hp:4,dmg:1},rar:4});
U.rule346('dia',{day:3,want:3,pack:1}); U.rule346('noturno',{day:3,want:2,night:1}); U.rule346('raro',{day:3,want:1,chance:.5}); U.rule346('inverno',{day:1,want:1,season:[3]});
spawned.length=0; rnd=0; ctx.monDaily(); ok('de dia: roda o de antes e nasce até o limite, com bando',spawned[0]==='dia0'&&spawned.filter(x=>x==='dia').length===3&&spawned.includes('pack')&&!spawned.includes('noturno'),spawned);
spawned.length=0; ctx.monDaily(); ok('não passa do limite',!spawned.includes('dia'),spawned);
spawned.length=0; ctx.monNight(); ok('à noite nasce só o noturno',spawned[0]==='noite0'&&spawned.filter(x=>x==='noturno').length===2&&!spawned.includes('dia'),spawned);
ctx.S.animals.length=0; rnd=.05; spawned.length=0; ctx.monDaily(); ok('raridade única quase nunca nasce (sorteio .05 > .5×.04)',!spawned.includes('raro')&&spawned.includes('dia'),spawned);
ctx.S.animals.length=0; rnd=0; ctx.S.day=2; spawned.length=0; ctx.monDaily(); ok('antes do dia certo não nasce',!spawned.includes('dia'),spawned); ctx.S.day=20;
ctx.role='guest'; ctx.S.animals.length=0; spawned.length=0; ctx.monDaily(); ok('convidado não faz nascer nada',spawned.join()==='dia0',spawned); ctx.role='solo';
// presente do bicho
vm.runInContext("GIFT346.lontra=r=>r()<.5?{peixe:1}:null;",ctx);
const p={pet:{k:'lontra',n:'Lili'},bag:{}}; let g=U.gift346(p,5,()=>.1); ok('bicho traz presente uma vez por dia',g&&g.peixe===1&&p.bag.peixe===1);
ok('no mesmo dia não traz de novo',U.gift346(p,5,()=>.1)===null&&p.bag.peixe===1);
ok('no outro dia pode não trazer nada',U.gift346(p,6,()=>.9)===null&&p.bag.peixe===1);
ok('sem bicho ou bicho sem presente, nada',U.gift346({bag:{}},7)===null&&U.gift346({pet:{k:'gato'},bag:{}},7)===null);
// receita
vm.runInContext("rc346('x','costura','alfaiataria','curtidor','Fazer x',{a:1},{b:1}); rc346('x','costura','alfaiataria','curtidor','Fazer x',{a:1},{b:1});",ctx);
ok('receita entra uma vez só',ctx.RECIPES.length===1&&ctx.RECIPES[0].in.a===1&&ctx.RECIPES[0].max===30);
// jogo de verdade
ok('ícones copiados iguais aos da mochila',['pele','concha','pena','garra'].every(k=>html.includes(k+":['"+vm.runInContext('IP346',ctx)[k].split(',').join("','")+"']")));
ok('bloco antes da releitura do save',a>0&&a<html.indexOf('// ===== Parte 284: save que falhava'));
console.log(`${n}/${t} ${n===t?'OK raridade 346':'FALHOU raridade 346'}`); process.exit(n===t?0:1);
