// Parte 749: banca, horta e obra da vida deixam marca na vila. Uso: node test/marcas-749.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.day=Math.max(S.day|0,20); ['madeira','frutas','tabuas','moedas','carne','tecido','ervas','pao','pedra','barras','tijolo'].forEach(k=>S.stock[k]=300); S.vd737=null; S.vd748=null; S.dc749=null; S.ex713=null; 0`);
  E(`{ let t=0; while(S.ents.filter(npc737).length<12&&t++<30){ const p=S.ents.find(npc737); spawnVillager(['lenhador','pedreiro','pescador','fazendeiro'][t%4],p.x,p.y,24+t); } 0 }`);
  // casas para todos
  E(`{ const L=blds().filter(b=>(b.type==='casa'||b.type==='tenda')&&b.done); folk737().forEach((e,i)=>{ if(!S.blds[e.homeId]&&L.length) e.homeId=L[i%L.length].id; }); 0 }`);
  const own=`(()=>{ let n=0; for(const k in S.dec136||{}) (S.dec136[k].s||[]).forEach(pc=>{ if(pc[2]===-749) n++; }); return n; })()`;
  // banca: termina e a barraca aparece
  const b=J(`(()=>{ const e=folk737().find(e=>S.blds[e.homeId]&&!of737(e.id)); const x=begin737('banca',e); if(!x) return null; choose737(x.i,0,me()); x.d=S.day; choose737(x.i,0,me()); return {e:e.id,h:e.homeId}; })()`);
  ok('banca termina',!!b&&J(`HS737().sh.some(s=>s.e===${b&&b.e})`));
  ok('barraca de verdade aparece perto de casa',J(own)===2&&J(`(()=>{ const M=S.dc749.L.find(x=>x.e===${b.e}&&x.k==='banca'), h=S.blds[${b.h}]; return !!M&&M.i.every(i=>Math.abs(i%W-(h.x+h.w/2))<=6&&Math.abs(((i/W)|0)-(h.y+h.h/2))<=6); })()`),J('S.dc749'));
  ok('guarda-sol e barril',J(`S.dc749.L.find(x=>x.k==='banca').i.map(i=>S.dec136[i].s.find(pc=>pc[2]===-749)[0]).sort().join()`)==='barril,guarda_sol');
  // horta: canteiros enquanto rende
  const h=J(`(()=>{ HS737().L=[]; const e=folk737().find(e=>S.blds[e.homeId]&&!of737(e.id)&&e.id!==${b.e}); const x=begin737('horta',e); choose737(x.i,0,me()); x.d=S.day; choose737(x.i,1,me()); return e.id; })()`);
  ok('horta põe canteiros',J(own)===4&&J(`S.dc749.L.some(x=>x.e===${h}&&x.k==='horta')`));
  // a horta para de render: canteiros saem
  E(`S.vd748.y.forEach(y=>y.u=S.day-1); 0`); E(`window.__vila.u749.sync749()`); ok('fim da horta tira os canteiros',J(own)===2&&!J(`S.dc749.L.some(x=>x.k==='horta')`));
  // banqueiro sai da vila: barraca sai
  E(`HS737().sh=HS737().sh.filter(s=>s.e!==${b.e}); window.__vila.u749.sync749(); 0`); ok('sem banca, sem barraca',J(own)===0&&!J('S.dc749.L.length'));
  // obra da vida na Mostra
  const o=J(`(()=>{ HS737().L=[]; const e=folk737().find(e=>!of737(e.id)); e.prof='ferreiro'; const x=begin737('obra',e); if(!x) return null; choose737(x.i,0,me()); x.d=S.day; const r0=Math.random; Math.random=()=>0; choose737(x.i,0,me()); Math.random=r0; return {n:e.name,L:(S.ex713&&S.ex713.L||[]).map(p=>[p.k,p.q,p.s[0].n])}; })()`);
  ok('obra da vida entra na Mostra',o&&o.L.some(p=>p[0]==='lamina'&&p[1]===2&&p[2]===o.n),o);
  ok('salva e carrega',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); return 'dc749' in d||!S.dc749; })()`));
  step(2);
});
