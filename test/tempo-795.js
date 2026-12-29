// Parte 795: o tempo não atrasa em aparelho lento. Uso: node test/tempo-795.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('conta certa de passos',J(`[extra795(.016,2),extra795(.05,2),extra795(.1,2),extra795(.2,2),extra795(.5,2),extra795(2,2)]`).join()==='0,0,1,3,5,0');
  ok('passo caro não toma o quadro todo',J(`[extra795(.2,40),extra795(.4,40),extra795(.4,10),extra795(.1,60)]`).join()==='1,2,5,0');
  const anda=(ms,on)=>J(`(()=>{ K795.on=${on}; R795.ms=1; const r0=render; render=()=>{}; lobby=false; auto=false; const a=S.t; let n=last; for(let i=0;i<20;i++){ n+=${ms}; lastInput=performance.now(); stepFrame(n,true); } render=r0; K795.on=true; return (S.t-a)*DAY; })()`);
  anda(150,true); E('K795.part=99'); ok('a 7 quadros por segundo o tempo anda certo',Math.abs(anda(150,true)-3)<.06); ok('antes andava a um terço',Math.abs(anda(150,false)-1)<.06); ok('a 15 quadros por segundo também',Math.abs(anda(70,true)-1.4)<.03); ok('em aparelho rápido nada muda',Math.abs(anda(16,true)-.32)<.01);
  ok('o medidor de quadros continua vendo o quadro inteiro',J(`(()=>{ const l=last; stepFrame(l+150,true); return last===l+150; })()`));
  ok('em segundo plano não faz passo a mais',J(`(()=>{ const a=R795.extra; stepFrame(last+200,false); return R795.extra===a; })()`));
  { const v=J(`(()=>{ const o=[]; const r0=render; render=()=>{}; for(const m of [70,150,300]){ R795.ms=1; const a=S.t; let n=last; for(let i=0;i<20;i++){ n+=m; lastInput=performance.now(); stepFrame(n,true); } o.push((S.t-a)*DAY/(20*m/1000)); } render=r0; return o; })()`); console.log('jogo/real',v); }
  step(3);
});
