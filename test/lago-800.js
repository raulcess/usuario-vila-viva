// Parte 800: fogueira no Lago Espelho. Uso: node test/lago-800.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u800', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('em várias ilhas cabe a fogueira na beira do lago',J(`[3,17,91,404,7777,12345].every(s=>{ S.seed=s; CAD.ab778=null; const F=dgGen(${A}.ci761(),1); const i=${V}.spot800(F); return i>=0&&RG761[F.ab761.reg[i]].k==='lago'; })`));
  E(`S.era=5; S.seed=17; while(pop()<38) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); const p=me(); p.bag={carvao:10}; CAD.ab778=null; CAD.fd798={w:1}; DG=null; down743(me()); ${A}.down761(); DG.mon.forEach(m=>{ m.dmg=0; }); 0`);
  const lago=()=>J(`[...DG.obj.values()].filter(o=>o.lago800).length`);
  ok('sem os braseiros, não há fogueira no lago',lago()===0);
  ok('acendendo cinco, ainda não',J(`(()=>{ const p=me(); let n=0; DG.obj.forEach((o,i)=>{ if(o.k==='brx778'&&n<5){ n++; window.__vila.u778.light778(p,{o,x:i%DG.w,y:(i/DG.w)|0}); } }); return 1; })()`)===1&&lago()===0);
  E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='brx778'&&at<0) at=i; }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=DG.mon.filter(m=>Math.abs(m.x-s[0])+Math.abs(m.y-s[1])>5); }`);
  ok('acendendo o sexto, a fogueira aparece',J(`(()=>{ const t=dgTarget(me()); dgAction(me()); return t.label; })()`)==='Acender o braseiro'&&lago()===1);
  E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.lago800) at=i; }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=DG.mon.filter(m=>Math.abs(m.x-s[0])+Math.abs(m.y-s[1])>5); }`);
  ok('a ação diz descansar',J(`dgTarget(me()).label`)==='Descansar na fogueira',J(`dgTarget(me()).label`));
  ok('descansar cura toda a vida',J(`(()=>{ const p=me(); p.hp=1; dgAction(p); return hpOf(p)===hpMax(p); })()`));
  ok('descendo de novo no mesmo dia, continua lá',J(`(()=>{ DG=null; down743(me()); ${A}.down761(); return [...DG.obj.values()].filter(o=>o.lago800).length; })()`)===1);
  ok('no dia seguinte some',J(`(()=>{ S.day=(S.day|0)+1; DG=null; down743(me()); ${A}.down761(); return [...DG.obj.values()].filter(o=>o.lago800).length; })()`)===0);
  E('DG=null; 0');
});
