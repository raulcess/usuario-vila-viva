// Parte 743: o Mundo de Baixo. Uso: node test/baixo-743.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u743';
  E(`while(pop()<38) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.era=5; S.day=31; S.t=30.4; for(const k in LABEL) S.stock[k]=500; S.stock.moedas=2000; S.animals=[]; me().bag={};`);
  ok('em 30 ilhas, todo lugar dá para alcançar e nada fica sem posição',E(`(()=>{ for(let s=1;s<=30;s++){ const M=${U}.map743(s*104729+3); if(!M.C.every(c=>M.dist[c.y*M.w+c.x]>=0)||[...M.lamp,...M.ped,...M.lum,...M.bai].some(i=>i<0||M.dist[i]<0)) return false; } return true; })()`));
  ok('o mapa é sempre o mesmo na mesma ilha',E(`(()=>{ const a=${U}.gen743(), d=S.day; S.day+=3; const b=${U}.gen743(); S.day=d; return a.t.join('')===b.t.join('')&&a.sx===b.sx; })()`));
  ok('nada tapa a passagem para lampião, pedra e morador',E(`(()=>{ const F=${U}.gen743(), M=F.mb743, w=F.w, q=[F.sy*w+F.sx], v=new Set(q); for(let k=0;k<q.length;k++){ const x=q[k]%w,y=(q[k]/w)|0; for(const [a,b] of DIRS){ const n=(y+b)*w+x+a; if(!F.t[n]||v.has(n)||F.obj.has(n)) continue; v.add(n); q.push(n); } } return [...M.lamp,...M.ped,...M.lum,M.bai[0]].every(i=>DIRS.some(([a,b])=>v.has(i+a+b*w))); })()`));
  ok('a vila ergue o Elevador sozinha',E(`(()=>{ ${U}.day743(); const b=blds().find(b=>b.type==='eb_elevador'); if(b) completeBld(b); return !!b&&b.done&&/Descer ao Mundo/.test(bldPanel(b,me())); })()`));
  ok('desce, e a vila fica sabendo',E(`${U}.down743(me())&&!!DG&&DG.ci.key==='baixo'&&S.mb743.op===1`));
  E(`window.__go=k=>{ const D=DG; let r=null; D.obj.forEach((o,i)=>{ if(r||o.k!==k) return; for(const [a,b] of DIRS){ const n=i+a+b*D.w; if(D.t[n]&&!D.obj.has(n)){ D.mon=D.mon.filter(m=>Math.abs(m.x-n%D.w)+Math.abs(m.y-((n/D.w)|0))>2); D.px=D.fx=n%D.w; D.py=D.fy=(n/D.w)|0; D.face=[-a,-b]; r=o; return; } } }); return r; };`);
  ok('acende lampião com material, e ele fica aceso',E(`(()=>{ const o=__go('lamp743'); dgAction(me()); const a=S.mb743.l.length; me().bag={resina:1,ervas:2}; dgAction(me()); return a===0&&S.mb743.l.length===1&&o.k==='luz743'&&!me().bag.resina; })()`),E(`JSON.stringify(S.mb743)`));
  ok('a cada quatro luzes a vila ganha, uma vez só',E(`(()=>{ const m=S.stock.moedas; [0,1,2,3,4,4].forEach(n=>${U}.act743('lamp',n,me())); const a=S.stock.moedas; return a>=m+80&&a<m+200&&S.mb743.rw===1; })()`));
  ok('conversa, favor e amizade',E(`(()=>{ __go('lumi743'); for(const k in LABEL) me().bag[k]=9; const a=S.mb743.am; dgAction(me()); const b=document.querySelector('#mb743 [data-mb743^="f:"]'); b.click(); const c=document.querySelector('#mb743 [data-mb743^="f:"]'); return S.mb743.am===a+4&&!c; })()`),E(`JSON.stringify(S.mb743)`));
  ok('troca uma vez por dia com cada um',E(`(()=>{ const b=document.querySelector('#mb743 [data-mb743^="t:"]'); if(!b) return false; b.click(); return !document.querySelector('#mb743 [data-mb743^="t:"]'); })()`));
  ok('ler as seis pedras dá prêmio uma vez',E(`(()=>{ const g=me().bag.gema|0; for(let i=0;i<6;i++) ${U}.stone743(i); const a=me().bag.gema; ${U}.stone743(2); return a===g+3&&me().bag.gema===a; })()`));
  ok('bairro cobra, espera e rende',E(`(()=>{ const a=${U}.act743('bairro',0,me()), b=${U}.act743('bairro',0,me()), m=S.stock.minerio; ${U}.day743(); return a===null&&typeof b==='string'&&S.mb743.b===1&&S.stock.minerio===m+2; })()`));
  ok('convidado acende, mas não gasta o armazém sem permissão',E(`(()=>{ const g=S.ents.find(e=>e.id!==S.ctrl), b=S.mb743.b; S.day+=5; const n=S.mb743.l.length; reqApply(['mb743','lamp',9],g.id); reqApply(['mb743','bairro',0],g.id); return S.mb743.l.length===n+1&&S.mb743.b===b; })()`));
  step(3); ok('roda no jogo de verdade',E(`!!DG&&DG.ci.key==='baixo'`));
  ok('sobe de volta e lembra o que viu',E(`(()=>{ const n=DG.seen.reduce((a,b)=>a+b,0); dgExit(''); ${U}.down743(me()); const m=DG.seen.reduce((a,b)=>a+b,0); dgExit(''); return !DG&&m>=n; })()`));
  ok('fica no save',E(`(()=>{ const a=JSON.stringify(${U}.clean743(S.mb743)), r=JSON.stringify(snapshot()); return loadFrom(r)&&JSON.stringify(S.mb743)===a; })()`));
  ok('save estranho não quebra',E(`(()=>{ const o=${U}.clean743({l:[99,'x',-3,1,1],am:1e9,b:-4}); return o.l.every(n=>n>=0&&n<=11)&&o.am===100&&o.b===0; })()`));
});
