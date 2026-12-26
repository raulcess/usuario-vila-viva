// Parte 652: atalho de ensaio. Uso: node test/historia-652.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u652';
  ok('parte carregada', E(`!!${U}`));
  ok('era mínima por ato', E(`${U}.era652(1)===1&&${U}.era652(2)===3&&${U}.era652(3)===5&&${U}.era652(4)===6&&${U}.era652(5)===7`));
  E(`S.hs403=null; S.era=0; S.day=3; hs403();`);
  const i13=E(`CH403.findIndex(c=>c.id==='c13')`);
  ok('pular para o capítulo 13 começa o capítulo', E(`${U}.jump652(${i13})&&S.hs403.c===${i13}&&S.hs403.st>0`));
  ok('a vila sobe para a era do ato III', E(`S.era>=5`));
  ok('capítulos anteriores ficam como vividos', E(`(()=>{ for(let j=0;j<${i13};j++) if(!(S.hs403.k[j]|0)) return false; return !(S.hs403.k[${i13}]|0); })()`));
  E(`hsTick403()`); ok('o motor segue no capítulo pulado', E(`S.hs403.c===${i13}`));
  const i1=E(`CH403.findIndex(c=>c.id==='c1')`);
  E(`${U}.jump652(${i1}); window.__vila.u405.tick405();`);
  ok('voltar ao capítulo 1 traz Tainá e a cena de chegada', E(`S.hs403.c===${i1}&&!!tai405()&&(S.hs404q||[]).some(x=>x.id==='c1a')`), E(`(S.hs404q||[]).map(x=>x.id)`));
  ok('capítulos depois do pulado ficam abertos de novo', E(`!(S.hs403.k[${i13}]|0)`));
  E(`window.__h0=hour(); ${U}.clock652('n');`); ok('relógio vai para a noite', E(`Math.abs(hour()-19.5)<0.01`), E(`hour()`));
  E(`${U}.clock652('m');`); ok('relógio vai para a manhã', E(`Math.abs(hour()-6)<0.01`));
  E(`window.__t0=S.t; ${U}.clock652('h');`); ok('+1 hora', E(`Math.abs(S.t-__t0-1/24)<1e-9`));
  E(`window.__t0=S.t; ${U}.clock652('d');`); ok('+1 dia', E(`Math.abs(S.t-__t0-1)<1e-9`));
  step(1); ok('o dia novo roda sem erro', E(`(S.day|0)>=1`));
  ok('o painel lista todos os capítulos', E(`(()=>{ const b=${U}.panel652(); const n=b.querySelectorAll('button').length; document.getElementById('en652').remove(); return n>=CH403.length+5; })()`));
  E(`window.__toasts=[]; const t0=toast; toast=function(m){ __toasts.push(m); return t0.apply(this,arguments); }; chatCmd85('/ensaio');`);
  ok('/ensaio fora do servidor próprio só avisa', E(`__toasts.some(m=>/servidor próprio/.test(m))&&!document.getElementById('en652')`));
  E(`onMod85({peer:'srv',data:{k:'ens',ok:false}})`); ok('servidor negando não abre o painel', E(`!document.getElementById('en652')`));
  E(`onMod85({peer:'srv',data:{k:'ens',ok:true}})`); ok('servidor liberando abre o painel', E(`!!document.getElementById('en652')`));
  E(`onMod85({peer:'x',data:{k:'ens',ok:true}}); document.getElementById('en652').remove(); onMod85({peer:'x',data:{k:'ens',ok:true}})`); ok('mensagem que não veio do servidor é ignorada', E(`!document.getElementById('en652')`));
});
