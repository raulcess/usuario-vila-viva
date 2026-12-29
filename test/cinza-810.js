// Parte 810: o Senhor da Cinza. Uso: node test/cinza-810.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), R='window.__vila.u807.REG807.senhor_cinza', V='window.__vila.u810';
  E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; CAD.pf817=null; if(DG) DG=null; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; 0`);
  const a=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='senhor_cinza'); return m?{zz:m.zz807,b:${V}.braz(true).length}:null; })()`);
  ok('no hardcore ele dorme com quatro braseiros acesos em volta',a&&a.zz&&a.b>=3,a);
  E(`window.__vila.u807.wake807(DG.mon.find(m=>m.kind==='senhor_cinza')); 0`);
  const p=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='senhor_cinza'); const n0=${V}.braz(true).length; ${R}.go(m,'apagar'); const n1=${V}.braz(true).length; return {n0,n1,dim:DG.dim776>performance.now()}; })()`);
  ok('apaga um braseiro e a sua luz',p.n1===p.n0-1&&p.dim,p);
  const d=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='senhor_cinza'); while(${V}.braz(true).length) ${R}.go(m,'apagar'); ${R}.tick(m,.1); return {dk:m.dk810}; })()`);
  ok('com tudo apagado ele fica mais forte',d.dk===true,d);
  const l=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='senhor_cinza'); const b=${V}.braz(false)[0]; m.fx=m.x=b[0]+1; m.fy=m.y=b[1]; const p=me(); p.bag.carvao=2; const r=${V}.light(p,{o:b[2],x:b[0],y:b[1]}); return {r,c:p.bag.carvao,on:b[2].k,dn:m.dn810>performance.now(),mul:${R}.mul({a:m,cat:'espada'})}; })()`);
  ok('reacender com carvão perto dele derruba o morcego',l.r&&l.c===1&&l.on==='brz810'&&l.dn&&l.mul===1.6,l);
  const m2=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='senhor_cinza'); m.dn810=0; return {near:${R}.mul({a:m,cat:'espada'}),dive:${R}.go(m,'mergulho')}; })()`);
  ok('perto do braseiro aceso apanha mais e não mergulha',m2.near===1.4&&m2.dive===false,m2);
  const k=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='senhor_cinza'); m.hp=0; dgKill(m,me()); return CAD.hb807.senhor_cinza===S.day; })()`);
  ok('vencido fica para amanhã',k);
});
