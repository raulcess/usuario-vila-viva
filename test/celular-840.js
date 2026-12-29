// Parte 840: Voltar do Android com fala aberta e mapa que rola. Uso: node test/celular-840.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u613', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`lobby=false; try{ closeSheet(); }catch(e){} try{ cfgToggle86(false); }catch(e){} SC404.t840={t:'O Guardião',l:[['guardiao','Oi! Que bom que você chegou.']]}; dlgOpen404('t840'); 0`);
  ok('com a fala aberta, Voltar conta como fechar',J(`${V}.open613()===true`));
  E(`${V}.close613(); 0`);
  ok('Voltar fecha a fala',J(`!DLG404`));
  ok('e não abre as Configurações',J(`!document.getElementById('cfg86')`));
  E(`window.__ch840=window.__vila.u566.choice566('O Guardião','Vamos?',[['a','Vamos!'],['b','Já sei jogar']],()=>{}); 0`);
  ok('com uma escolha na tela, Voltar não fecha nem abre Configurações',J(`(()=>{ ${V}.close613(); const c=document.getElementById('ch566'); return !!c&&!c.hidden&&!document.getElementById('cfg86'); })()`));
  E(`document.getElementById('ch566').hidden=true; 0`);
  ok('o mapa pode rolar em tela baixa',J(`(()=>{ const css=[...document.querySelectorAll('style')].map(s=>s.textContent).join(' '); return /\\.mapwrap\\{overflow-y:auto/.test(css)&&/\\.mapwrap>\\.mapbox\\{margin:auto\\}/.test(css); })()`));
});
