// Parte 764: a família herda a história. Uso: node test/heranca-764.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), V='window.__vila.u764';
  E(`S.day=Math.max(S.day|0,20); ['madeira','frutas','tabuas','moedas','carne','tecido','ervas','pao','pedra','barras','tijolo'].forEach(k=>S.stock[k]=200); S.vd737=null; S.hd764=null; 0`);
  E(`{ let t=0; while(S.ents.filter(npc737).length<12&&t++<30){ const p=S.ents.find(npc737)||me(); spawnVillager(['lenhador','pedreiro','pescador','fazendeiro'][t%4],p.x,p.y,24+t); } 0 }`);
  // pai/mãe com uma história e um filho adulto
  const s=J(`(()=>{ const L=folk737(); const t=L[0], k=L[1], o=L[2]; k.par=[t.id]; k.age=Math.max(k.age,20); t.partner=0; HS737().L=[]; const x=begin737('banca',t); if(!x) return null; choose737(x.i,1,me()); return {t:t.id,k:k.id,o:o.id,i:x.i,s:x.s,n:t.name}; })()`);
  ok('história começa e anda um passo',s&&s.s===1,s);
  E(`bury721(entOf(${s.t}),'de velhice','${'Teste'} partiu.'); 0`);
  ok('morre e o filho herda no mesmo passo',J(`(()=>{ const x=HS737().L.find(x=>x.i===${s.i}); return !!x&&x.e===${s.k}&&x.s===1&&S.hd764[${s.i}]===${JSON.stringify(s.n)}; })()`),J(`[HS737().L,S.hd764]`));
  ok('o diário conta quem herdou',J(`S.log.slice(0,30).some(l=>/vai continuar o sonho/.test(typeof l==="string"?l:(l.t||l.txt||JSON.stringify(l))))`));
  ok('a conversa diz de quem era o sonho',J(`(()=>{ const x=HS737().L.find(x=>x.i===${s.i}); x.d=S.day; return card737(x,me()).includes('Este sonho era de'); })()`));
  // terminar dá o título e marca o fim
  ok('herdeiro termina a história',J(`choose737(${s.i},0,me())`)===null);
  ok('título de quem continuou o sonho',J(`(entOf(${s.k}).tt||[]).some(t=>t.k==='her764')&&!S.hd764[${s.i}]`));
  ok('a história terminada lembra de quem era',J(`/sonho que/.test(HS737().dn[HS737().dn.length-1].t)`));
  // sem família: a história acaba como antes
  const n=J(`(()=>{ HS737().L=[]; const L=folk737().filter(e=>!S.ents.some(o=>(o.par||[]).includes(e.id))&&!e.partner&&!(e.par||[]).length); const t=L[0]; if(!t) return 'sem'; S.ents.forEach(o=>{ if(o.partner===t.id) o.partner=0; }); const x=begin737('casa',t); if(!x) return 'nao'; bury721(t,'de velhice','partiu'); return !HS737().L.some(y=>y.i===x.i)||HS737().L.find(y=>y.i===x.i).e===t.id; })()`);
  ok('sem família, ninguém herda',n===true||n==='sem',n);
  // amor e briga não passam adiante
  ok('história de amor não é herdada',J(`(()=>{ HS737().L=[]; const L=folk737(); const t=L[0], k=L.find(o=>o!==t); k.par=[t.id]; const x={i:99,e:t.id,o:0,k:'familia',s:0,d:S.day,g:0,r:0,b:0,aw:0,by:''}; return ${V}.heir764(t,x)===null; })()`));
  // par herda quando não há filho
  ok('o par herda se não há filho',J(`(()=>{ HS737().L=[]; const L=folk737().filter(e=>!S.ents.some(o=>(o.par||[]).includes(e.id))); const t=L[0], p=L.find(o=>o!==t&&!(o.par||[]).includes(t.id)); t.partner=p.id; p.partner=t.id; const x=begin737('obra',t)||{i:98,e:t.id,o:0,k:'casa',s:0,d:S.day}; const D=ST737[x.k]; const r=${V}.heir764(t,x); return !!r&&r[0]===p&&r[1]==='par'; })()`));
  // convidado não muda nada
  ok('convidado não decide herança',J(`(()=>{ const r0=role; role='guest'; const t=folk737()[0]; const v=${V}.inherit764(t); role=r0; return v===null; })()`));
  // save
  E(`S.hd764={5:'Ana<b>',x:'y'}; 0`);
  ok('salva e carrega o nome',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); const c=${V}.clean764(d.hd764); return c[5]==='Anab'&&Object.keys(c).length===1; })()`));
  step(3); ok('jogo segue rodando',J('!!S&&S.ents.length>0'));
});
