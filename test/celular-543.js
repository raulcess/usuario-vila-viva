// Parte 543: vibração, tela acesa e tela cheia. Roda sem navegador. Uso: node test/celular-543.js [caminho/vila-viva.html]
const path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const vib=[]; let locks=0, fsOn=0, clickH=null; const p={hp:10};
const doc={hidden:false,fullscreenElement:null,documentElement:{requestFullscreen(){ fsOn++; }},addEventListener(t,f){ if(t==='click') clickH=f; }};
const C=load(['543'],{document:doc,navigator:{vibrate:x=>vib.push(x),wakeLock:{request:async()=>{ locks++; return {release(){},addEventListener(){}}; }}},
  addEventListener(){}, setInterval(){}, fine:()=>false, PREF:{}, savePref(){}, hpOf:e=>e.hp, CFGT199:'geral',
  cfgHTML86:()=>'<div class="sec">Geral</div><div class="sec">Minimapa</div>', applyHit(d){ p.hp-=d; }, floatText(){ return 'f'; }},FILE);
C.__me=p; const U=C.window.__vila.u543; ok('carregou',!!U);
ok('pura: padrão do aparelho',U.on543(undefined,true)&&!U.on543(undefined,false)&&U.on543(1,false)&&!U.on543(0,true));
C.__now=1000; C.applyHit(1); ok('golpe vibra curto',vib[0]===25);
C.__now=2000; C.applyHit(4); ok('golpe forte vibra mais',vib[1]===60);
C.__now=3000; C.floatText('Aparou!'); ok('aparar vibra duplo',JSON.stringify(vib[2])==='[15,40,15]');
C.__now=3010; C.floatText('Golpe final!'); ok('não vibra em cima de outra vibração',vib.length===3);
C.PREF.vib543=0; C.__now=5000; C.applyHit(1); ok('desligada não vibra',vib.length===3);
(async()=>{ await U.wake543(); ok('tela acesa pedida no celular',locks===1);
const h=C.cfgHTML86(); ok('opções em Configurações › Geral',/<div class="sec">Celular<\/div>/.test(h)&&h.indexOf('Celular')<h.indexOf('Minimapa')&&/data-fs543/.test(h));
U.fs543(); ok('tela cheia',fsOn===1);
ok('versão',C.VER214==='543');
report('celular 543'); })();
