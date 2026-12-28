// Parte 782: nomes dos guardiões. Uso: node test/guardioes-782.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u782', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('em várias ilhas cabem as dez plaquinhas no Bosque de Ossos',J(`[3,17,91,404,7777,12345].every(s=>{ S.seed=s; CAD.gn782=null; const F=dgGen(${A}.ci761(),1); return [...F.obj.values()].filter(o=>o.k==='placa782').length===10; })`));
  ok('ficam no mesmo lugar em dias diferentes',J(`(()=>{ S.seed=17; CAD.gn782=null; const a=[...dgGen(${A}.ci761(),1).obj.entries()].filter(([i,o])=>o.k==='placa782').map(q=>q[0]).sort(); S.day=(S.day|0)+3; const b=[...dgGen(${A}.ci761(),1).obj.entries()].filter(([i,o])=>o.k==='placa782').map(q=>q[0]).sort(); return a.join()===b.join(); })()`));
  E(`S.era=4; S.seed=17; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; CAD.gn782=null; DG=null; down743(me()); ${A}.down761(); 0`);
  const near=k=>E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='${k}'&&at<0) at=i; }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=[]; 0 }`);
  near('placa782'); ok('a ação diz pegar a plaquinha',J(`dgTarget(me()).label`)==='Pegar a plaquinha com nome');
  ok('pegar põe a plaquinha na mochila',J(`(()=>{ dgAction(me()); return me().bag.placa_nome===1&&${V}.st782().r.length===1; })()`));
  ok('a plaquinha lida não volta ao descer de novo',J(`(()=>{ DG=null; down743(me()); ${A}.down761(); return [...DG.obj.values()].filter(o=>o.k==='placa782').length===9; })()`));
  ok('gravar no Memorial guarda o nome e entra na Crônica',J(`(()=>{ const n=${V}.give782(me()); return n.length===1&&!me().bag.placa_nome&&(S.cr765||[]).some(x=>x.t.includes(n[0])); })()`));
  ok('o Memorial mostra a seção',J(`(()=>{ const h=${V}.html782(me()); return h.includes('Guardiões do Abismo')&&h.includes('1 de 10'); })()`));
  ok('com os dez nomes, +1 de defesa só no Abismo',J(`(()=>{ const p=me(), C=${V}.st782(); C.r=[0,1,2,3,4,5,6,7,8,9]; p.bag.placa_nome=9; const d0=bonus(p,'def'); ${V}.give782(p); const d1=bonus(p,'def'); const D=DG; DG=null; const d2=bonus(p,'def'); DG=D; return C.g.length===10&&d1===d0+1&&d2===d0&&(p.tt||[]).some(t=>t.k==='gn782'); })()`));
  E(`DG.mon.forEach(m=>{ m.dmg=0; }); delete me().hp; 0`); let err=null; for(let i=0;i<40;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda no Abismo sem erro',!err,err);
  E('DG=null; 0');
});
