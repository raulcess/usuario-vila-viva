// Parte 614: celular deitado. Roda sem navegador. Uso: node test/deitado-614.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog'); const D=require('./_doc610');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const html=fs.readFileSync(FILE,'utf8');
let mm=true; const C=load(['614'],Object.assign(D([]),{matchMedia:q=>({matches:mm,addEventListener(){}})}),FILE);
const U=C.window.__vila.u614; ok('carregou',!!U);
const c=U.css614();
ok('só em toque deitado e baixo',/^@media \(orientation:landscape\) and \(max-height:520px\) and \(pointer:coarse\)\{/.test(c));
ok('menus viram painel do lado direito',/\.sheet\{left:auto!important;right:[^;]+;top:6px!important;bottom:6px!important;width:min\(56vw,460px\)!important;max-height:none!important/.test(c));
ok('chat ao lado do direcional',/\.chat\{left:calc\(max\(10px,env\(safe-area-inset-left,0px\)\) \+ 140px\)!important/.test(c));
ok('direcional e ação menores',/\.dpad\{transform:scale\(\.8\)/.test(c)&&/\.act\{width:76px!important/.test(c));
ok('botões do lado em linhas',/\.side\{flex-direction:row!important;flex-wrap:wrap!important/.test(c));
ok('janelas cabem na altura',/\.ov160\{top:6px!important;max-height:calc\(100vh - 12px\)!important\}/.test(c));
ok('chaves balanceadas',(c.match(/\{/g)||[]).length===(c.match(/\}/g)||[]).length);
ok('marca no corpo quando deitado',U.mark614()===true&&C.document.body.classList.contains('land614'));
mm=false; ok('tira a marca em pé',U.mark614()===false&&!C.document.body.classList.contains('land614'));
ok('versão',C.VER214==='614');
report('celular deitado 614');
