// Parte 778: escuro e braseiros do Abismo. Uso: node test/braseiros-778.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u778', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('em várias ilhas cabem seis braseiros, dois em cada lugar',J(`[3,17,91,404,7777,12345].every(s=>{ S.seed=s; CAD.ab778=null; const F=dgGen(${A}.ci761(),1), L=[...F.obj.values()].filter(o=>o.k==='brx778'); return L.length===6; })`));
  E(`S.era=4; S.seed=17; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); const p=me(); p.bag={carvao:10}; p.equip=p.equip||{}; delete p.equip.luz; CAD.ab778=null; DG=null; down743(me()); 0`);
  const r743=J(`dgLightR(me())`); E(`${A}.down761(); 0`);
  ok('no Abismo se enxerga menos',J(`dgLightR(me())`)<r743+.01&&J(`(()=>{ DG=null; return 1; })()`)===1);
  E(`down743(me()); ${A}.down761(); 0`);
  const near=k=>E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='${k}'&&at<0) at=i; }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=DG.mon.filter(m=>Math.abs(m.x-s[0])+Math.abs(m.y-s[1])>5); 0 }`);
  near('brx778'); const dark=J(`dgLightR(me())`);
  ok('a ação diz acender',J(`dgTarget(me()).label`)==='Acender o braseiro');
  ok('acender gasta 1 carvão e clareia',J(`(()=>{ dgAction(me()); return me().bag.carvao===9&&${V}.st778().l.length===1; })()`)&&J(`dgLightR(me())`)>dark);
  ok('perto do braseiro os bichos apanham mais',J(`(()=>{ const a={kind:'esqueleto',x:DG.px,y:DG.py+1,hp:5,max:5}; const L=window.__vila.u458.MUL458; return L.some(f=>{ try{ return f({a,cat:'corte'})>1.2; }catch(e){ return false; } }); })()`));
  ok('o Morcego não apaga a luz perto do braseiro',J(`(()=>{ DG.dim776=0; return window.__vila.u776.SP776.morcego_cinza[2]({x:DG.px+1,y:DG.py})===false; })()`));
  ok('ao descer de novo no mesmo dia, continua aceso',J(`(()=>{ DG=null; down743(me()); ${A}.down761(); return [...DG.obj.values()].filter(o=>o.k==='bra778').length===1; })()`));
  ok('no dia seguinte apaga',J(`(()=>{ S.day=(S.day|0)+1; DG=null; down743(me()); ${A}.down761(); const n=[...DG.obj.values()].filter(o=>o.k==='bra778').length; return n===0; })()`));
  ok('os seis acesos dão título e 2 gemas',J(`(()=>{ const p=me(), g=p.bag.gema|0; DG.obj.forEach((o,i)=>{ if(o.k==='brx778') ${V}.light778(p,{o,x:i%DG.w,y:(i/DG.w)|0}); }); return (p.bag.gema|0)===g+2&&(p.tt||[]).some(t=>t.k==='br778'); })()`));
  E(`DG.mon.forEach(m=>{ m.dmg=0; }); delete me().hp; 0`); let err=null; for(let i=0;i<40;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda no Abismo sem erro',!err,err);
  E('DG=null; 0');
});
