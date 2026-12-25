// Parte 611: tela de desmaio. Roda sem navegador. Uso: node test/desmaio-611.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog'); const D=require('./_doc610');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const html=fs.readFileSync(FILE,'utf8');
const hits=[]; let hp=3;
const C=load(['611'],Object.assign(D([]),{MON:{urso:{n:'Urso'}},monName:a=>a.kind==='urso'?'Urso':'?',r155:v=>Math.round(v*10)/10,hpOf:p=>p.hp,DG:null,LABEL:{madeira:'Madeira',moedas:'Moedas'},
  applyHit:function(d){ hits.push(d); const p=C.__me; p.hp-=d; if(p.hp<=0){ p.hp=5; p.bag.madeira-=2; } }}),FILE);
const U=C.window.__vila.u611; ok('carregou',!!U);
const L=[{t:1000,dmg:1.5,name:'Urso',kind:'urso'},{t:2000,dmg:.4,name:'Veneno',kind:''},{t:3000,dmg:2.5,name:'Urso',kind:'urso'},{t:-20000,dmg:9,name:'Velho',kind:''}];
const S0=U.sum611(L,4000);
ok('junta por quem bateu e ignora o que é velho',S0.by.length===2&&S0.by[0].name==='Urso'&&S0.by[0].dmg===4&&S0.by[0].n===2,S0.by);
ok('golpe mais forte',S0.top.dmg===2.5);
ok('último golpe',S0.last.name==='Urso');
ok('total',S0.total===4.4);
ok('perdas = antes menos depois',JSON.stringify(U.lost611({madeira:5,moedas:10,pedra:1},{madeira:3,moedas:10,pedra:0}))==='[["madeira",2],["pedra",1]]');
ok('dica do jeito de lutar (498)',U.tip611('urso',{t498:{urso:'Fica em pé antes da patada.'}})==='Fica em pé antes da patada.');
ok('dica própria para javali, esqueleto, aranha, lobos',/tropeça/.test(U.tip611('javali',{}))&&/martelo/.test(U.tip611('esqueleto',{}))&&/costas/.test(U.tip611('lobo_neve',{})));
ok('dica do golpe do chefe (480)',U.tip611('ls_rei',{t480:{rei:['chama filhotes']}})==='Golpe dele: chama filhotes.');
ok('sem dica quando não sabe',U.tip611('xyz',{})==='');
const h=U.card611({sum:S0,lost:[['madeira',2]],cave:false,tip:'Saia da frente.',weak:'lança',esc:x=>x,lab:k=>k});
ok('cartão: quem, golpe, lista, perdas, dica e fraqueza',/Quem derrubou: <b>Urso<\/b>/.test(h)&&/golpe mais forte: <b>2,5<\/b>/.test(h)&&/−4</.test(h)&&/2 madeira/.test(h)&&/Saia da frente\. Ele sofre mais com lança\./.test(h));
ok('cartão sem perdas',/Nada\. Sua mochila/.test(U.card611({sum:U.sum611([],0),lost:[],cave:true,esc:x=>x,lab:k=>k}))&&/caverna/.test(U.card611({sum:U.sum611([],0),lost:[],cave:true,esc:x=>x,lab:k=>k})));
ok('nome do bicho',U.nameOf611({kind:'urso'}).name==='Urso'&&U.nameOf611(null).name==='');
C.__me={hp:3,bag:{madeira:4}}; C.applyHit(1,{kind:'urso'}); ok('golpe que não derruba só anota',U.LOG611.length===1&&hits[0]===1);
let shown=0; C.setTimeout=(f)=>{ shown++; }; C.applyHit(2.5,{kind:'urso'}); ok('golpe que derruba agenda o cartão e limpa a lista',shown===1&&U.LOG611.length===0);
ok('versão',C.VER214==='611');
report('tela de desmaio 611');
