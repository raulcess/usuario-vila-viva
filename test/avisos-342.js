// Parte 342: avisos de baixo em ordem. Roda sem navegador: tira o bloco da Parte 342 do jogo e testa com elementos de mentira.
// Uso: node test/avisos-342.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const a=html.indexOf('// ===== Parte 342:'), b=html.indexOf("console.warn('Parte 342'",a); const blk=html.slice(a,html.indexOf('\n',b));
const els={}; const el=(id,h,top)=>{ els[id]={id,hidden:false,style:{bottom:''},getBoundingClientRect(){ return {height:h,top:top==null?0:top}; }}; return els[id]; };
let calls=[]; const timers=[];
const ctx={ Math, innerHeight:800, window:{__vila:{}}, document:{ getElementById:id=>els[id]||null, querySelector:()=>null }, console,
  setInterval:(f,ms)=>{ timers.push([f,ms]); }, addEventListener(){},
  auto144(){ calls.push('auto'); }, ev145Tick(){ calls.push('ev'); }, fest151Tick(){ calls.push('fest'); }, dec136Bar(){ calls.push('dec'); } };
vm.createContext(ctx); vm.runInContext(blk+'\nthis.F={stack342,base342,lay342};',ctx); const F=ctx.F;
// 1) pura
const L=F.stack342([{id:'a',h:40},{id:'b',h:30},{id:'c',h:0},{id:'d',h:36}],100,6);
ok('cada faixa fica em cima da anterior, com 6 px de folga',JSON.stringify(L)==='[{"id":"a","bottom":100},{"id":"b","bottom":146},{"id":"d","bottom":182}]',L);
ok('sem faixas, nada a fazer',F.stack342([],100).length===0&&F.stack342(null,100).length===0);
const L2=F.stack342([{id:'a',h:40},{id:'b',h:30}],120); let over=false; for(let i=1;i<L2.length;i++) if(L2[i].bottom<L2[i-1].bottom+40) over=true; ok('nenhuma faixa cobre a outra',!over,L2);
// 2) base
ok('sem barra rápida nem botões, começa em 96 px como a barra de decorar',F.base342()===96);
el('hb160',44,700); ok('com a barra rápida na tela, começa logo acima dela',F.base342()===106,F.base342());
els.hb160.hidden=true; ok('barra rápida escondida não conta',F.base342()===96); els.hb160.hidden=false;
// 3) arrumar de verdade
el('dec136bar',48); el('auto144',38); el('fest151',36);
F.lay342(); ok('decorar fica embaixo, rotina em cima dele, festa em cima da rotina',els.dec136bar.style.bottom==='106px'&&els.auto144.style.bottom==='160px'&&els.fest151.style.bottom==='204px',[els.dec136bar.style.bottom,els.auto144.style.bottom,els.fest151.style.bottom]);
el('ev145',34); F.lay342(); ok('evento do dia entra entre a rotina e a festa',els.ev145.style.bottom==='204px'&&els.fest151.style.bottom==='244px',[els.ev145.style.bottom,els.fest151.style.bottom]);
delete els.dec136bar; F.lay342(); ok('sem a barra de decorar, a rotina desce para o lugar dela',els.auto144.style.bottom==='106px',els.auto144.style.bottom);
els.auto144.hidden=true; F.lay342(); ok('faixa escondida não ocupa lugar',els.ev145.style.bottom==='106px',els.ev145.style.bottom);
// 4) arruma logo depois que cada faixa é criada, e de tempos em tempos
calls=[]; els.auto144.hidden=false; els.auto144.style.bottom='999px'; ctx.auto144(); ok('depois do "Seguir rotina" aparecer, já arruma',calls[0]==='auto'&&els.auto144.style.bottom==='106px',els.auto144.style.bottom);
ctx.ev145Tick(); ctx.fest151Tick(); ctx.dec136Bar(); ok('evento, festa e decorar continuam funcionando',calls.join()==='auto,ev,fest,dec',calls);
ok('confere a pilha a cada 250 ms',timers.some(([,ms])=>ms===250));
console.log(`\n${n}/${t} OK`); process.exit(n===t?0:1);
