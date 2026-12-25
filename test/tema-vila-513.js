// Parte 513: tema da vila. Roda sem navegador. Uso: node test/tema-vila-513.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm'); const {block,ok,report}=require('./_prog'); const {fakeAudio}=require('./_audio');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'); const h=fs.readFileSync(FILE,'utf8');
const mus=h.slice(h.indexOf('function musVol130'),h.indexOf('// ===== PARTE 131'));
const A=fakeAudio(); const ac=new A.C();
const C={Math,Object,String,Array,JSON,console,performance:{now:()=>0},window:{__vila:{}},document:{hidden:false},PREF:{muv:.5},DG:null,lobby:true,S:{season:0,day:3,animals:[],inside:null},__h:12,hour:()=>C.__h,partyOn:()=>false,__me:{id:1,x:1,y:1},me:()=>C.__me,SND:{ctx:ac,out:ac.createGain(),noise:{}},VER214:''};
vm.createContext(C); vm.runInContext(mus+'\n'+block(h,'513'),C); const T=C.window.__vila.u513; ok('carregou',!!T);
const sc=T.score513(); ok('tema com 8 frases de 2 compassos',sc.len===64&&T.FORM513.join()==='A1,A2,A1,A2,B1,B2,A1,A2');
ok('cada frase tem 8 batidas',Object.values(T.PH513).every(P=>P.reduce((s,x)=>s+x[1],0)===8));
ok('as frases voltam (A aparece 6 vezes)',T.FORM513.filter(x=>x[0]==='A').length===6);
ok('tem melodia, acordes e baixo',['m','c','b'].every(k=>sc.notes.some(n=>n.k===k)));
const step=s=>{ for(let i=0;i<s*20;i++){ ac.currentTime+=.05; C.mus130(.05); } };
const o0=A.log.osc; step(3); ok('toca na tela de entrada',T.TH513.on&&A.log.osc-o0>10&&T.TH513.bus.gain.value>0);
C.lobby=false; C.__h=12; step(6); ok('sai da entrada: tema para',!T.TH513.on);
C.__h=7; step(.2); ok('de manhã na vila toca uma vez',T.TH513.on&&T.TH513.day===3&&C.MUS130.rest>10);
step(70); ok('termina e não repete no mesmo dia',!T.TH513.on);
C.S.day=4; step(.2); ok('no dia seguinte toca de novo',T.TH513.on);
ok('versão',C.VER214==='513');
report('tema da vila 513');
