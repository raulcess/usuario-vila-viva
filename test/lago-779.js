// Parte 779: segredo do Lago Espelho. Uso: node test/lago-779.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u779', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('as horas da água baixa',J(`[${V}.low779(2),${V}.low779(13),${V}.low779(9),${V}.low779(20)]`).join()==='true,true,false,false');
  ok('em várias ilhas há ilhota, caminho e espelho',J(`[3,17,91,404,7777,12345,555,2024].filter(s=>{ S.seed=s; const F=dgGen(${A}.ci761(),1), L=F.lk779; return L&&L.path.length>=1&&F.obj.get(L.isl).k==='bau779'&&L.esp>=0&&F.obj.get(L.esp).k==='esp779'; }).length`)>=7);
  ok('a ilhota só se alcança pelo caminho',J(`(()=>{ S.seed=17; const F=dgGen(${A}.ci761(),1), L=F.lk779, w=F.w; return L.path.every(i=>F.t[i]===0)&&DIRS.filter(([a,b])=>F.t[L.isl+a+b*w]).length===0; })()`));
  E(`S.era=4; S.seed=17; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; CAD.lk779=null; DG=null; down743(me()); ${A}.down761(); DG.mon=[]; 0`);
  ok('quando a água baixa, o caminho abre',J(`(()=>{ ${V}.set779(DG,true); const L=DG.lk779; return L.path.every(i=>DG.t[i]===1); })()`));
  ok('andando pelo caminho, chega no baú',J(`(()=>{ const L=DG.lk779, w=DG.w, e=L.path[L.path.length-1]; DG.px=DG.fx=e%w; DG.py=DG.fy=(e/w)|0; DG.face=[L.isl%w-DG.px,((L.isl/w)|0)-DG.py]; return dgTarget(me()).label; })()`)==='Abrir o Baú do Lago');
  ok('o baú dá vidro e gemas, uma vez por dia',J(`(()=>{ const p=me(); dgAction(p); const a=(p.bag.vidro_lago|0)===3&&(p.bag.gema|0)>=2; dgAction(p); return a&&(p.bag.vidro_lago|0)===3; })()`));
  ok('quando a água sobe, quem está no caminho volta para a margem',J(`(()=>{ const L=DG.lk779, w=DG.w; ${V}.set779(DG,false); return DG.py*w+DG.px===L.shore&&L.path.every(i=>DG.t[i]===0); })()`));
  ok('o espelho mostra o chefe desta semana e o da próxima',J(`(()=>{ const h=${V}.mirror779(); return h.includes(name770(kind770(wk770())))&&h.includes(name770(kind770(wk770()+1))); })()`));
  E(`DG.mon.forEach(m=>{ m.dmg=0; }); delete me().hp; 0`); let err=null; for(let i=0;i<40;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda no Abismo sem erro',!err,err);
  E('DG=null; 0');
});
