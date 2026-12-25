// Parte 505: defender e aparar nas cavernas. Roda sem navegador. Uso: node test/defesa-caverna-505.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm'); const {ok,report}=require('./_prog');
const h=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'),'utf8');
const fn=h.match(/function src505of\(D,q\)\{[^\n]*/)[0]; const C={}; vm.createContext(C); vm.runInContext(fn,C);
ok('golpe avisado vem da casa de onde foi lançado',JSON.stringify(C.src505of({mon:[]},{x:1,y:1,cx:4,cy:2}))==='{"x":4,"y":2,"k505":1}');
const b={x:3,y:1,boss:1}, f={x:9,y:9,elite:1}; ok('sem casa: chefe ou elite mais perto',C.src505of({px:1,py:1,mon:[{x:2,y:1},f,b]},{x:1,y:1})===b);
ok('ninguém por perto: sem origem',C.src505of({px:1,py:1,mon:[{x:2,y:1}]},{x:1,y:1})===null);
ok('chão vermelho passa a origem',h.includes('applyHit(Math.round(Math.max(...hit)*10)/10,src505);'));
ok('golpes dos chefes de caverna passam o chefe',(h.match(/\*10\)\/10\),m\);/g)||[]).length>=3&&h.includes('applyHit(d,m);'));
ok('golpe avisado de elite passa o bicho também na caverna',h.includes("applyHit(Math.round(dmg*10)/10,a);")&&!h.includes('applyHit(Math.round(dmg*10)/10,dg?undefined:a)'));
ok('versão',/VER214='505'/.test(h));
report('defesa nas cavernas 505');
