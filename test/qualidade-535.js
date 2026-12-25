// Parte 535: a qualidade automática volta quando o jogo fica leve. Roda sem navegador. Uso: node test/qualidade-535.js [caminho/vila-viva.html]
const path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
let resized=0;
const C=load(['535'],{LITE:false,slowN66:0,dprCap:2,wxMul:1,PREF:{},document:{hidden:false},resize(){ resized++; },
  stepFrame(now,vis){ return 'ok'; }},FILE);
C.window.devicePixelRatio=2;
const U=C.window.__vila.u535; ok('carregou',!!U);
ok('pura: precisa de bons seguidos e da espera',U.can535(8,8,100,50)&&!U.can535(7,8,100,50)&&!U.can535(8,8,40,50));
ok('pura: espera dobra até 10 min',U.back535(60000)===120000&&U.back535(500000)===600000);
// roda quadros: dt em segundos
let t=1000; function run(sec,dt){ const n=Math.round(sec/dt); for(let i=0;i<n;i++){ t+=dt*1000; C.__now=t; C.stepFrame(t,true); } }
ok('stepFrame continua devolvendo o resultado',C.stepFrame(t+16,true)==='ok');
// travada deixou modo leve e nitidez cortada
C.LITE=true; C.dprCap=1.5; C.wxMul=.5; run(20,1/60); ok('ainda não volta com 20 s bons',C.LITE===true);
run(16,1/60); ok('modo leve desliga depois de ~32 s bons',C.LITE===false&&resized>=1&&C.__toasts.some(m=>/imagem normal/.test(m)));
// tentativa que não deu certo: o jogo liga o modo leve de novo logo em seguida → espera maior
C.LITE=true; const b0=C.QV535.lite.back; run(8,1/60); ok('voltou a pesar logo: espera dobra',C.QV535.lite.back===b0*2&&C.LITE===true);
run(40,1/60); ok('não tenta de novo antes da espera',C.LITE===true);
run(100,1/60); ok('depois da espera tenta de novo',C.LITE===false);
run(40,1/60); ok('nitidez sobe meio ponto depois',C.dprCap===2);
ok('chuva volta aos poucos',C.wxMul>.5);
// escolha da pessoa vale: Leve fixo nunca é desligado
C.PREF.perf=2; C.LITE=true; run(200,1/60); ok('modo leve escolhido pela pessoa fica',C.LITE===true);
// quadros lentos não fazem voltar
C.PREF.perf=0; C.LITE=true; C.QV535.lite.next=0; C.QV535.lite.at=0; C.QV535.good=0; run(60,1/25); ok('rodando lento continua leve',C.LITE===true);
// aba escondida não conta
C.document.hidden=true; C.QV535.good=0; run(60,1/60); ok('aba escondida não conta',C.QV535.good===0);
const fs=require('fs'); ok('aviso do modo leve aponta o lugar certo',/Configurações \(⚙\) › Imagem › Desempenho/.test(fs.readFileSync(FILE,'utf8')));
ok('versão',C.VER214==='535');
report('qualidade que volta 535');
