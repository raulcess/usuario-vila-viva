// Parte 838: cada toque no Espaço age na hora. Uso: node test/espaco-838.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`lobby=false; auto=false; try{ closeSheet(); }catch(e){} DLG404=null; window.__n838=0; window.__da838=doAction; doAction=function(){ __n838++; }; 0`);
  const tap=()=>{ E(`dispatchEvent(new KeyboardEvent('keydown',{code:'Space',key:' ',bubbles:true})); 0`); step(.1); E(`dispatchEvent(new KeyboardEvent('keyup',{code:'Space',key:' ',bubbles:true})); 0`); step(.6); };
  for(let i=0;i<8;i++) tap();
  ok('8 toques no Espaço dão 8 ações no mundo',J('__n838')===8,J('__n838'));
  E(`__n838=0; dispatchEvent(new KeyboardEvent('keydown',{code:'Space',key:' ',bubbles:true})); 0`); step(1.2); E(`dispatchEvent(new KeyboardEvent('keyup',{code:'Space',key:' ',bubbles:true})); 0`);
  ok('segurar o Espaço continua repetindo no ritmo de antes',J('__n838')>=2&&J('__n838')<=4,J('__n838'));
  E(`__n838=0; dispatchEvent(new KeyboardEvent('keydown',{code:'Space',key:' ',repeat:true,bubbles:true})); 0`); step(.05);
  ok('a repetição automática da tecla não conta como toque novo',J('__n838')===0,J('__n838'));
  E(`dispatchEvent(new KeyboardEvent('keyup',{code:'Space',key:' ',bubbles:true})); doAction=__da838; 0`);
});
