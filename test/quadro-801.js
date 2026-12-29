// Parte 801: quadro do Abismo no Elevador. Uso: node test/quadro-801.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u801', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const P=`bldPanel({type:'eb_elevador',done:true,x:S.center.x,y:S.center.y},me())`;
  E(`CAD.ab761=null; delete CAD.fd798; if(CAD.cav){ delete CAD.cav.baixo; delete CAD.cav.abismo; } delete CAD.ab774; CAD.ab778=null; CAD.gn782=null; CAD.pd783=null; 0`);
  ok('o painel do Elevador mostra Seu Abismo',J(`(()=>{ const h=${P}; return typeof h==='string'&&h.includes('Seu Abismo')&&h.includes('Grade da escada fechada')&&h.includes('Próximo passo: Vencer o Devorador'); })()`));
  ok('começa com quase tudo por fazer',J(`${V}.rows801().filter(r=>r.ok).length`)===0,J(`${V}.rows801()`));
  E(`CAD.fd798={w:1}; window.__vila.u761.seen761().v=[0,1]; window.__vila.u761.seen761().p=[0,1,2]; 0`);
  ok('a grade aberta vira ✓ e conta lugares e pedras',J(`(()=>{ const R=${V}.rows801(); return R[0].ok&&/2 de 4/.test(R[1].t)&&/3 de 7/.test(R[2].t); })()`),J(`${V}.rows801()`));
  ok('o próximo passo vira descobrir os lugares',J(`/Próximo passo: Andar pelo Bosque/.test(${V}.html801())`));
  E(`CAD.ab774={w:1}; 0`);
  ok('com o Titã vencido aparecem as Profundezas',J(`${V}.rows801().some(r=>/Profundezas/.test(r.t))&&${V}.rows801().some(r=>r.ok&&/Titã do Coração vencido/.test(r.t))`));
  ok('painel de Elevador ainda em obra não mostra o quadro',J(`!/Seu Abismo/.test(bldPanel({type:'eb_elevador',done:false,x:S.center.x,y:S.center.y},me())||'')`));
});
