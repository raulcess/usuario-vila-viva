// Parte 619: fazer o que dá nas oficinas. Roda sem navegador. Uso: node test/lote-619.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog'); const D=require('./_doc610');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
let ten=false;
const C=load(['619'],Object.assign(D([]),{wsL:()=>1,tal:()=>ten,rcRow:(r,b,p)=>`<div class="row"><b>${r.n}</b><button class="small-btn" data-b="rc:${r.id}:1">Fazer</button><button class="small-btn ghost" data-b="rc:${r.id}:${ten?10:5}" disabled>×${ten?10:5}</button></div>`}),FILE);
const U=C.window.__vila.u619; ok('carregou',!!U);
ok('conta os lotes',U.max619({madeira:7,pedra:9},{madeira:2,pedra:3},5)===3);
ok('respeita o limite',U.max619({madeira:99},{madeira:1},5)===5&&U.max619({madeira:99},{madeira:1},10)===10);
ok('sem material, zero',U.max619({},{madeira:1},5)===0);
const r={id:'tabua',n:'Tábuas',in:{madeira:2}};
let h=C.rcRow(r,{},{bag:{madeira:6}}); ok('com 3 lotes aparece ×3 (tudo) antes do ×5',/data-b="rc:tabua:3"[^>]*>×3 \(tudo\)<\/button><button class="small-btn ghost" data-b="rc:tabua:5"/.test(h),h);
h=C.rcRow(r,{},{bag:{madeira:20}}); ok('com material para ×5, nada novo',!/tudo/.test(h));
h=C.rcRow(r,{},{bag:{madeira:2}}); ok('só 1 lote, nada novo',!/tudo/.test(h));
ten=true; h=C.rcRow(r,{},{bag:{madeira:16}}); ok('com o talento, até ×10: ×8 (tudo)',/rc:tabua:8"[^>]*>×8 \(tudo\)/.test(h));
ok('versão',C.VER214==='619');
report('fazer o que dá 619');
