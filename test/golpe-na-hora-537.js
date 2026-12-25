// Parte 537: golpe no convidado sai na hora. Roda sem navegador. Uso: node test/golpe-na-hora-537.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const sent=[]; let ticks=0;
const C=load(['537'],{role:'host',hitQ:[],netEmit:(t,m)=>sent.push([t,m]),hostTick(dt){ ticks++; }},FILE);
C.S.t=3.25; const U=C.window.__vila.u537; ok('carregou',!!U);
ok('pura: recado só com golpes',JSON.stringify(U.msg537(1,[[7,2]]))==='{"t":1,"d":1,"hit":[[7,2]]}');
C.hostTick(.016); ok('sem golpe não manda nada',sent.length===0&&ticks===1);
C.hitQ.push([7,2,3,4,'lobo',0,9]); C.hostTick(.016); ok('golpe sai no mesmo quadro',sent.length===1&&sent[0][0]==='st'&&sent[0][1].hit[0][0]===7&&sent[0][1].d===1);
ok('fila esvazia (não manda duas vezes)',C.hitQ.length===0);
C.role='guest'; C.hitQ.push([1,1]); C.hostTick(.016); ok('convidado não manda',sent.length===1);
// o convidado aplica o recado: o onSt original não apaga bichos sem a lista 'a'
const h=fs.readFileSync(FILE,'utf8'); ok('onSt só apaga bichos quando vem a lista',/if\(Array\.isArray\(d\.a\)\)\{ const now=performance\.now\(\), seen=new Set\(\);/.test(h)&&/if\(Array\.isArray\(d\.hit\)\) d\.hit\.forEach/.test(h));
ok('versão',C.VER214==='537');
report('golpe na hora 537');
