// Parte 510: música na luta e nos chefes. Roda sem navegador. Uso: node test/musica-luta-510.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm'); const {block,ok,report}=require('./_prog'); const {fakeAudio}=require('./_audio');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'); const h=fs.readFileSync(FILE,'utf8');
const a=h.indexOf('function musVol130'), b=h.indexOf('// ===== PARTE 131'); const mus=h.slice(a,b);
const A=fakeAudio(); const ctxA=new A.C();
const C={Math,Object,String,Array,JSON,console,performance:{now:()=>C.__now},__now:1e6,window:{__vila:{}},document:{hidden:false},PREF:{muv:.5,vol:.5},DG:null,lobby:false,S:{season:0,animals:[],ents:[],ctrl:1},hour:()=>12,partyOn:()=>false,MON:{javali:{n:'Javali'},troll:{n:'Troll'},ovelha:{n:'Ovelha',neutral:1}},__me:{id:1,x:10,y:10},me:()=>C.__me,
  SND:{ctx:ctxA,out:ctxA.createGain(),noise:{}},sndVol:()=>.5,fxVol108:()=>1,tone:(...x)=>C.__tones.push(x),__tones:[],hiss(){},monDie:()=>'md',dgKill:()=>'dk',VER214:''};
vm.createContext(C); vm.runInContext(mus+'\n'+block(h,'510'),C); const F=C.window.__vila.u510; ok('carregou',!!F);
ok('sem bicho perto: sem luta',F.fightOf510([{kind:'javali',x:30,y:30,hp:5,angry:5}],10,10,false)===null);
ok('bicho bravo perto: luta',F.fightOf510([{kind:'javali',x:12,y:10,hp:5,angry:5}],10,10,false)==='fight');
ok('bicho manso perto não conta',F.fightOf510([{kind:'ovelha',x:11,y:10,hp:5,angry:5}],10,10,false)===null);
ok('chefe perto: tema de chefe',F.fightOf510([{kind:'troll',x:18,y:10,hp:50,boss:1}],10,10,false)==='boss');
ok('na caverna conta pela distância em casas',F.fightOf510([{kind:'x',x:13,y:12,hp:5}],10,10,true)==='fight');
ok('cada chefe tem a sua entrada',F.motif510('troll').join()!==F.motif510('javali').join()&&F.motif510('troll').join()===F.motif510('troll').join()&&F.motif510('x').length===4);
ok('tambor do chefe mais cheio',[0,1,2,3,4,5,6,7].filter(i=>F.beat510(i,true).kick).length>[0,1,2,3,4,5,6,7].filter(i=>F.beat510(i,false).kick).length);
// a música de verdade: calma, depois luta
const step=(s)=>{ for(let i=0;i<s*20;i++){ ctxA.currentTime+=.05; C.__now+=50; C.mus130(.05); } };
step(6); ok('sem luta: trilha calma',C.musMood130()==='spring');
C.S.animals=[{kind:'javali',x:12,y:10,hp:5,angry:5}]; step(.2); ok('luta começa: tema de luta',C.musMood130()==='fight'&&F.FT510.on);
const o0=A.log.osc+A.log.src; step(4); ok('tambor e música tocando na luta',C.MUS130.mood==='fight'&&A.log.src+A.log.osc-o0>20,C.MUS130.mood);
C.S.animals=[{kind:'troll',x:15,y:10,hp:50,boss:1,id:7}]; const t0=A.log.types.filter(x=>x==='sawtooth').length; step(.2); ok('chefe aparece: entrada de chefe',C.musMood130()==='boss'&&A.log.types.filter(x=>x==='sawtooth').length>t0);
C.monDie(C.S.animals[0],{id:1}); ok('venceu o chefe: fanfarra e fim do tema',C.__tones.length>=8&&!F.FT510.on);
C.S.animals=[]; step(12); ok('volta à trilha calma',C.musMood130()==='spring');
C.S.ls186={ph:'onda'}; C.S.animals=[{kind:'javali',x:12,y:10,hp:5,angry:5}]; step(.5); ok('Lua de Sangue não troca a trilha',!F.FT510.on);
ok('o plim da vitória sobre chefe saiu (a fanfarra toca no lugar)',!/toast\(`Você derrotou \$\{bossArt\(a\.kind\)\}!`\); sfx\('level'\)/.test(h));
ok('versão',C.VER214==='510');
report('música na luta 510');
