// Parte 618: vida de quem está com você. Roda sem navegador. Uso: node test/grupo-618.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog'); const D=require('./_doc610');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
let pres0=0; const C=load(['618'],Object.assign(D(['meChip']),{pres410:(pr,p)=>{ pres0++; },hpOf:e=>e.hp==null?10:e.hp,hpMax:()=>10,lobby:false,NET:null,DG:null}),FILE);
const U=C.window.__vila.u618; ok('carregou',!!U);
const L=U.list618({x:10,y:10},[{n:'Ana',x:12,y:10,hp:7},{n:'Bia',x:40,y:40,hp:10},{n:'Caio',x:10,y:11,hp:2},{self:1,n:'Eu',x:10,y:10}],{n:'Dita',hp:4,max:8});
ok('só quem está perto, do mais perto ao mais longe, e o morador por último',L.map(r=>r.n).join(',')==='Caio,Ana,Dita',L);
ok('vida em fração',L[0].f===.2&&L[1].f===.7&&L[2].f===.5&&L[2].k==='mor');
ok('nas cavernas vale o andar, não a distância',U.list618({x:0,y:0},[{n:'Ana',x:99,y:99,hp:5,dg:1}],null).length===1);
ok('sem vida informada conta cheia',U.list618({x:0,y:0},[{n:'Ana',x:1,y:0,hp:null}],null)[0].f===1);
ok('no máximo 4 jogadores',U.list618({x:0,y:0},[1,2,3,4,5,6].map(i=>({n:'J'+i,x:i,y:0,hp:10})),null).length===4);
ok('sozinho, nada',U.html618([])==='');
const h=U.html618(L); ok('quadrinho com nomes e barras',/Com você/.test(h)&&/Caio<\/span>/.test(h)&&/width:20%/.test(h)&&/class="pt618r low"/.test(h)&&/🤝 Dita/.test(h));
const pr={c:5}; C.pres410(pr,{hp:6}); ok('manda a própria vida junto com a posição',pr.h618===6&&pres0===1);
const pr2={c:0}; C.pres410(pr2,{hp:6}); ok('sem personagem não manda',pr2.h618===undefined);
ok('versão',C.VER214==='618');
report('com você 618');
