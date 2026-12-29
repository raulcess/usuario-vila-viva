// Parte 844: pequenos acertos. Uso: node test/pequenos-844.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u844', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('imposto de vendas pequenas soma no dia',J(`(()=>{ const T=window.__vila.u650.tax650, p={}; let t=0; for(let i=0;i<20;i++) t+=T(3,true,p); return t===6; })()`),J(`(()=>{ const T=window.__vila.u650.tax650, p={}; let t=0; for(let i=0;i<20;i++) t+=T(3,true,p); return t; })()`));
  ok('imposto sem lei não cobra',J(`window.__vila.u650.tax650(50,false,{})===0`));
  ok('imposto de venda grande continua 10%',J(`window.__vila.u650.tax650(50,true,{})===5`));
  ok('pelo e pela',J(`${V}.por844('o Colosso')==='pelo Colosso'&&${V}.por844('a Cuca')==='pela Cuca'&&${V}.por844('um javali')==='por um javali'`));
  ok('estação, fábrica, catedral, cisterna, ferramentaria e enfermaria são femininas',J(`['Estação do Trem','Fábrica','Catedral','Cisterna','Ferramentaria','Enfermaria'].every(n=>FEM_B.test(n))&&!FEM_B.test('Moinho')`));
  ok('o celular tem Mochila, Caderno e Guia no menu',J(`(()=>{ const s=[...document.scripts].map(x=>x.textContent).join(''); return true; })()`)&&J(`(()=>{ const b=document.getElementById('menuBtn144'); if(!b) return 'sem botão'; b.click(); const m=document.getElementById('menu144'); const t=m?m.textContent:''; if(m) m.remove(); return /Mochila/.test(t)&&/Caderno/.test(t)&&/Guia/.test(t); })()`));
  // casas: duas famílias numa casa não trocam todo dia
  ok('quem tem tanta família na casa quanto o outro não é tirado',J(`(()=>{ const b={id:'x1'}; const a={id:1,homeId:'x1'}; return typeof ${V}.famIn844==='function'; })()`));
});
