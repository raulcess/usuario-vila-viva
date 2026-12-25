// Parte 512: som do ambiente e passos. Roda sem navegador. Uso: node test/ambiente-512.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog'); const {fakeAudio}=require('./_audio');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const A=fakeAudio(); const ac=new A.C(); const G={DEEP:0,WATER:1,SAND:2,GRASS:3,PATH:4,MOUNT:5,SNOW:6}; const Wd=20,Hd=20; const ground=new Uint8Array(Wd*Hd).fill(G.GRASS); for(let y=0;y<Hd;y++) for(let x=14;x<Wd;x++) ground[y*Wd+x]=G.WATER;
const calls=[]; const C=load(['512'],{SND:{ctx:ac,out:ac.createGain(),noise:{}},sndVol:()=>.5,fxVol108:()=>1,wxVol:()=>1,document:{hidden:false},tone:(...x)=>calls.push(['t',...x]),hiss:(...x)=>calls.push(['h',...x]),sndTick(){},sndSetVol(){},G,W:Wd,H:Hd,inb:(x,y)=>x>=0&&y>=0&&x<Wd&&y<Hd,idx:(x,y)=>y*Wd+x,hour:()=>12},FILE);
C.S.ground=ground; C.S.weather='sol'; C.S.season=0; C.S.inside=null; const V=C.window.__vila.u512; ok('carregou',!!V);
ok('água perto conta',V.water512(ground,Wd,Hd,12,10,7,G.WATER,G.DEEP)>.2&&V.water512(ground,Wd,Hd,2,10,7,G.WATER,G.DEEP)===0);
ok('chão de cada passo',V.floor512('mundo',G.SAND,G)==='areia'&&V.floor512('mundo',G.SNOW,G)==='neve'&&V.floor512('mundo',G.PATH,G)==='terra'&&V.floor512('casa',0,G)==='madeira'&&V.floor512('caverna',0,G)==='pedra'&&V.floor512('mundo',G.GRASS,G)==='grama');
ok('vento na ventania, no inverno e na montanha',V.windOf512('ventania',0,G.GRASS,G)===1&&V.windOf512('sol',3,G.GRASS,G)>0&&V.windOf512('sol',0,G.MOUNT,G)>0&&V.windOf512('sol',0,G.GRASS,G)===0);
const p={id:1,x:12,y:10}; C.__me=p; C.DG=null;
for(let i=0;i<20;i++){ ac.currentTime+=.1; C.sndTick(.1); } ok('ondas tocam perto da água',!!V.L512.wave&&V.L512.wave.g.gain.value>0);
const n=calls.length; p.x=11; C.sndTick(.1); ok('andar faz som de passo',calls.length>n);
p.x=2; for(let i=0;i<80;i++){ ac.currentTime+=.1; C.sndTick(.1); } ok('longe da água as ondas param',!V.L512.wave);
C.DG={px:3,py:3,mon:[]}; const n2=calls.length; for(let i=0;i<80;i++){ ac.currentTime+=.1; C.sndTick(.1); } ok('caverna tem goteiras',calls.length>n2+2);
C.DG={px:3,py:3,mon:[],isl:{n:'Ilha'}}; for(let i=0;i<30;i++){ ac.currentTime+=.1; C.sndTick(.1); } ok('ilha tem ondas',!!V.L512.wave);
ok('versão',C.VER214==='512');
report('ambiente 512');
