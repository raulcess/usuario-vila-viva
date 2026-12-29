// Parte 817: chefes nas Profundezas. Uso: node test/profundezas-817.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), V='window.__vila.u817';
  ok('o andar 5 é sempre do Verme-Rei e o Sem-Nome só do 15 em diante',J(`(()=>{ for(let d=1;d<40;d++){ if(${V}.pick817(5,7,d)!=='verme_rei') return false; if(${V}.pick817(10,7,d)==='sem_nome') return false; } return true; })()`));
  ok('os andares variam',J(`(()=>{ const s=new Set(); for(let d=1;d<30;d++) s.add(${V}.pick817(10,3,d)); return s.size>=3; })()`));
  E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; CAD.pf817=null; if(DG) DG=null; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; 0`);
  const a=J(`(()=>{ down780(); dgFloor(5); const m=DG.mon.find(m=>m.pf813); if(!m) return null; const k=m.kind; window.__vila.u807.wake807(m); m.hp=0; const g=me().bag.gema|0; dgKill(m,me()); const C=${V}.st(); return {k,day:(CAD.hb807||{})[k],f:C.f,n:C.n,g:(me().bag.gema|0)-g}; })()`);
  ok('vencer no andar 5 conta o andar, dá o extra e não gasta a vez dele no Abismo',a&&a.k==='verme_rei'&&a.day===undefined&&a.f.includes(5)&&a.n===1&&a.g>=1,a);
  ok('o mesmo andar não tem chefe de novo no mesmo dia',J(`(()=>{ dgFloor(5); return !DG.mon.some(m=>m.pf813); })()`));
  ok('o andar 10 tem outro chefe',J(`(()=>{ dgFloor(10); const m=DG.mon.find(m=>m.pf813); return !!m&&m.max>0; })()`));
});
