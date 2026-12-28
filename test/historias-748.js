// Parte 748: histórias novas e continuações dos moradores. Uso: node test/historias-748.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.day=Math.max(S.day|0,20); ['madeira','frutas','tabuas','moedas','carne','tecido','ervas','pao','pedra','barras','tijolo'].forEach(k=>S.stock[k]=200); S.vd737=null; S.vd748=null; 0`);
  // gente suficiente
  E(`{ let t=0; while(S.ents.filter(npc737).length<12&&t++<30){ try{ const p=S.ents.find(npc737); spawnVillager(['lenhador','pedreiro','pescador','fazendeiro'][t%4],p.x,p.y,20+t); }catch(e){ break; } } 0 }`);
  const nf=J('folk737().length'); ok('há moradores para as histórias',nf>=4,nf);
  ok('seis histórias novas e dez continuações',J(`window.__vila.u748.NEW748.every(k=>ST737[k])&&Object.values(window.__vila.u748.CONT748).every(k=>ST737[k])`));
  // horta até o fim
  const h=J(`(()=>{ const e=folk737().find(e=>!of737(e.id)); const x=begin737('horta',e); return x?{i:x.i,e:e.id}:null; })()`); ok('horta começa',!!h);
  ok('escolha 1 da horta',J(`choose737(${h.i},0,me())`)===null); E(`HS737().L.find(x=>x.i===${h.i}).d=S.day; 0`);
  ok('escolha 2 da horta',J(`choose737(${h.i},1,me())`)===null);
  ok('horta terminou e marcou continuação',J(`!of737(${h.e})&&S.vd748.c.some(c=>c.e===${h.e}&&c.k==='horta2'&&c.m.length===2&&c.by===me().name)`),J('S.vd748'));
  ok('horta rende frutas por dias',J(`(()=>{ const a=S.stock.frutas; window.__vila.u748.day748(); return S.stock.frutas-a; })()`)>=3);
  // continuação aparece com a lembrança
  const c=J(`(()=>{ const V=S.vd748; V.c.forEach(c=>c.d=S.day); HS737().d=-9; HS737().L=[]; const ok=window.__vila.u748.day748(); const x=of737(${h.e}); return {ok,k:x&&x.k,m:x&&window.__vila.u748.mem748(x).m.length}; })()`);
  ok('continuação da horta começa e lembra',c.ok&&c.k==='horta2'&&c.m===2,c);
  ok('cartão da continuação aparece',J(`(()=>{ const x=of737(${h.e}); return card737(x,me()).includes('A horta cresceu'); })()`));
  // mestre: a bronca é lembrada
  const m=J(`(()=>{ const L=folk737().filter(e=>!of737(e.id)); const e=L[0], o=L[1]; HS737().L=[]; const x=begin737('mestre',e,o)||(()=>{ const D=ST737.mestre, n=D.need; D.need=null; const y=begin737('mestre',e,o); D.need=n; return y; })(); if(!x) return null; choose737(x.i,0,me()); x.d=S.day; choose737(x.i,1,me()); const c=S.vd748.c.find(c=>c.e===e.id); if(!c) return {c:null}; c.d=S.day; HS737().d=-9; window.__vila.u748.day748(); const y=of737(e.id); return {k:y&&y.k,t:y?ST737[y.k].st[0][0](e,entOf(y.o),y):''}; })()`);
  ok('aprendiz lembra das broncas',m&&m.k==='mestre2'&&/broncas/.test(m.t),m);
  // namoro sem par não vira "casa para dois"
  const f=J(`(()=>{ HS737().L=[]; const L=folk737().filter(e=>!of737(e.id)&&!e.partner&&!isKid(e)); for(const e of L){ const o=L.find(o=>o!==e&&canDate(e,o)); if(!o) continue; const x=begin737('familia',e,o); if(!x) continue; choose737(x.i,2,me()); return {e:e.id,c:S.vd748.c.some(c=>c.e===e.id)}; } return null; })()`);
  ok('dar tempo ao tempo não marca continuação',!f||f.c===false,f);
  // todas as falas e opções novas rodam sem erro
  const all=J(`(()=>{ const bad=[]; const ks=window.__vila.u748.NEW748.concat(Object.values(window.__vila.u748.CONT748)); for(const k of ks){ const D=ST737[k]; for(let s=0;s<D.st.length;s++) for(let n=0;n<D.st[s].length-1;n++){ HS737().L=[]; const L=folk737().filter(e=>!of737(e.id)); const e=L[(s*3+n)%L.length], o=L.find(q=>q!==e); e.age=Math.max(e.age,55); const nd=D.need; D.need=null; const x=begin737(k,e,o); D.need=nd; if(!x){ bad.push(k+' não começa'); continue; } x.s=s; x.d=S.day; try{ ST737[k].st[s][0](e,o,x); const r=choose737(x.i,n,me()); if(r) bad.push(k+s+n+': '+r); }catch(err){ bad.push(k+s+n+': '+err.message); } } } return bad; })()`);
  ok('todas as falas e escolhas novas rodam',!all.length,all.slice(0,5));
  // história nova nasce sozinha
  E(`S.vd737=null; S.vd748=null; window.__vila.u748.K748.newp=1; 0`); const n=J(`(()=>{ HS737().d=-9; return window.__vila.u748.day748()&&HS737().L.length===1&&window.__vila.u748.NEW748.includes(HS737().L[0].k); })()`); ok('história nova nasce no dia',n);
  // salvar e carregar
  E(`S.vd748.c.push({e:5,o:0,k:'casa2',d:S.day+3,m:['Um jardim para todos'],by:'Ana'}); S.vd748.y.push({e:folk737()[0].id,n:3,u:S.day+5}); 0`);
  ok('salva e carrega',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); const c=window.__vila.u748.clean748(d.vd748); return !!d.vd748&&c.c.length===1&&c.c[0].k==='casa2'&&c.y.length===1; })()`));
  step(3);
});
