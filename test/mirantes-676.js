// Parte 676: mirantes nos picos. Uso: node test/mirantes-676.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u676';
  ok('parte carregada', E(`!!${U}`));
  ok('pontuação conta serra e neve', E(`(()=>{ const g=new Uint8Array(W*H).fill(G.GRASS); g[idx(10,9)]=G.MOUNT; g[idx(11,10)]=G.SNOW; return ${U}.score676(g,10,10)===3; })()`));
  // garante uma serra longe da vila
  E(`const c=S.center; window.__mx=Math.min(W-12,c.x+30); window.__my=c.y; for(let y=__my-6;y<=__my+6;y++) for(let x=__mx-6;x<=__mx+6;x++){ const i=idx(x,y); if(bldAt(x,y)) continue; S.obj[i]=O.NONE; S.ground[i]=(Math.abs(x-__mx)<=1&&Math.abs(y-__my)<=1)?G.GRASS:(Math.max(Math.abs(x-__mx),Math.abs(y-__my))<=3?G.SNOW:G.MOUNT); }
     delete S.mi676;`);
  ok('a ilha ganha mirantes', E(`${U}.list676().length>=1`), E(`S.mi676`));
  ok('o mirante da serra feita entrou', E(`${U}.list676().some(o=>Math.abs(o.x-__mx)<=1&&Math.abs(o.y-__my)<=1)`), E(`S.mi676.L`));
  ok('mirantes longe uns dos outros', E(`(()=>{ const L=${U}.list676(); for(const a of L) for(const b of L) if(a!==b&&Math.hypot(a.x-b.x,a.y-b.y)<${U}.K676.gap) return false; return true; })()`));
  ok('mirantes longe da vila', E(`${U}.list676().every(o=>Math.hypot(o.x-S.center.x,o.y-S.center.y)>=${U}.K676.far)`));
  ok('mirante em chão onde dá para pisar', E(`${U}.list676().every(o=>walk(o.x,o.y))`));
  E(`window.__o=${U}.list676().find(o=>Math.abs(o.x-__mx)<=1&&Math.abs(o.y-__my)<=1); S.explored.fill(0); const p=me(); p.x=__o.x+3; p.y=__o.y; window.__m0=p.bag.moedas|0; window.__x0=(p.sk||{}).explorador||0;`);
  ok('longe do mirante nada acontece', E(`${U}.tick676()===null`));
  E(`me().x=__o.x; me().y=__o.y; window.__r=${U}.tick676();`);
  ok('no mirante a vista abre o mapa em volta', E(`__r&&__r.n>1000&&S.explored[idx(Math.min(W-1,__o.x+20),__o.y)]===1`), E(`__r`));
  ok('o mirante fica achado com o nome de quem subiu', E(`__o.f===me().name&&__o.d===S.day`));
  ok('primeira visita dá moedas e experiência', E(`(me().bag.moedas|0)>=__m0+${U}.K676.coins&&((me().sk||{}).explorador||0)>__x0`), E(`[me().bag.moedas,__m0]`));
  ok('o registro conta a subida', E(`JSON.stringify(S.log).includes('subiu no Mirante')`), E(`JSON.stringify(S.log.slice(-3))`));
  E(`window.__m1=me().bag.moedas|0;`);
  ok('não repete na mesma hora', E(`${U}.tick676()===false`));
  E(`${U}.reset676(); window.__m1=me().bag.moedas|0; window.__r2=${U}.tick676();`);
  ok('segunda visita abre a vista mas não paga de novo', E(`__r2&&__r2.first===false&&(me().bag.moedas|0)===__m1&&me().mi676.length===1`), E(`[__r2,me().mi676,me().bag.moedas,__m1]`));
  ok('entra em Andar até', E(`places218(me()).some(l=>l.n===__o.n)`));
  ok('fica no save', E(`(()=>{ const d=snapshot(); return !!(d.mi676&&d.mi676.L.some(o=>o.f)); })()`));
  ok('limpeza do save corta lixo', E(`${U}.clean676({L:[{x:9999,y:-5,n:'<b>x</b>',f:'a'}]}).L[0].x===W-1&&!/</.test(${U}.clean676({L:[{n:'<b>'}]}).L[0].n)`));
  ok('pedido do convidado longe é ignorado', E(`(()=>{ const o=${U}.list676().find(q=>!q.f); if(!o) return true; const g=me(); const gx=g.x; g.x=o.x+20; reqApply(['mi676',o.x,o.y],g.id); const r=!o.f; g.x=gx; return r; })()`));
  step(2);
});
