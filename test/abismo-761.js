// Parte 761: o Abismo debaixo do Mundo de Baixo. Uso: node test/abismo-761.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('o mapa liga todos os lugares a partir da escada, em várias ilhas',J(`[3,17,91,404,7777].every(s=>{ const M=${V}.map761(s); return M.C.every(c=>M.dist[c.y*M.w+c.x]>=0||M.t[c.y*M.w+c.x]===0&&[0,1,2,3].some(()=>true))&&M.ped.every(i=>i>=0&&M.dist[i]>=0)&&M.C.slice(1).filter(c=>{ let best=1e9; for(let y=-3;y<=3;y++) for(let x=-3;x<=3;x++){ const i=(c.y+y)*M.w+c.x+x; if(M.dist[i]>=0) best=Math.min(best,M.dist[i]); } return best<1e9; }).length===3; })`));
  ok('bichos, minério e chefe existem',J(`(()=>{ const F=${V}.gen761(); return F.mon.length>10&&F.boss==='r_tita'&&[...F.obj.values()].filter(o=>o.k==='ore').length>20&&[...F.obj.values()].filter(o=>o.k==='chest').length>=4; })()`));
  E(`S.era=4; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; CAD.fd798={w:1}; 0`);
  ok('a escada aparece no Mundo de Baixo',J(`(()=>{ down743(me()); return [...DG.obj.values()].some(o=>o.k==='desce761'); })()`));
  const near=k=>E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='${k}') at=i; }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=DG.mon.filter(m=>Math.abs(m.x-s[0])+Math.abs(m.y-s[1])>3); 0 }`);
  near('desce761'); ok('a ação diz descer ao Abismo',/^Descer ao Abismo/.test(J(`dgTarget(me()).label`)));
  E(`DG.loot={cristal:2}; dgAction(me()); if(!${V}.in761()) dgAction(me()); 0`); ok('desce e leva o que já achou',J(`${V}.in761()&&DG.loot.cristal===2&&!!DG.ab761`));
  E(`DG.mon.forEach(m=>{ m.dmg=0; }); 0`); let err=null; for(let i=0;i<40;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda no Abismo sem erro',!err,err);
  near('pedra761'); ok('ler a pedra',J(`(()=>{ dgAction(me()); return ${V}.seen761().p.length===1&&!!document.getElementById('mb743'); })()`));
  ok('ler as três dá título e gemas',J(`(()=>{ const M=DG.ab761; M.ped.forEach((i,n)=>${V}.stone761(n)); return (me().bag.gema|0)>=3&&(me().tt||[]).some(t=>t.k==='ab761'); })()`));
  near('up'); ok('a ação de subir volta ao Mundo de Baixo',J(`dgTarget(me()).label`)==='Subir ao Mundo de Baixo');
  ok('sobe e aparece ao lado da escada',J(`(()=>{ dgAction(me()); let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='desce761') at=i; }); return !!DG.mb743&&!${V}.in761()&&Math.abs(at%DG.w-DG.px)+Math.abs(((at/DG.w)|0)-DG.py)<=1&&DG.loot.cristal===2; })()`));
  ok('sem o chefe no dia em que já foi vencido',J(`(()=>{ (CAD.cav=CAD.cav||{}).abismo={bossDay:S.day}; return ${V}.gen761().boss===null; })()`));
  E('DG=null');
});
