// Parte 756: lembranças das obras da Liga perto da fogueira. Uso: node test/liga-756.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u756', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const own=`(()=>{ let n=0; for(const k in S.dec136||{}) (S.dec136[k].s||[]).forEach(pc=>{ if(pc[2]===-756) n++; }); return n; })()`;
  ok('as peças existem na decoração',J(`Object.values(${V}.PC756).every(k=>cat136()[k])`));
  E(`S.lg741={k:'farol',ate:Date.now()+1e8,se:['farol','ponte','farol'],w:0}; S.lg756=null; 0`);
  ok('uma lembrança por obra diferente',J(`${V}.sync756()`)===2&&J(own)===2);
  ok('perto da fogueira',J(`S.lg756.L.every(x=>Math.max(Math.abs(x.i%W-S.center.x),Math.abs(((x.i/W)|0)-S.center.y))<=12)`));
  ok('não repete',J(`${V}.sync756()`)===0&&J(own)===2);
  E(`S.lg741.se.push('relogio'); 0`); ok('obra nova ganha a sua',J(`${V}.sync756()`)===1&&J(`S.lg756.L.some(x=>x.k==='relogio'&&S.dec136[x.i].s.some(pc=>pc[0]==='relogio_sol'))`));
  ok('se alguém tirar a peça, ela volta uma vez',J(`(()=>{ const x=S.lg756.L[0]; S.dec136[x.i].s=S.dec136[x.i].s.filter(pc=>pc[2]!==-756); return ${V}.sync756()===1; })()`));
  ok('salva e carrega',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); return ${V}.clean756(d.lg756).L.length===3; })()`));
});
