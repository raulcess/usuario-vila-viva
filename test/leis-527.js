// Parte 527: leis votadas. Roda sem navegador. Uso: node test/leis-527.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const req=[]; let popN=12, ints=0, spawned=0, deer=0;
const O={TREE:1,PINE:2,ROCK:3};
const C=load(['527'],{ O, W:50, idx:(x,y)=>y*50+x, PROF:{lenhador:{},cacador:{hunt:true},guarda:{},construtor:{build:true},crianca:{child:true}}, pop:()=>popN, cap:()=>40, remoteCtrl:new Map(), esc:x=>String(x),
  workTime:()=>10, workBld:(b,n)=>{ b.n=(b.n||0)+n; }, gainXP:(e,s,n)=>{ e.x2=(e.x2||0)+n; }, validTarget:()=>true, chooseJob:e=>{ e.base=1; }, wanderShort:e=>{ e.wander=1; }, goHome:e=>{ e.home=1; return true; }, night51:()=>false, partyOn:()=>false,
  SPOIL62:{pao:.1}, stockDaily62:()=>{ C.S.stock.pao-=10; }, price126:()=>10, joy53:add=>add(1,'base'), newDay(){}, governoHTML:()=>'<p>gov</p>', bldAction:()=>'base', reqApply:()=>'base', entOf:id=>C.S.ents.find(e=>e.id===id), opRate89:()=>true, permOf89:()=>1,
  spawnDeer:()=>deer++, spawnVillager:(p,x,y)=>{ spawned++; return {name:'Nova',prof:p}; }, pickProf:()=>'lenhador', profLabel:()=>'Lenhador', reqQ:req, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:raw=>JSON.parse(raw), setInterval:()=>ints++, renderSheet(){}, VER214:'526' },process.argv[2]);
