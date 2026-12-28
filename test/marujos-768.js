// Parte 768: marujos da vila no navio. Uso: node test/marujos-768.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u768', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.t=10.3; S.day=30; window.__I=isles176()[0]; __I.d=1; { let t=0; while(S.ents.filter(npc737).length<6&&t++<20){ const p=me(); spawnVillager(t%2?'pescador':'lenhador',p.x,p.y,25+t); } } 0`);
  ok('escolhe pescador primeiro',J(`(()=>{ const L=${V}.pick768(2); return L.length===2&&(L[0].prof==='pescador'||!S.ents.some(e=>npc737(e)&&e.prof==='pescador')); })()`));
  const b=J(`(()=>{ ${V}.NV.n=3; DG=null; begin742(me(),__I,null); const N=DG.nv; return N.mj768?N.mj768.L.map(m=>m.r):null; })()`);
  ok('três marujos embarcam com postos',b&&b.join()==='bomba,furo,ajuda',b);
  ok('marujo tapa furo',J(`(()=>{ const N=DG.nv; N.o=[]; N.L=900; hole742(N,'teste'); const h=N.holes.length; for(let i=0;i<90;i++) ${V}.step768(.1); return h>=1&&N.holes.length===0; })()`));
  ok('marujo bombeia a água',J(`(()=>{ const N=DG.nv; N.holes=[]; N.water=50; for(let i=0;i<40;i++) ${V}.step768(.1); return N.water<50; })()`));
  ok('navio com marujos aguenta mais',J(`(()=>{ const run=n=>{ ${V}.NV.n=n; DG=null; begin742(me(),__I,null); const N=DG.nv; N.o=[]; N.en=[]; N.L=900; hole742(N,'a'); hole742(N,'b'); for(let i=0;i<200;i++) tick742(.1); const w=N.water; DG=null; return w; }; const a=run(0), c=run(3); return c<a; })()`));
  ok('desenho dos marujos não quebra',J(`(()=>{ ${V}.NV.n=2; DG=null; begin742(me(),__I,null); try{ ${V}.draw768(1); over742(1); return true; }catch(e){ return e.message; } })()`)===true);
  ok('quem vem junto também vê os marujos',J(`(()=>{ const s=pack742(); const M=DG.nv.mj768; DG.nv.mj768=null; recv742(s); const r=DG.nv.mj768&&DG.nv.mj768.L.length===2&&DG.nv.mj768.far===1; DG.nv.mj768=M; return r&&Array.isArray(s.mj); })()`));
  ok('chegar dá experiência de explorador',J(`(()=>{ const M=DG.nv.mj768, e=entOf(M.L[0].id), a=(e.sk&&e.sk.explorador)||0; ${V}.back768(M,'c'); return ((e.sk&&e.sk.explorador)||0)>a; })()`));
  ok('o diário conta a volta',J(`S.log.slice(0,5).some(l=>/voltaram da viagem|voltou da viagem/.test(typeof l==='string'?l:(l.txt||l.t||'')))`));
  ok('sem marujos fica como antes',J(`(()=>{ ${V}.NV.n=0; DG=null; begin742(me(),__I,null); const r=!DG.nv.mj768; DG=null; return r; })()`));
  step(2); ok('jogo segue rodando',J('!!S&&S.ents.length>0'));
});
