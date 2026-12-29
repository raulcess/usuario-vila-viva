// Parte 792: Tainá chega pela praia também em ilha grande. Uso: node test/taina-792.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u792`));
  // 25 ilhas; a de número 11 (semente 88109) é a ilha grande em que ela aparecia longe da água
  const r=JSON.parse(E(`JSON.stringify((()=>{ const out=[]; for(let k=0;k<25;k++){ newWorld(1000+k*7919); S.ctrl=S.ents[0].id; window.__setH=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); }; S.hs403=null; S.hs404q=[]; S.era=1; S.day=7; __setH(10); const H=hs403(); H.c=CH403.findIndex(c=>c.id==='c1'); H.st=0; hsTick403(); window.__vila.u405.tick405(); const t=tai405(); const any=Array.from(S.ground).some((g,i)=>g===G.SAND&&window.__vila.u688.wet688(i%W,(i/W)|0,6)); out.push({k,ok:!!t&&(!any||window.__vila.u688.wet688(t.x,t.y,6)&&!!window.__vila.u654.sea654(t.x,t.y,8)),t:t&&[t.x,t.y],sand:S.ground[t?idx(t.x,t.y):0]===G.SAND}); } return out; })())`));
  ok('em todas as ilhas com praia ela chega na areia com água perto', r.every(x=>x.ok&&x.sand), r.filter(x=>!x.ok||!x.sand));
  ok('a ilha grande também', r[11].ok, r[11]);
  ok('a busca pura acha a areia molhada mais perto', E(`(()=>{ newWorld(1000+11*7919); const q=window.__vila.u792.near792(S.center.x,S.center.y,(x,y)=>inb(x,y)&&walk(x,y)&&!bldAt(x,y)&&S.ground[idx(x,y)]===G.SAND,30); return !!q&&window.__vila.u688.wet688(q.x,q.y,6)&&Math.hypot(q.x-S.center.x,q.y-S.center.y)>=30; })()`));
  step(2);
});
