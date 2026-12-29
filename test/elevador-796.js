// Parte 796: o Elevador só da Cidade em diante. Uso: node test/elevador-796.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), V='window.__vila.u796';
  E(`while(pop()<40) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.day=31; S.t=30.4; for(const k in LABEL) S.stock[k]=500; S.animals=[]; Object.values(S.blds).filter(b=>b.type==='eb_elevador').forEach(b=>removeBld?removeBld(b):0); 0`);
  ok('começa sem Elevador',J(`countType('eb_elevador')`)===0);
  ok('o Elevador pede Cidade',J(`K743.era`)===5&&J(`K743.pop`)===36);
  E(`S.era=4`);
  ok('na Pequena cidade a vila não ergue o Elevador',J(`(()=>{ window.__vila.u743.day743(); return countType('eb_elevador'); })()`)===0);
  ok('o que falta fala da Cidade',J(`${V}.miss796()`).some(x=>/Cidade/.test(x)),J(`${V}.miss796()`));
  ok('a Prefeitura mostra o que falta',J(`(()=>{ const h=governoHTML(me(),true); return /Elevador para o Mundo de Baixo/.test(h)&&/Cidade/.test(h); })()`));
  ok('a lista de eras diz quando libera',J(`/Elevador para o Mundo de Baixo libera na era Cidade/.test(erasHTML())`));
  ok('o diário mostra o Elevador',J(`(()=>{ const L=[].concat(...JR370.map(f=>{ try{ return f(me()); }catch(e){ return null; } })).filter(Boolean); const x=L.find(x=>x.k==='elev'); return !!x&&/Cidade/.test(x.sub)&&x.c>0&&x.c<100; })()`));
  ok('o Guia fala da Cidade',J(`(()=>{ const h=window.__vila.u744.help744? help744():''; return /Da Cidade em diante/.test(h)&&!/Da Pequena cidade em diante a vila ergue/.test(h); })()`));
  E(`S.era=5; S.stock.tabuas=10; S.stock.barras=2`);
  ok('na Cidade, sem material, o que falta mostra o material',J(`(()=>{ const m=${V}.miss796(); return m.length===2&&m.some(x=>/tábua/i.test(x))&&!m.some(x=>/Cidade/.test(x)); })()`),J(`${V}.miss796()`));
  ok('o registro avisa quando só falta material',J(`(()=>{ S.day=33; const n=S.log.length; window.__vila.u743.day743(); return countType('eb_elevador')===0&&S.log.slice(0,3).concat(S.log.slice(-3)).some(l=>/quer erguer o Elevador/.test(typeof l==='string'?l:(l.t||l.m||JSON.stringify(l)))); })()`));
  E(`for(const k in LABEL) S.stock[k]=500;`);
  ok('com tudo, a vila ergue o Elevador',J(`(()=>{ window.__vila.u743.day743(); return countType('eb_elevador'); })()`)===1);
  ok('obra começada aparece como em andamento',J(`/A obra está em andamento/.test(governoHTML(me(),true))`));
  ok('vila antiga que já tem Elevador continua com ele',J(`(()=>{ S.era=4; const b=blds().find(b=>b.type==='eb_elevador'); completeBld(b); window.__vila.u743.day743(); return countType('eb_elevador')===1&&b.done&&!/Elevador para o Mundo/.test(governoHTML(me(),true)); })()`));
  ok('e ainda desce',J(`!!window.__vila.u743.down743(me())&&!!DG`));
});
