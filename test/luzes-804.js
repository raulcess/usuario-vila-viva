// Parte 804: Cidade das luzes e séculos. Uso: node test/luzes-804.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`lobby=false; auto=true; while(pop()<72) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.era=8; S.day=60; S.t=59.4; S.esf374=9000; S.explored.fill(1); for(const k in LABEL) S.stock[k]=900; S.stock.moedas=3000; S.joy=90; S.lz804=0; S.sc804=null; 0`);
  ok('era nova no fim da lista',J(`ERAS[9].n`)==='Cidade das luzes'&&!J(`eraOk(9)`));
  ok('a vila começa uma por vez',J(`(()=>{ day804(); const a=blds().filter(b=>LZ804[b.type]).length; S.day+=9; day804(); return [a,blds().filter(b=>LZ804[b.type]).length]; })()`).join()==='1,1');
  E(`for(let i=0;i<3;i++){ blds().filter(b=>LZ804[b.type]&&!b.done).forEach(b=>{ b.prog=b.need; completeBld(b); }); S.day+=5; for(const k in LABEL) S.stock[k]=900; day804(); } 0`);
  ok('as três ficam prontas e a era libera',J(`[LZO804.every(lzDone804),eraOk(9)]`).join()==='true,true');
  ok('usina gasta carvão e acende',J(`(()=>{ S.stock.carvao=2; day804(); const a=S.lz804,b=S.stock.carvao; day804(); return [a,b,S.lz804]; })()`).join()==='1,0,0');
  ok('luz acesa de madrugada na cidade, casa dorme',J(`(()=>{ S.lz804=1; const a=lit319('mercado',2,5); let c=0; for(let i=0;i<50;i++) if(lit319('casa',2,i)) c++; return a&&c<20; })()`));
  E(`S.era=9; S.stock.carvao=500; S.sc804=null; day804(); 0`); ok('começa o primeiro século com quatro metas',J(`[S.sc804.n,S.sc804.G.length,new Set(S.sc804.G.map(g=>g.k)).size]`).join()==='1,4,4');
  ok('três metas sempre possíveis sem jogador',J(`Array.from({length:60},(_,n)=>pick804(n,S.seed>>>0).filter(k=>!['obra','ameaca','suor'].includes(k)).length)`).every(x=>x===3));
  ok('nada cumprido de graça',J(`S.sc804.G.filter(g=>!GL804[g.k].abs&&cur804(g)>0).length`)===0);
  E(`S.sc804.by[S.ctrl]=30; S.sc804.G.forEach((g,i)=>{ if(i<3) g.ok=1; }); window.m0=me().bag.moedas|0; window.c0=S.stock.moedas; check804(); 0`);
  ok('três metas completam o século',J(`[S.sc804.H.length,S.sc804.G.length,S.stock.moedas-c0]`).join()==='1,0,400'); E(`claim804(); claim804(); 0`); ok('prêmio uma vez só',J(`(me().bag.moedas|0)-m0`)===100);
  ok('marco na praça',J(`(()=>{ const i=S.sc804.i; return i>=0&&S.dec136[i].s.some(p=>p[2]===-804); })()`)); ok('descansa e começa o segundo',J(`(()=>{ day804(); const a=S.sc804.n; S.day+=6; day804(); return [a,S.sc804.n]; })()`).join()==='1,2');
  ok('metas param de crescer',J(`[luck804(0),luck804(5),luck804(10),luck804(400)]`).join()==='1,2,3,3'); ok('século 400 tem nome',J(`sec804(400)`)==='400');
  ok('século comprido pede só duas',J(`(()=>{ const a=nd804(); S.sc804.d-=20; const b=nd804(); S.sc804.d+=20; return [a,b]; })()`).join()==='3,2');
  ok('trabalho de jogador entra no século',J(`(()=>{ const w=S.sc804.w; add802(me(),12); return S.sc804.w-w===12&&S.sc804.by[S.ctrl]===12; })()`));
  ok('painéis',J(`metasHTML(me()).includes('II século')&&help744().includes('séculos')&&bldPanel(blds().find(b=>b.type==='lz_torre'),me()).includes('dia '+S.day)`));
  E(`window.R97=JSON.stringify(snapshot()); loadFrom(R97); 0`); ok('save guarda',J(`[S.sc804.n,S.lz804,S.sc804.G.length]`).join()==='2,1,4');
  ok('save estragado e save antigo',J(`(()=>{ const q=clean804({n:'x',G:[{k:'zz'},{k:'esf',v:'a'},{k:'esf',v:2}],by:{a:1},H:[null],i:-5}); const d=JSON.parse(R97); delete d.sc804; delete d.lz804; return [q.n,q.G.length,q.H.length,loadFrom(JSON.stringify(d)),!S.sc804]; })()`).join()==='0,1,0,true,true'); step(5);
});
