// Parte 616: barra rápida pelo item. Roda sem navegador. Uso: node test/barra-616.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog'); const D=require('./_doc610');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const C=load(['616'],Object.assign(D(['sheetBody']),{ITEMS:{machado:{n:'Machado'}},NUT62:{maca:1},LABEL:{maca:'Maçã'},DISH:{sopa:{n:'Sopa'}},PREF:{},renderSheet(){},hbGet160:()=>C.PREF.hb160||Array(9).fill(null),hbInfo160:(p,s)=>({n:s.k})}),FILE);
const U=C.window.__vila.u616; ok('carregou',!!U);
const E=Array(9).fill(null);
let L=U.put616(E,2,{t:'i',k:'machado'}); ok('põe no número',L[2]&&L[2].k==='machado'&&L.length===9);
L=U.put616(L,5,{t:'i',k:'machado'}); ok('muda de lugar sem repetir',!L[2]&&L[5].k==='machado');
L=U.put616(L,5,{t:'f',k:'maca'}); ok('troca o que estava no número',L[5].k==='maca'&&U.where616(L,{t:'i',k:'machado'})===-1);
L=U.put616(L,-1,{t:'f',k:'maca'}); ok('tirar',L.every(x=>!x));
ok('onde está',U.where616(U.put616(E,7,{t:'d',k:'sopa'}),{t:'d',k:'sopa'})===7);
const M=U.cand616({items:['machado'],bag:{maca:3},dish:{sopa:1}},{ITEMS:C.ITEMS,NUT62:C.NUT62,LABEL:C.LABEL,DISH:C.DISH});
ok('acha pelo nome: ferramenta, comida e prato',M.get('Machado').t==='i'&&M.get('Maçã').t==='f'&&M.get('Sopa').t==='d');
ok('comida que acabou não entra',!U.cand616({items:[],bag:{maca:0}},{ITEMS:{},NUT62:{maca:1},LABEL:{maca:'Maçã'}}).has('Maçã'));
ok('rótulo com o número',U.lab616(U.put616(E,3,{t:'i',k:'machado'}),{t:'i',k:'machado'})==='Tecla 4'&&U.lab616(E,{t:'i',k:'machado'})==='Tecla');
const h=U.chooser616(U.put616(E,0,{t:'i',k:'machado'}),{t:'i',k:'machado'},{}); ok('escolha mostra 1 a 9 e Tirar',(h.match(/data-p616="\d"/g)||[]).length===9&&/data-p616="-1"/.test(h)&&/class="small-btn busy on"/.test(h));
ok('versão',C.VER214==='616');
report('barra rápida pelo item 616');
