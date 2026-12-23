// Parte 334: causa das travadas no aviso ao Sentry. Roda sem navegador (report.js numa janela de mentira).
// Uso: node test/travadas-334.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8'), rep=fs.readFileSync(path.join(__dirname,'..','report.js'),'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const C={Math}; vm.createContext(C); vm.runInContext(fn('sum334')+';this.sum334=sum334;',C); const s=C.sum334;
ok('quadro lento: a parte que mais pesou vem primeiro',s({'Desenhar a vila':820,'Moradores pensando':40},900,{},1000).startsWith('Desenhar a vila 820 ms'));
ok('o que sobra do quadro vira "Resto do quadro"',s({'Desenhar a vila':300},900,{},950).includes('Resto do quadro 600 ms'));
ok('tempo fora do quadro e das mensagens vira "Fora do jogo"',s({'Desenhar a vila':10},20,{},1500).startsWith('Fora do jogo (navegador, outras abas, memória) 1480 ms'));
ok('mensagens da rede entre quadros contam',s({},10,{'Rede: vila inteira':1100},1200).startsWith('Rede: vila inteira 1100 ms'));
ok('mesma parte no quadro e entre quadros soma',s({'Ler a vila':400},420,{'Ler a vila':500},1000).startsWith('Ler a vila 900 ms'));
ok('no máximo 3 partes e nada abaixo de 5 ms',(r=>r.split('; ').length===3&&!r.includes(' 2 ms'))(s({a:300,b:200,c:100,d:50,e:2},700,{},1000)));
// report.js manda as partes
let sent=[]; const W={location:{hostname:'vila-viva.onrender.com',search:'?sala=t',href:'https://vila-viva.onrender.com/?sala=t'},URLSearchParams,addEventListener:()=>{},console:{error:()=>{}},setTimeout:()=>{},
  fetch:(u,o)=>{ sent.push(o.body); return {catch(){}}; },JSON,Date,Math,String};
W.window=W; vm.createContext(W); vm.runInContext(rep,W);
W.__vvPerf({ms:1117,fps:40,papel:'host',leve:true,pop:25,dpr:1,tela:'1280x720',partes:'Ler a vila 900 ms; Fora do jogo (navegador, outras abas, memória) 150 ms',longa:1080});
const ev=JSON.parse(sent[0].split('\n')[2]);
ok('aviso ao Sentry leva as partes no título',ev.message.formatted.includes('Travada de 1117 ms')&&ev.message.formatted.includes('Ler a vila 900 ms'));
ok('e nos dados extras, com a tarefa longa do navegador',ev.extra.partes.startsWith('Ler a vila')&&ev.extra.tarefa_longa_ms===1080);
sent=[]; W.__vvPerf({ms:1200,fps:30}); const e2=JSON.parse(sent[0].split('\n')[2]); ok('sem partes (jogo antigo) o aviso sai como antes',e2.message.formatted==='Travada de 1200 ms (fps médio 30)'&&e2.extra.partes==='');
// ligações
const i0=html.indexOf('// ===== Parte 334'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('mede as partes do quadro e as mensagens da rede',['render','aiStep','updateHUD','saveWorldDb','loadFrom','onSnap','onGuestDiff','drawAll'].every(k=>blk.includes(`if(!${k}.w334) ${k}=wrap(${k},`)));
ok('troca o quadro anterior a cada quadro novo',/stepFrame=function\(now,vis\)\{ PT334\.last=PT334\.cur; PT334\.lastBt=PT334\.bt; PT334\.cur=\{\}; PT334\.bt=\{\};/.test(blk));
ok('pendura as partes no aviso de travada que já existia',/o\.partes=sum334\(PT334\.last,PT334\.prevTot,PT334\.lastBt,\+o\.ms\|\|0\)/.test(blk)&&html.includes('window.__vvPerf({ms:rawDt*1000'));
ok('sem eval no código',!/\beval\(/.test(blk));
console.log(`${n}/${t} ${n===t?'OK travadas 334':'FALHOU travadas 334'}`); process.exit(n===t?0:1);
