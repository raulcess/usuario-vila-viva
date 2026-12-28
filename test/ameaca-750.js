// Parte 750: ameaças novas e variações da Grande Ameaça. Uso: node test/ameaca-750.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const U='window.__vila.u738', V='window.__vila.u750', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`while(pop()<20) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.era=3; S.day=20; S.t=20.4; S.explored.fill(1); for(const k in LABEL) S.stock[k]=400; S.animals=[]; Date.now0=Date.now; window.__d=0; Date.now=()=>Date.now0()+window.__d; 0`);
  ok('oito ameaças, duas por estação, com chefes e bichos que existem',J(`GA738.length===8&&[0,1,2,3].every(s=>${V}.SE750(s).length===2)&&GA738.every(g=>BOSS[g.boss]&&MON[g.boss]&&g.m.every(k=>MON[k]))`));
  ok('não repete a última da estação',J(`(()=>{ const r=()=>.0; return [0,1,2,3].every(s=>{ const L=${V}.SE750(s); return ${V}.pick750(s,L[0],r)===L[1]&&${V}.pick750(s,L[1],r)===L[0]; }); })()`));
  ok('variações crescem com a sequência',J(`[${V}.rollVar750(0,Math.random).length,${V}.rollVar750(1,Math.random).length,${V}.rollVar750(5,Math.random).length].join()`)==='0,1,2');
  // cada ameaça nova roda do aviso ao fim sem erro
  const run=k=>J(`(()=>{ S.ga738=null; S.animals=[]; const p=me(); S.day=20; warn738('${k}'); const Q=S.ga738; if(!Q||Q.k!=='${k}') return 'não avisou'; S.day=Q.d; S.t=Q.d+.72; if(!start738()) return 'não começou'; return 'ok'; })()`);
  for(const g of ['iara','enxame','ossos','lua']){
    const r=run(g); let fim='', boss=false;
    if(r==='ok'){ for(let i=0;i<140&&!fim;i++){ E(`__d+=900; ${U}.tick738(); ${U}.hud738(); S.animals.filter(${U}.mine738).forEach(a=>{ if(a.boss) window.__b=1; if(Math.random()<.5){ a.hp=0; monDie(a,me()); } })`); step(.3); boss=boss||J('!!window.__b'); const Q=J('S.ga738'); if(Q.ph==='fim') fim=Q.res; } }
    ok(`${g}: vai do aviso ao fim, com chefe`,r==='ok'&&!!fim&&boss,{r,fim,boss}); E('window.__b=0');
  }
  // variações valendo
  const v=J(`(()=>{ S.ga738=null; S.animals=[]; S.ga750={id:0,v:[],st:3,last:''}; const r0=Math.random; warn738('mare'); S.ga750.v=['dupla','chefe']; const Q=S.ga738; S.day=Q.d; S.t=Q.d+.72; start738(); wave738(1); const n=${U}.R().q.length; const bl=Q.bl; boss738(); return {n,fr:Q.fr.length,bl0:bl,bl1:Q.bl,h:/Ondas dobradas/.test(html738(me()))}; })()`);
  ok('ondas dobradas trazem mais bichos',v.n>3*v.fr,v); ok('chefe teimoso muda de frente mais uma vez',v.bl1>=v.bl0,v); ok('painel mostra a variação',v.h,v);
  const b=J(`(()=>{ const a=S.stock.moedas, st=S.ga750.st; end738('venceu'); return {m:S.stock.moedas-a,st:S.ga750.st-st}; })()`);
  ok('vencer com variação paga mais e soma a sequência',b.st===1&&b.m>=80+60,b);
  ok('perder zera a sequência',J(`(()=>{ S.ga738.ph='luta'; end738('perdeu'); return S.ga750.st===0; })()`));
  ok('salva e carrega',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); const c=${V}.clean750(d.ga750); return !!c&&c.v.length===2; })()`));
});
