// Parte 780: as Profundezas. Uso: node test/profundezas-780.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u780', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('os bichos ficam mais fortes a cada andar',J(`(()=>{ const a=${V}.mul780(1), b=${V}.mul780(10); return a.hp===1&&b.hp>2&&b.dmg>1.5; })()`));
  E(`S.era=4; S.seed=17; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; delete CAD.ab774; CAD.pf780=null; CAD.cav={}; 0`);
  ok('sem vencer o Titã, não há fenda',J(`![...dgGen(${A}.ci761(),1).obj.values()].some(o=>o.k==='fenda780')`));
  E(`CAD.ab774={w:1}; 0`);
  ok('depois de vencer, a fenda aparece em várias ilhas',J(`[3,17,91,404,7777].every(s=>{ S.seed=s; return [...dgGen(${A}.ci761(),1).obj.values()].some(o=>o.k==='fenda780'); })`));
  E(`S.seed=17; DG=null; down743(me()); ${A}.down761(); 0`);
  const near=k=>E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='${k}'&&at<0) at=i; }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=DG.mon.filter(m=>Math.abs(m.x-s[0])+Math.abs(m.y-s[1])>4); 0 }`);
  near('fenda780'); ok('a ação diz descer às Profundezas',/^Descer às Profundezas/.test(J(`dgTarget(me()).label`)));
  ok('desce para o andar 1 só com bichos do Abismo',J(`(()=>{ DG.loot={cristal:2}; dgAction(me()); return ${V}.in780()&&DG.floor===1&&DG.mon.length>0&&DG.mon.filter(m=>!m.boss).every(m=>${V}.MON780.includes(m.kind))&&DG.loot.cristal===2; })()`));
  ok('o andar 1 conta como recorde',J(`${V}.rec780().b`)===1);
  ok('andar mais fundo tem bichos mais fortes',J(`(()=>{ const a=DG.mon.find(m=>m.kind==='reflexo'); dgFloor(7); const b=DG.mon.find(m=>m.kind==='reflexo'); return !a||!b||b.max>a.max; })()`));
  ok('o recorde do andar 6 deu gemas',J(`(()=>{ const p=me(), g=p.bag.gema|0; dgFloor(9); return ${V}.rec780().b===9&&(p.bag.gema|0)>g; })()`));
  ok('repetir um andar não dá prêmio de novo',J(`(()=>{ const p=me(), g=p.bag.gema|0; dgFloor(9); return (p.bag.gema|0)===g; })()`));
  near('up'); ok('a ação de subir volta ao Abismo',J(`dgTarget(me()).label`)==='Subir ao Abismo');
  ok('sobe e aparece ao lado da fenda',J(`(()=>{ dgAction(me()); let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='fenda780') at=i; }); return ${A}.in761()&&Math.abs(at%DG.w-DG.px)+Math.abs(((at/DG.w)|0)-DG.py)<=1&&DG.loot.cristal===2; })()`));
  ok('o recorde é da semana',J(`(()=>{ CAD.pf780={w:wk770()-1,b:30}; return ${V}.rec780().b===0; })()`));
  E(`DG=null; down743(me()); ${A}.down761(); window.__vila.u780.down780(); DG.mon.forEach(m=>{ m.dmg=0; }); delete me().hp; 0`); let err=null; for(let i=0;i<60;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda nas Profundezas sem erro',!err,err);
  E('DG=null; 0');
});
