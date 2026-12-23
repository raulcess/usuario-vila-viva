// Parte 380: F só esquiva e botões com a tecla certa. Roda sem navegador. Uso: node test/teclas-380.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const btn={}; let K={};
const C=load(['380'],{ $:id=>btn[id]||(btn[id]={dataset:{kb:'?'}}), PREF:{}, savePref(){},
  kbPhys159:lg=>{ for(const p in K) if(K[p]===lg) return p; return K[lg]&&K[lg]!==lg?null:lg; } },process.argv[2]);
const U=C.window.__vila.u380;
ok('comer mostra O',btn.eatBtn.dataset.kb==='O'); ok('montar mostra U',btn.rideBtn.dataset.kb==='U');
ok('ação mostra Espaço',btn.actBtn.dataset.kb==='Espaço'); ok('doar mostra G',btn.giveBtn.dataset.kb==='G');
K={KeyP:'KeyO',KeyO:'KeyP'}; C.savePref(); ok('tecla trocada aparece no botão',btn.eatBtn.dataset.kb==='P');
K={}; C.savePref(); ok('restaurar volta ao O',btn.eatBtn.dataset.kb==='O');
ok('nomes de tecla',U.lab380('Digit3')==='3'&&U.lab380('Comma')===','&&U.lab380('ShiftLeft')==='Shift');
const line=C.html.split('\n').find(l=>/ev\.code==='KeyG'\) give\(\)/.test(l)); ok('F não doa mais',!!line&&!/KeyF/.test(line));
ok('HTML já nasce com O e U',/id="eatBtn" data-kb="O"/.test(C.html)&&/id="rideBtn" data-kb="U"/.test(C.html));
ok('esquiva continua no F',/ev\.code!=='KeyF'\|\|ev\.repeat/.test(C.html));
report('teclas 380');
