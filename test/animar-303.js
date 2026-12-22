// Parte 303: abrir com vida. Uso: node test/animar-303.js [caminho/vila-viva.html]
const {html,ok,run,fim}=require('./lib-29x.js');
const a=html.indexOf('const CSS303='), b=html.indexOf('var FX303=0;'); const C=run(html.slice(a,b),{},['CSS303']).CSS303;
ok('CSS bem formado',(C.match(/\{/g)||[]).length===(C.match(/\}/g)||[]).length);
ok('painel sobe e assenta com quique',/@keyframes sh303\{0%\{opacity:0;transform:translateY\(28px\)\}65%[^}]*translateY\(-5px\)/.test(C)&&C.includes('.sheet:not([hidden]){animation:sh303'));
ok('janelas do centro crescem sem sair do centro',C.includes('transform:translateX(-50%) scale(.92)')&&C.includes('.ov160,#cal159,#th160,#jn171,#vg277,#arq176{animation:popc303'));
ok('configurações (canto direito) crescem a partir do canto',C.includes('transform-origin:top right')&&C.includes('#cfg86{animation:popr303'));
ok('troca de aba aparece suave',C.includes('#sheetBody.fx303{animation:fade303')&&html.includes("if(ev.target.closest('[data-tab],[data-grp]')) setTimeout(tabFx303,0);"));
ok('menos movimento desliga tudo',C.includes('@media (prefers-reduced-motion:reduce){.sheet:not([hidden]),.ov160'));
ok('nada fica escondido no fim (todas terminam visíveis)',(C.match(/100%\{[^}]*\}/g)||[]).every(k=>!/opacity:0/.test(k)));
fim('animar 303');
