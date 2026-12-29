// Parte 847: Estilhaço do Abismo, só no hardcore. Uso: node test/estilhaco-847.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u847';
  ok('o material existe',J(`!!(LABEL.estilhaco_abismo&&RES.includes('estilhaco_abismo')&&WEIGHT.estilhaco_abismo>0&&VALUE.estilhaco_abismo>0)`));
  ok('fora do hardcore não sai nada',J(`${U}.amt847('sentinela_primeira',true,false,.1)===0&&${U}.amt847('guarda_osso',false,false,0)===0`));
  ok('cada chefe novo deixa 2 ou 3',J(`Object.keys(window.__vila.u807.REG807).every(k=>{ const a=${U}.amt847(k,false,true,.9), b=${U}.amt847(k,false,true,.1); return a===2&&b===3; })`));
  ok('o Titã deixa 3 no hardcore',J(`${U}.amt847('tita_coracao',true,true,.9)===3`));
  ok('bicho comum deixa às vezes',J(`${U}.amt847('guarda_osso',false,true,.01)===1&&${U}.amt847('guarda_osso',false,true,.5)===0`));
  ok('matar um chefe novo no hardcore dá estilhaço e conta no que se perde ao desmaiar',J(`(()=>{ const p=me(); p.bag={}; const k=Object.keys(window.__vila.u807.REG807)[0]; const m={id:9,kind:k,x:3,y:3,hp:0,max:9,boss:false,hc807b:1}; DG={hc807:{base:{}},loot:{},mon:[m],obj:new Map(),w:20,h:20,t:new Uint8Array(400),px:2,py:3,fx:2,fy:3,face:[1,0],ci:{key:'x',t:1},floor:1}; try{ dgKill(m,p); }catch(e){} const ok=(p.bag.estilhaco_abismo|0)>=2&&(DG.loot.estilhaco_abismo|0)>=2; DG=null; return ok; })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