C.S.ents=[{id:1,name:'Raul',prof:'lenhador',age:30,trait:0}]; for(let i=2;i<14;i++) C.S.ents.push({id:i,name:'M'+i,prof:i%4?'lenhador':'cacador',age:20+i*3,trait:i%7});
C.S.ctrl=1; C.S.day=10; C.S.era=2; C.S.stock={pedra:10,tabuas:10,pao:50}; C.S.center={x:20,y:20}; C.S.obj=[]; C.S.season=1; C.S.tedio=5; C.S.fed=true; C.S.joy=60;
const U=C.window.__vila.u527;
ok('12 leis',Object.keys(U.LAWS527).length===12);
ok('2 leis por vez, 3 a partir da Cidade',U.slots527(2)===2&&U.slots527(5)===3);
popN=5; ok('vila pequena não vota',/8 moradores/.test(U.canPropose527('ruas','on'))); popN=12;
ok('voto do morador é sempre o mesmo para a mesma lei',U.npcYes527(C.S.ents[3],'ruas')===U.npcYes527(C.S.ents[3],'ruas'));
ok('caçador tende a votar contra proibir a caça',(()=>{ let a=0,b=0; for(let i=0;i<200;i++){ const e={id:1000+i,trait:0,age:30}; if(U.npcYes527(Object.assign({prof:'cacador'},e),'caca')) a++; if(U.npcYes527(Object.assign({prof:'lenhador'},e),'caca')) b++; } return a<b; })());
ok('propor abre a votação com o voto de quem propôs',U.propose527(C.S.ents[0],'ruas','on')===true&&C.S.vote527.v[1]===1);
ok('só uma votação por vez',/votação/.test(U.canPropose527('feira','on')));
{ const t=U.tally527(C.S.vote527); ok('conta moradores e jogadores (jogador vale 3)',t.py===1&&t.Y===t.y+3&&t.y+t.n===12&&t.pend===0); }
C.S.vote527.v[1]=1; const yes=U.tally527(C.S.vote527); const pass=U.close527(false); ok('fecha quando todos os jogadores votaram',pass===(yes.Y>yes.N)&&C.S.vote527===null);
C.S.laws527=['ruas','mutirao']; ok('com 2 leis, precisa tirar uma antes',/tirar uma/.test(U.canPropose527('feira','on')));
C.S.cd527={}; ok('pode propor tirar',U.canPropose527('ruas','off')==='');
// efeitos
{ const b={}; C.workBld(b,4); ok('mutirão: obras 25% mais rápidas',b.n===5); }
C.newDay(); ok('mutirão cansa; ruas limpas cobram 2 pedras',C.S.tedio===6&&C.S.stock.pedra===8&&C.S.ru527===10);
{ const F=[]; C.joy53((n,t)=>F.push([n,t])); ok('ruas limpas alegram',F.some(f=>/ruas limpas/.test(f[1])&&f[0]===4)); }
C.S.laws527=['descanso','mestres']; C.S.day=14; ok('dia de descanso: trabalho mais lento no 7º dia',Math.abs(C.workTime({age:30})-10*1.4*1.05)<1e-9); C.S.day=15; ok('nos outros dias quase normal',Math.abs(C.workTime({age:30})-10.5)<1e-9);
{ const e={}; C.gainXP(e,'lenhador',10); ok('mestres: 15% mais experiência',Math.abs(e.x2-11.5)<1e-9); }
C.S.laws527=['caca','recolher']; C.S.season=0; { const h=C.S.ents[4]; h.prof='cacador'; C.chooseJob(h); ok('caçador não caça na primavera',h.wander===1&&!h.base); }
{ const g={id:99,prof:'guarda'}; C.night51=()=>true; const e={id:3,prof:'lenhador',carry:{n:0}}; C.chooseJob(e); C.chooseJob(g); C.night51=()=>false; ok('toque de recolher manda para casa (guarda não)',e.home===1&&g.base===1&&!g.home); }
C.S.season=0; C.newDay(); ok('primavera com a lei: nascem mais cervos',deer===2);
C.S.laws527=['mata']; C.S.obj[C.idx(22,20)]=O.TREE; C.S.obj[C.idx(40,40)]=O.TREE;
ok('mata protegida: lenhador da vila não corta perto do centro',C.validTarget(22,20,[O.TREE],{id:5,prof:'lenhador'})===false&&C.validTarget(40,40,[O.TREE],{id:5,prof:'lenhador'})===true&&C.validTarget(22,20,[O.TREE],{id:1,prof:'lenhador'})===true);
C.S.laws527=['celeiro']; C.S.ce527=C.S.day; C.S.stock.pao=50; C.stockDaily62(); ok('celeiro em dia: estraga 40% menos',C.S.stock.pao===44);
C.S.laws527=['feira']; ok('preço justo: mercado paga 10% mais',C.price126({},'trigo')===11);
C.S.laws527=['portas']; C.Math=Object.create(Math); C.Math.random=()=>0.1; C.newDay(); ok('portas abertas: chega mais gente',spawned===1);
C.S.laws527=['idosos']; ok('idosos trabalham com calma',C.workTime({age:60})===13&&C.workTime({age:30})===10);
{ const H=C.governoHTML(C.S.ents[0]); ok('painel do governo mostra leis e propostas',/Leis da vila/.test(H)&&/Propor uma lei/.test(H)&&/data-b="lw527p:ruas:on"/.test(H)); }
C.role='guest'; C.bldAction('lw527p:ruas:on',{id:7}); C.bldAction('lw527v:1',{id:7}); C.role='solo'; ok('convidado propõe e vota pelo anfitrião',JSON.stringify(req)==='[["lw527p","ruas","on"],["lw527v",1]]');
{ C.S.vote527=null; C.S.laws527=[]; C.reqApply(['lw527p','ruas','on'],7); ok('anfitrião abre a votação do convidado',C.S.vote527&&C.S.vote527.by==='M7'); C.remoteCtrl.set(7,'peer'); C.reqApply(['lw527v',0],7); ok('voto do convidado conta',C.S.vote527===null||C.S.vote527.v[7]===0); C.remoteCtrl.delete(7); }
ok('sincroniza e salva',['laws527','vote527','cd527'].every(k=>C.META.includes(k))&&(()=>{ C.S.laws527=['ruas']; const d=C.snapshot(); C.loadFrom(JSON.stringify({laws527:['ruas','xx','ruas'],cd527:{ruas:3,zz:1}})); return d.laws527[0]==='ruas'&&C.S.laws527.join()==='ruas'&&C.S.cd527.ruas===3&&!('zz' in C.S.cd527); })());
ok('versão',C.VER214==='527');
report('leis 527');
