// Parte 815: o Titã do Coração com terceira fase no hardcore. Uso: node test/tita-815.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), V='window.__vila.u815';
  const n=J(`(()=>{ CAD.ab774={w:1,d:1}; CAD.hb807={}; const C=CAD.cav&&CAD.cav.abismo; if(C) delete C.bossDay; down774(me()); const m=DG.mon.find(m=>m.kind==='tita_coracao'); const r=m?m.max:0; dgExit(); return r; })()`);
  E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; CAD.pf817=null; if(DG) DG=null; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; 0`);
  const h=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='tita_coracao'); return m?m.max:0; })()`);
  ok('no hardcore o Titã tem bem mais vida',n>0&&h>=Math.round(n*1.9),{n,h});
  const p=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='tita_coracao'); const s=DIRS.map(([x,y])=>[m.x+x*2,m.y+y*2]).find(([x,y])=>dgWalk(x,y)&&!dgMonAt(x,y)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; m.hp=Math.floor(m.max*.3); return 1; })()`);
  step(.3);
  ok('com um terço da vida o peito abre e ele leva mais dano',J(`(()=>{ const m=DG.mon.find(m=>m.kind==='tita_coracao'); return !!m.ex815; })()`));
  const e=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='tita_coracao'); DG.tel152=[]; const ok=${V}.erupt(m); const safe=m.sf815||[]; const hit=safe.some(([x,y])=>DG.tel152.some(q=>q.x===x&&q.y===y)); return {ok,n:safe.length,hit,t:DG.tel152.length}; })()`);
  ok('Erupção: quase todo o chão, menos as casas seguras',e.ok&&e.n>=2&&!e.hit&&e.t>20,e);
  ok('fora do hardcore não há terceira fase',J(`(()=>{ dgExit(); CAD.hb807={}; const C=CAD.cav&&CAD.cav.abismo; if(C) delete C.bossDay; down774(me()); const m=DG.mon.find(m=>m.kind==='tita_coracao'); m.hp=Math.floor(m.max*.2); return 1; })()`)===1);
  step(.3);
  ok('…e o peito continua fechado',J(`(()=>{ const m=DG.mon.find(m=>m.kind==='tita_coracao'); return !m.ex815; })()`));
  ok('pura: casas seguras longe umas das outras',J(`(()=>{ let s=1; const r=()=>((s=(s*16807)%2147483647)/2147483647); const L=${V}.safe815(10,10,()=>true,r,4); return L.length===4&&L.every((a,i)=>L.every((b,j)=>i===j||Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])>=3)); })()`));
});
