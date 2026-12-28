// Parte 751: moradores defendem e consertam as frentes da Grande Ameaça. Uso: node test/defesa-751.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const U='window.__vila.u738', V='window.__vila.u751', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`while(pop()<20) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); ['guarda','guarda','cacador','cacador','construtor','carpinteiro'].forEach((p,i)=>spawnVillager(p,S.center.x+i%3,S.center.y+3,26)); S.era=3; S.day=20; S.t=20.4; S.explored.fill(1); for(const k in LABEL) S.stock[k]=400; S.animals=[]; Date.now0=Date.now; window.__d=0; Date.now=()=>Date.now0()+window.__d; 0`);
  E(`warn738('mare'); S.day=S.ga738.d; S.t=S.day+.72; start738(); __d+=41000; tick738(); 0`);
  ok('a luta começou com onda',J(`S.ga738.ph==='luta'&&S.ga738.w===1`),J('S.ga738'));
  // relógio do intervalo
  for(let i=0;i<3;i++){ E(`__d+=1000; ${V}.tick751()`); step(1.05); }
  const a=J(`[...${V}.R().a.values()]`); ok('guardas e caçadores vão para as frentes',a.filter(x=>x.r==='d').length>=4,a); ok('quem constrói vai consertar',a.some(x=>x.r==='r'),a);
  ok('no máximo 3 por frente',J(`(()=>{ const c={}; [...${V}.R().a.values()].filter(x=>x.r==='d').forEach(x=>c[x.j]=(c[x.j]|0)+1); return Object.values(c).every(n=>n<=3); })()`));
  // frente machucada e bicho perto: rodar o jogo
  E(`S.ga738.fr.forEach(f=>f.hp=Math.round(f.mx/2)); window.__hp0=S.ga738.fr.map(f=>f.hp); window.__t0=S.stock.tabuas; 0`);
  const d0=J(`(()=>{ const A=${V}.R().a; let s=0,n=0; A.forEach((x,id)=>{ const e=entOf(id), f=S.ga738.fr[x.j]; if(e&&f){ s+=Math.hypot(e.x-f.x,e.y-f.y); n++; } }); return n?s/n:0; })()`);
  let hits=0; for(let i=0;i<70;i++){ E(`__d+=700; tick738(); ${V}.tick751()`); step(.7); hits=Math.max(hits,J(`${V}.R().fought.size`)); }
  const d1=J(`(()=>{ const A=${V}.R().a; let s=0,n=0; A.forEach((x,id)=>{ const e=entOf(id), f=S.ga738.fr[x.j]; if(e&&f){ s+=Math.hypot(e.x-f.x,e.y-f.y); n++; } }); return n?s/n:0; })()`);
  ok('moradores chegam perto das frentes',d1<d0||d1<4,[d0,d1]);
  ok('moradores lutam com os bichos',hits>=1,hits);
  ok('quem conserta usa tábuas e a frente sobe',J(`${V}.R().fixed.size>=1&&S.stock.tabuas<__t0`),J(`[${V}.R().fixed.size,S.stock.tabuas,__t0]`));
  ok('nunca deixa o armazém com menos de 10 tábuas',J(`(()=>{ S.stock.tabuas=11; const A=${V}.R().a; let r=null; A.forEach((x,id)=>{ if(x.r==='r') r=[id,x]; }); if(!r) return true; const e=entOf(r[0]), f=S.ga738.fr[r[1].j]; e.x=e.fx=f.x+1; e.y=e.fy=f.y; e.path=[]; e.fcd=0; f.hp=1; ${V}.step751(e,.1,r[1]); return S.stock.tabuas===11; })()`));
  const e=J(`(()=>{ const n=S.log.length; end738('venceu'); return {log:S.log.slice(0,6).map(x=>x.txt||x).join(' | '),a:${V}.R().a.size}; })()`);
  ok('no fim agradece pelo nome',/A vila agradece/.test(e.log),e); ok('no fim todos voltam ao normal',e.a===0,e);
});
