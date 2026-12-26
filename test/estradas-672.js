// Parte 672: estradas para fora. Uso: node test/estradas-672.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u672';
  ok('parte carregada', E(`!!${U}`));
  ok('corta o centro, o fim e o que já é rua', E(`(()=>{ const P=[[0,0],[3,0],[9,0],[12,0],[18,0],[19,0],[20,0]]; const r=${U}.cut672(P,0,0,20,0,(x,y)=>x===12); return JSON.stringify(r)==='[[9,0]]'; })()`), E(`${U}.cut672([[0,0],[3,0],[9,0],[12,0],[18,0],[19,0],[20,0]],0,0,20,0,(x,y)=>x===12)`));
  ok('pronta só com tudo feito', E(`${U}.ready672([{i:1},{i:2}],x=>true)&&!${U}.ready672([{i:1},{i:2}],x=>x.i===1)&&!${U}.ready672([],x=>true)`));
  // um destino em terra: aldeia de mentira a 20 casas
  E(`const c=S.center; window.__to=(()=>{ for(let r=18;r<30;r++) for(const [dx,dy] of [[r,0],[-r,0],[0,r],[0,-r]]){ const x=c.x+dx,y=c.y+dy; if(inb(x,y)&&walk(x,y)&&${U}.route672(x,y)) return [x,y]; } return null; })();
     S.nb557={k:'roca',x:__to[0],y:__to[1],n:'Sítio Teste',ch:'X',pop:6,rel:0,st:{},d:1,tr:0,td:0}; S.era=2; S.stock.pedra=300; S.stock.tabuas=100;`);
  ok('achou destino com caminho', E(`!!__to`));
  ok('planeja a estrada até a aldeia', E(`(()=>{ const r=${U}.plan672(); return r&&r.k==='aldeia'&&r.t.length>0&&r.t.every(x=>x.w===0); })()`), E(`S.rd672`));
  ok('não planeja de novo a mesma', E(`${U}.plan672()===null`));
  E(`window.__r=S.rd672.r[0]; window.__p0=S.stock.pedra; for(let k=0;k<400;k++){ const n=${U}.next672(); if(!n) break; if(!${U}.build672(n.x)){ const i=n.r.t.indexOf(n.x); n.r.t.splice(i,1); } }`);
  ok('estrada pronta e gastou pedra', E(`__r.t.every(${U}.done672)&&S.stock.pedra<__p0`), E(`[S.stock.pedra,__r.t.length]`));
  ok('vira chão de estrada', E(`__r.t.every(x=>S.ground[x.i]===G.PATH)`));
  E(`${U}.next672();`); ok('marca como pronta', E(`__r.done===true`));
  ok('guarda pedra no armazém', E(`(S.stock.pedra=15, !${U}.canPay672({pedra:1}))`));
  ok('bicho não nasce do lado da estrada', E(`(()=>{ const x=__r.t[0]; return ${U}.onRoad672(x.i%W,(x.i/W|0)+1)&&!${U}.onRoad672(1,1); })()`));
  ok('monSpot evita a estrada', E(`(()=>{ for(let k=0;k<30;k++){ const s=monSpot('lobo'); if(s&&${U}.onRoad672(s.x,s.y)) return false; } return true; })()`));
  ok('governo mostra as estradas', E(`/Estradas para fora/.test(governoHTML(me(),true))&&/Até Sítio Teste/.test(governoHTML(me(),true))`));
  ok('salvar e limpar', E(`(()=>{ const d=snapshot(); const c=${U}.clean672(JSON.parse(JSON.stringify(d.rd672))); return c.r.length===1&&c.r[0].t.length===__r.t.length&&${U}.clean672({r:[{k:'x'}]}).r.length===0; })()`));
  E(`S.stock.pedra=300; ${U}.tick672();`);
  step(3);
});
