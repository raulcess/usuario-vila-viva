// Parte 544: textos certos. Roda sem navegador. Uso: node test/textos-544.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'); const h=fs.readFileSync(FILE,'utf8');
const C=load(['544'],{floatText(t){ C.__f=t; }, addLog(t){ C.__logs.push(t); }},FILE);
const U=C.window.__vila.u544; ok('carregou',!!U);
ok('1 moeda no singular',U.sg544('Você ganhou 1 moedas.')==='Você ganhou 1 moeda.'&&U.sg544('Faltam 1 dias')==='Faltam 1 dia');
ok('não mexe em 11, 21 ou 1,5',U.sg544('11 moedas e 21 dias')==='11 moedas e 21 dias'&&U.sg544('0,1 moedas')==='0,1 moedas'&&U.sg544('2 moedas')==='2 moedas');
ok('vez, morador, casa',U.sg544('1 vezes, 1 moradores, 1 casas')==='1 vez, 1 morador, 1 casa');
C.toast('Recompensa: 1 moedas'); C.addLog('Chegou 1 moradores'); C.floatText('+1 gemas');
ok('aviso, diário e número que sobe corrigidos',C.__toasts[0]==='Recompensa: 1 moeda'&&C.__logs[0]==='Chegou 1 morador'&&C.__f==='+1 gema');
const fem=new RegExp(/const FEM_B=\/(.*?)\/;/.exec(h)[1]); const F=n=>fem.test(n);
ok('gênero das construções',F('Fogueira')&&F('Horta')&&F('Cabana do caçador')&&F('Estalagem')&&F('Grande Estátua do Fundador')&&F('Casa')&&!F('Poço')&&!F('Moinho')&&!F('Armazém')&&!F('Celeiro'));
ok('aviso de obra pronta usa o gênero',/toast\(`\$\{d\.n\} pront\$\{bFem\(b\)\?'a':'o'\}!`\)/.test(h)&&/concluíd\$\{bFem\(b\)\?'a':'o'\}/.test(h));
ok('versão',C.VER214==='544');
report('textos 544');
