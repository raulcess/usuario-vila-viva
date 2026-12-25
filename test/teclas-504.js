// Parte 504: tecla Y só troca de arma. Roda sem navegador. Uso: node test/teclas-504.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {ok,report}=require('./_prog');
const h=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'),'utf8');
const ys=(h.match(/ev\.code!==['"]KeyY['"]/g)||[]).length;
ok('só um ouvinte de Y (troca de arma)',ys===1&&/KeyY'\|\|ev\.repeat\) return;[^\n]*swap474\(\)/.test(h),ys);
ok('golpe especial na tecla \'',/ev\.code!=='Backquote'[^\n]*sig245\(\)/.test(h));
ok('lista de teclas tem as duas',h.includes("['Backquote','Golpe especial'],['KeyY','Trocar de arma']"));
ok('arco aceita tecla trocada',h.includes("if(ev.code!=='KeyX'||!(ev.isTrusted||(typeof sent159!=='undefined'&&sent159))) return;"));
ok('nome da tecla no teclado brasileiro',h.includes("Backquote:\"'\""));
ok('ajuda mostra o golpe especial',h.includes('Golpe especial (guarda e caçador)'));
ok('versão',/VER214='504'/.test(h));
report('teclas 504');
