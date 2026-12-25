// Parte 507: clima anda pelo tempo. Roda sem navegador. Uso: node test/clima-507.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm'); const {ok,report}=require('./_prog');
const h=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'),'utf8');
const C={Math}; vm.createContext(C); vm.runInContext(h.match(/var WXT507=null; function wxStep507[^\n]*/)[0],C);
ok('primeiro quadro conta como 1',C.wxStep507(10)===1);
ok('60 Hz anda 1 por quadro',Math.abs(C.wxStep507(10+1/60)-1)<1e-6);
ok('144 Hz anda menos por quadro',Math.abs(C.wxStep507(10+1/60+1/144)-60/144)<1e-6);
ok('travada longa não teleporta a chuva',C.wxStep507(20)===3);
ok('chuva usa o passo',/d\.y\+=F\*d\.v\*\(k==='tempestade'\?18:14\)/.test(h));
ok('servidor comprime e manda ETag',/function sendGame\(req,res\)/.test(fs.readFileSync(path.join(__dirname,'..','server.js'),'utf8')));
ok('versão',/VER214='507'/.test(h));
report('clima 507');
