// Parte 536: a conexão volta sem recarregar a página. Roda sem navegador. Uso: node test/reconexao-536.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const timers=[]; const emits=[]; let srv=null, loads=0, saves=0, reloads=0, nextRole='guest';
const C=load(['536'],{NET:{},lobby:false,role:'guest',presJ:'x',netStatus:'',hudCache:'x',loadedAt71:0,
  setTimeout:(f,ms)=>{ timers.push([f,ms]); return timers.length; }, clearTimeout(){},
  location:{reload(){ reloads++; }}, presTick(){}, elect(){ C.role=nextRole; },
  netEmit:(t,d)=>emits.push(t), readWorldDb:async()=>srv, loadWorldDb:async()=>{ loads++; C.loadedAt71=srv?srv.rev:0; return true; },
  saveWorldDb:async()=>{ saves++; return 5000+saves; }},FILE);
C.location=C.location; const U=C.window.__vila.u536;
const flush=async()=>{ for(let k=0;k<5;k++){ await new Promise(r=>setImmediate(r)); const t=timers.filter(x=>x[1]<20000); if(!t.length) break; t.forEach(x=>{ timers.splice(timers.indexOf(x),1); x[0](); }); } };
(async()=>{
ok('carregou',!!U&&typeof C.window.__vvResync==='function');
ok('pura: servidor mais novo',U.newer536(10,5)&&!U.newer536(5,5)&&!U.newer536(0,5));
// convidado, queda curta: pede a vila de novo, sem aviso
C.role='guest'; nextRole='guest'; C.window.__vvResync(3000); await flush();
ok('convidado pede a vila a quem hospeda',emits.includes('need')&&reloads===0&&!C.__toasts.length);
// convidado que não recebe a vila em 20 s recarrega como antes
const giveup=timers.find(x=>x[1]===20000); ok('se nada chegar em 20 s, recarrega',!!giveup&&(giveup[0](),reloads===1)); reloads=0; timers.length=0;
// quem hospedava, queda longa, ninguém gravou: segue hospedando e grava
await C.saveWorldDb(true); const myRev=C.RS536.rev; srv={rev:myRev}; C.role='host'; nextRole='host'; emits.length=0; loads=0;
C.window.__vvResync(15000); await flush();
ok('queda longa avisa',C.__toasts.some(m=>/conexão voltou/.test(m)));
ok('vila do servidor igual: não volta no tempo',loads===0&&C.role==='host'&&saves>=2);
// quem hospedava, outro jogador gravou enquanto estava fora: carrega a vila mais nova e vira convidado
srv={rev:myRev+60000}; C.role='host'; nextRole='guest'; emits.length=0; C.window.__vvResync(30000); await flush();
ok('outro gravou: carrega a vila mais nova',loads===1&&C.role==='guest'&&emits.includes('need'));
ok('não recarregou a página',reloads===0);
const sh=fs.readFileSync(path.join(path.dirname(FILE),'..','shim.js'),'utf8');
ok('ponte chama a atualização no lugar de recarregar',/typeof window\.__vvResync==='function'\)\{ applyList\(m\.peers\|\|\[\]\); try\{ window\.__vvResync\(lostMs\)/.test(sh));
ok('versão',C.VER214==='536');
report('voltar sem recarregar 536');
})();
