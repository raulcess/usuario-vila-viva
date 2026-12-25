// Parte 613: Voltar do celular. Roda sem navegador. Uso: node test/voltar-613.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog'); const D=require('./_doc610');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const html=fs.readFileSync(FILE,'utf8');
const pushes=[]; let backs=0; const L={};
const C=load(['613'],Object.assign(D([]),{matchMedia:()=>({matches:true}),addEventListener:(n,f)=>{ L[n]=f; },history:{pushState:s=>pushes.push(s),back:()=>backs++},KeyboardEvent:function(t,o){ Object.assign(this,o,{type:t}); },
  sheetOpen:null,chatOpen:false,placing:null,MG:null,$:()=>({hidden:true}),closeSheet:()=>{ C.sheetOpen=null; },getComputedStyle:()=>({display:'block',visibility:'visible'}),Date:{now:()=>C.__t},__t:10000}),FILE);
const U=C.window.__vila.u613; ok('carregou',!!U);
ok('aberto fecha',U.what613({open:true,now:5,last:4})==='fechar');
ok('nada aberto avisa',U.what613({open:false,now:5000,last:0})==='avisar');
ok('de novo em 2 s sai',U.what613({open:false,now:5000,last:4000})==='sair');
ok('de novo depois de 2 s avisa outra vez',U.what613({open:false,now:7000,last:4000})==='avisar');
ok('só no celular: liga Voltar e o primeiro toque',typeof L.popstate==='function'&&typeof L.pointerdown==='function');
L.pointerdown(); ok('primeiro toque guarda a página do jogo',pushes.length===1&&U.ST613.armed);
C.sheetOpen='vila'; L.popstate(); ok('Voltar com painel aberto fecha e guarda de novo',C.sheetOpen===null&&pushes.length===2&&backs===0);
L.popstate(); ok('Voltar sem nada aberto avisa',/de novo/.test(C.__toasts[0]||'')&&pushes.length===3);
C.__t=11000; L.popstate(); ok('segundo Voltar sai do jogo',backs===1&&U.ST613.leaving);
ok('versão',C.VER214==='613');
report('voltar do celular 613');
