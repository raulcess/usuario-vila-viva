// Parte 740: caminhos da vila. Uso: node test/caminhos-740.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u740';
  E(`while(pop()<44) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.era=4; S.day=30; S.t=29.4; for(const k in LABEL) S.stock[k]=900; S.stock.moedas=3000; S.party=null;`);
  ok('leis e construções usam material que existe',E(`Object.values(${U}.CM740).every(c=>GW736[c.b]&&Object.keys(GW736[c.b].c).every(k=>LABEL[k]&&VALUE[k]>0)&&Object.values(c.l).every(l=>Object.keys(l.c).every(k=>LABEL[k]||k==='moedas')))`));
  ok('antes de Cidade não vota',E(`(()=>{ ${U}.day740(); return !S.cm740.ph&&!S.cm740.k; })()`));
  ok('ao virar Cidade abre a votação',E(`(()=>{ S.era=5; ${U}.day740(); return S.cm740.ph==='voto'; })()`));
  ok('aparece no Governo e dá para votar uma vez, trocando',E(`(()=>{ const p=me(), h=governoHTML(p,true); ${U}.vote740(p,'mata'); ${U}.vote740(p,'reino'); return /Povo da Mata/.test(h)&&S.cm740.v[p.id]==='reino'&&Object.keys(S.cm740.v).length===1; })()`));
  ok('voto de jogador pesa mais',E(`(()=>{ const a=${U}.tally740().reino; const v=S.cm740.v; S.cm740.v={}; const b=${U}.tally740().reino; S.cm740.v=v; return a-b===8; })()`));
  ok('convidado vota pelo pedido',E(`(()=>{ const g=S.ents.find(e=>e.id!==S.ctrl); reqApply(['cm740','v','reino'],g.id); reqApply(['cm740','l','guarda'],g.id); return S.cm740.v[g.id]==='reino'; })()`));
  ok('fecha no dia e escolhe o mais votado',E(`(()=>{ S.ents.slice(0,8).forEach(e=>S.cm740.v[e.id]='porto'); S.day=S.cm740.u; ${U}.day740(); return S.cm740.k==='porto'&&!S.cm740.ph; })()`),E(`JSON.stringify(S.cm740)`));
  for(const k of ['reino','republica','porto','mata']) ok('caminho '+k+': um dia com todas as leis, sem erro',E(`(()=>{ S.cm740.k='${k}'; S.cm740.l={}; const C=${U}.CM740['${k}']; for(const l in C.l) ${U}.law740(l); S.day++; S.t++; ${U}.day740(); computeJoy(); return Object.keys(C.l).filter(l=>C.l[l].joy).every(l=>S.joyF.some(f=>f[1]==='Lei: '+C.l[l].n))&&/caminho da vila/i.test(${U}.html740(me())); })()`));
  ok('lei sem material não vale e não deixa negativo',E(`(()=>{ S.cm740.k='reino'; S.cm740.l={banquete:1}; S.stock.pao=1; S.day++; ${U}.day740(); const r=!${U}.on740('banquete')&&S.stock.pao===1; S.stock.pao=900; return r; })()`));
  ok('só a grande construção do caminho pode ser erguida',E(`(()=>{ const L=left736(); return L.includes('gw_castelo')&&!L.includes('gw_farol')&&!L.includes('gw_arvore'); })()`));
  ok('mudar de caminho cobra e respeita a espera',E(`(()=>{ const a=${U}.open740('Ana'); S.day+=20; const m=S.stock.moedas, b=${U}.open740('Ana'); return typeof a==='string'&&b===null&&S.stock.moedas===m-400&&S.cm740.k==='reino'; })()`),E(`JSON.stringify(S.cm740)`));
  ok('sem voto de jogador, espera e depois decide',E(`(()=>{ let n=0; while(S.cm740.ph==='voto'&&n++<12){ S.day++; ${U}.day740(); } return n>2&&n<9; })()`));
  ok('fica no save',E(`(()=>{ const k=S.cm740.k, r=JSON.stringify(snapshot()); return loadFrom(r)&&S.cm740.k===k; })()`));
  ok('save estranho não quebra',E(`(()=>{ const o=${U}.clean740({k:'zz',v:{a:1,3:'xx'},l:{banquete:1}}); return o.k===''&&!Object.keys(o.v).length&&!Object.keys(o.l).length; })()`));
});
