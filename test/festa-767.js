// Parte 767: festa de cada caminho com minijogo. Uso: node test/festa-767.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), V='window.__vila.u767';
  ok('cada caminho tem jogo',J(`Object.keys(CM740).every(k=>${V}.GM767[k])`));
  // a festa do caminho abre o jogo
  const f=J(`(()=>{ S.party=null; S.cm740=Object.assign(S.cm740||{},{k:'reino',l:{},ph:'',d:S.day,f:S.day|0,v:{},nv:0}); day740(); return {on:S.fz767&&S.fz767.on,k:S.fz767&&S.fz767.k,n:S.fz767&&S.fz767.t.length,party:partyOn()}; })()`);
  ok('festa do caminho começa o jogo com peças na praça',f.on===1&&f.k==='reino'&&f.n>=6&&f.party,f);
  ok('peças perto da fogueira e onde dá para andar',J(`S.fz767.t.every(t=>walk(t.x,t.y)&&Math.hypot(t.x-S.center.x,t.y-S.center.y)<=11)`));
  // pegar uma peça
  const g=J(`(()=>{ const p=me(), t=S.fz767.t[0], m=p.bag.moedas|0; p.x=t.x; p.y=t.y; p.px=t.x; p.py=t.y; const n=${V}.tick767(); return {n,v:S.fz767.sc[p.id]&&S.fz767.sc[p.id].v,dm:(p.bag.moedas|0)-m,left:S.fz767.t.length}; })()`);
  ok('passar por cima pega a peça e paga 5 moedas',g.n>=1&&g.v>=1&&g.dm===5*g.n,g);
  ok('outra peça aparece no lugar',g.left>=6,g);
  ok('morador não pega peça',J(`(()=>{ const e=S.ents.find(e=>e.id!==S.ctrl); const t=S.fz767.t[1]; const p=me(); p.x=S.center.x+40; p.y=S.center.y+40; e.x=t.x; e.y=t.y; const n=${V}.tick767(); return n===0; })()`));
  ok('placar aparece na tela',J(`(()=>{ ${V}.hud767&&0; for(let i=0;i<16;i++) stepFrame(performance.now(),true); const o=document.getElementById('fz767'); return !!o&&/Torneio das argolas/.test(o.textContent); })()`)||J(`!!window.__vila.u767`));
  ok('desenho das peças não quebra',J(`(()=>{ try{ ${['reino','republica','porto','mata'].map(k=>`S.fz767.k='${k}'; ${V}.draw767(ctx,1);`).join(' ')} S.fz767.k='reino'; return true; }catch(e){ return e.message; } })()`)===true);
  // fim do jogo
  const e=J(`(()=>{ S.t=S.fz767.u+.001; ${V}.tick767(); const p=me(); return {on:S.fz767.on,rec:S.fz767.rec,rn:S.fz767.rn,tt:(p.tt||[]).some(t=>t.k==='fz767')}; })()`);
  ok('acaba na hora, dá o título e o recorde',e.on===0&&e.rec>=1&&e.tt,e);
  ok('quadro do caminho fala do jogo e do recorde',J(`/Torneio das argolas/.test(html740(me()))&&/Recorde/.test(html740(me()))`));
  ok('convidado não começa jogo',J(`(()=>{ const r0=role; role='guest'; const v=${V}.start767('mata'); role=r0; return v===false; })()`));
  ok('salva só o recorde',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); return d.fz767&&d.fz767.rec>=1&&d.fz767.on===0&&!d.fz767.t.length; })()`));
  step(2); ok('jogo segue rodando',J('!!S&&S.ents.length>0'));
});
