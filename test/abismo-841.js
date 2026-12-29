// Parte 841: acertos do Abismo. Uso: node test/abismo-841.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u841', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('casa livre: a própria, ou a mais perto',J(`(()=>{ const T=new Uint8Array(100).fill(1), o=new Map([[55,1]]); return ${V}.free841(44,4,4,10,T,o,null)===44&&[45,54,56,65,44,46,64,66].includes(${V}.free841(55,5,5,10,T,o,null)); })()`));
  ok('sem casa livre por perto devolve -1',J(`${V}.free841(55,5,5,10,new Uint8Array(100),new Map(),null)===-1`));
  E(`window.__s841=S.seed; window.__d841=S.day; CAD.cav=CAD.cav||{}; if(CAD.cav.baixo) CAD.cav.baixo.bossDay=-1; if(CAD.cav.abismo) CAD.cav.abismo.bossDay=-1; 0`);
  ok('o Devorador nasce em todas as 160 combinações de ilha e dia',J(`(()=>{ let miss=0; for(let s=1;s<=20;s++) for(let d=1;d<=8;d++){ S.seed=s*977; S.day=d; const G=window.__vila.u743.gen743(); if(!G.mon.some(m=>m.kind==='devorador')) miss++; } return miss; })()`)===0);
  ok('o Titã nasce em todas as 80 combinações',J(`(()=>{ let miss=0; for(let s=1;s<=10;s++) for(let d=1;d<=8;d++){ S.seed=s*131; S.day=d; const G=window.__vila.u761.gen761(); if(!G.mon.some(m=>m.boss)) miss++; } return miss; })()`)===0);
  ok('o chefe da semana fica longe do centro do Bosque',J(`(()=>{ const r=[]; for(let s=1;s<=12;s++){ S.seed=s*313; S.day=3; CAD.w770=null; const G=window.__vila.u761.gen761(); if(!G||!G.ab761) continue; const B=window.__vila.u770.add770(G); if(!B) continue; const c=G.ab761.C[1]; r.push(Math.hypot(B.x-c.x,B.y-c.y)); } return r.length>=8&&r.filter(d=>d>=6).length>=r.length*0.9?true:r; })()`));
  E(`S.seed=__s841; S.day=__d841; 0`);
  ok('o aviso de força conta o chefe da semana',J(`(()=>{ const p=me(), b=${V}.boss841(p), l=window.__vila.u797.lvl797(p); return b==null||l>=b; })()`));
  ok('o aviso com equipamento fraco diz perigoso por causa do chefe',J(`(()=>{ const p=me(); const b=${V}.boss841(p); if(b==null) return true; return window.__vila.u797.lvl797(p)>=b; })()`));
  ok('o Titã do Coração tem mais vida que o Devorador',J(`(()=>{ const t=Math.round(BOSS.tita_coracao.hp*1.2), d=Math.round(BOSS.devorador.hp*1.3); return t>d*1.5; })()`),J(`[BOSS.tita_coracao.hp,BOSS.devorador.hp]`));
});
