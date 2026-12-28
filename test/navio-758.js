// Parte 758: o Estaleiro melhora o navio. Uso: node test/navio-758.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u758', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.t=10.3; S.day=30; for(const k in LABEL) S.stock[k]=300; S.nv758=null; window.__I=isles176()[0]; __I.d=1; me().bag={}; 0`);
  ok('materiais das melhorias existem',J(`Object.values(${V}.UP758).every(u=>Object.keys(u.c).every(k=>LABEL[k]))`));
  ok('batizar o navio',J(`${V}.name758('Garça Azul',me())===null&&S.nv758.nm==='Garça Azul'`)); ok('nome curto ou com sinais não passa',J(`typeof ${V}.name758('<',me())==='string'&&S.nv758.nm==='Garça Azul'`));
  ok('melhorar custa mais a cada nível e para no 3',J(`(()=>{ const a=S.stock.tabuas; ${V}.up758('casco',me()); const g1=a-S.stock.tabuas; const b=S.stock.tabuas; ${V}.up758('casco',me()); const g2=b-S.stock.tabuas; ${V}.up758('casco',me()); return g2===2*g1&&${V}.lv758('casco')===3&&typeof ${V}.up758('casco',me())==='string'; })()`));
  ok('o painel do Estaleiro mostra tudo',J(`(()=>{ const h=${V}.panel758(me()); return /Casco reforçado: nível 3/.test(h)&&/Garça Azul/.test(h)&&/Velas novas/.test(h); })()`));
  const run=lv=>J(`(()=>{ S.nv758.lv.vela=${lv}; DG=null; begin742(me(),__I,null); const N=DG.nv; N.o=[]; N.L=900; N.wind=0; N.sail=3; for(let i=0;i<50;i++) tick742(.1); const r={v:N.v,n:DG.ci.n,K:K742.v}; DG=null; return r; })()`);
  const a=run(0), b=run(3); ok('velas novas: mais rápido',b.v>a.v*1.15,[a,b]); ok('o nome aparece a bordo',b.n==='Garça Azul'); ok('constantes do navio voltam ao normal',a.K===b.K);
  ok('casco reforçado às vezes segura a pedra',J(`(()=>{ DG=null; begin742(me(),__I,null); const N=DG.nv; let kept=0; const r0=Math.random; for(let i=0;i<20;i++){ N.holes=[]; DG.obj.forEach((o,k)=>{ if(o.k==='furo') DG.obj.delete(k); }); Math.random=()=>i<10?.1:.9; hole742(N,'Bateu numa pedra!'); Math.random=r0; if(!N.holes.length) kept++; } DG=null; return kept===10; })()`));
  ok('porão maior às vezes dá o dobro',J(`(()=>{ S.nv758.lv.porao=3; DG=null; begin742(me(),__I,null); me().bag={}; const r0=Math.random; Math.random=()=>.05; gift742('wreck'); Math.random=r0; const m=me().bag.moedas|0; DG=null; return m>=2*(18+8); })()`));
  ok('convidado com permissão melhora pelo pedido',J(`(()=>{ const g=S.ents.find(e=>e.id!==S.ctrl&&!PROF[e.prof].child); S.mayor=g.id; reqApply(['nv758','up','canhao'],g.id); return ${V}.lv758('canhao')===1; })()`));
  ok('salva e carrega',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); const c=${V}.clean758(d.nv758); return c.nm==='Garça Azul'&&c.lv.casco===3; })()`));
});
