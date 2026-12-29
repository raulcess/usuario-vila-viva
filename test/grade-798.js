// Parte 798: o Abismo abre depois do chefe do Fundo. Uso: node test/grade-798.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u798', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('pura: quem pode descer',J(`[${V}.ok798({}),${V}.ok798({fd798:{w:1}}),${V}.ok798({cav:{baixo:{bossDay:3}}}),${V}.ok798({cav:{abismo:{}}}),${V}.ok798({ab761:{v:[1],p:[]}}),${V}.ok798({ab761:{v:[],p:[]}}),${V}.ok798({ab774:{w:1}})]`).join()==='false,true,true,true,true,false,true');
  E(`S.era=5; while(pop()<38) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; delete CAD.fd798; if(CAD.cav){ delete CAD.cav.baixo; delete CAD.cav.abismo; } delete CAD.ab774; CAD.ab761=null; down743(me()); 0`);
  const near=k=>E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='${k}') at=i; }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=DG.mon.filter(m=>m.boss||Math.abs(m.x-s[0])+Math.abs(m.y-s[1])>3); 0 }`);
  near('desce761');
  ok('sem vencer o chefe, a escada está fechada',J(`dgTarget(me()).label`)==='Escada do Abismo · fechada',J(`dgTarget(me()).label`));
  ok('tocar não desce',J(`(()=>{ dgAction(me()); dgAction(me()); return !!DG.mb743&&!window.__vila.u761.in761(); })()`));
  ok('vencer o chefe do Fundo abre',true===J(`(()=>{ const m=DG.mon.find(m=>m.kind==='devorador'); if(!m) return 'sem chefe'; m.hp=0; dgKill(m,me()); return ${V}.open798()&&!!CAD.fd798; })()`));
  near('desce761');
  ok('aberta, o botão volta a descer',/^Descer ao Abismo/.test(J(`dgTarget(me()).label`)));
  ok('e desce (com o aviso de força, se precisar)',J(`(()=>{ dgAction(me()); if(!window.__vila.u761.in761()) dgAction(me()); return window.__vila.u761.in761(); })()`));
  E('DG=null');
});
