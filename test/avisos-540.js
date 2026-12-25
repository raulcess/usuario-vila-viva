// Parte 540: avisos que dá tempo de ler. Roda sem navegador. Uso: node test/avisos-540.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const html=fs.readFileSync(FILE,'utf8');
const C=load(['540'],{TQ103:[],kind295:m=>/lobo|caiu/.test(m)?'perigo':/nível/.test(m)?'conquista':''},FILE);
const U=C.window.__vila.u540; ok('carregou',!!U);
ok('importante: perigo, conquista e perda',U.imp540('Um lobo ataca!')&&U.imp540('Lenhador nível 3!')&&U.imp540('Você desmaiou e perdeu metade do que achou')&&!U.imp540('Casa pronta'));
ok('tempo mínimo maior para importante',U.min540('Um lobo ataca!')===2600&&U.min540('ok')===1600);
['a','b','c'].forEach(m=>U.q540(m)); U.q540('Um lobo ataca!'); ok('importante passa na frente dos comuns',C.TQ103[0]==='Um lobo ataca!');
U.q540('a'); ok('não repete na fila',C.TQ103.filter(x=>x==='a').length===1);
['d','e','f','g'].forEach(m=>U.q540(m)); ok('fila de até 6, sai o comum mais velho',C.TQ103.length===6&&C.TQ103[0]==='Um lobo ataca!'&&!C.TQ103.includes('a'));
ok('toast usa o tempo mínimo',/now-toastShown103<min540\(el\.textContent\)\)\{ q540\(msg\); return; \}/.test(html));
ok('aviso importante fica mais tempo',/toastT=imp540\(msg\)\?3\.6:2\.8;/.test(html));
ok('com fila, troca no tempo mínimo',/if\(TQ103\.length&&performance\.now\(\)-toastShown103>=min540\(\$\('toast'\)\.textContent\)\) toastT=0;/.test(html));
ok('versão',C.VER214==='540');
report('avisos legíveis 540');
