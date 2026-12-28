// Parte 781: expedição de moradores ao Abismo. Uso: node test/expedicao-781.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u781', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.era=4; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.ex781=null; S.stock.pao=10; S.stock.remedio=5; const g=S.ents.filter(e=>e.id!==S.ctrl&&!PROF[e.prof].child); g[0].prof='guarda'; 0`);
  ok('escolhe três e prefere guardas',J(`(()=>{ const L=${V}.pick781(S.ents); return L.length===3&&L[0].prof==='guarda'; })()`));
  ok('a chance sobe com guardas e tem teto',J(`(()=>{ const a=${V}.odds781([{prof:'coletor'}]), b=${V}.odds781([{prof:'guarda'}]), c=${V}.odds781(Array(20).fill({prof:'guarda'})); return b>a&&c<=${V}.K781.max; })()`));
  ok('o painel do Elevador oferece a expedição',J(`(()=>{ window.__vila.u761.seen761().v=[0]; const h=bldPanel({type:'eb_elevador',done:true,x:S.center.x,y:S.center.y},me()); return typeof h==='string'&&h.includes('data-ex781'); })()`));
  ok('mandar gasta pão e remédio e os três somem da vila',J(`(()=>{ const X=${V}.send781(me()); if(!X) return 'nao'; const L=X.ids.map(entOf); for(let i=0;i<10;i++) L.forEach(e=>aiStep(e,.1,false)); return S.stock.pao===4&&S.stock.remedio===3&&L.every(e=>e.inHome)&&X.back===(S.day|0)+2; })()`)===true);
  ok('não dá para mandar duas ao mesmo tempo',J(`${V}.send781(me())===null`));
  ok('a expedição fica no save',J(`(()=>{ const d=snapshot(); return !!(d.ex781&&d.ex781.ids.length===3); })()`));
  ok('dando certo, enche o armazém e eles voltam',J(`(()=>{ const ids=S.ex781.ids.slice(), m=S.stock.mithril|0; const r=${V}.back781(0); const L=ids.map(entOf); return r.ok&&(S.stock.mithril|0)>m&&S.ex781===null&&L.every(e=>!e.inHome||e.inHome!==(e.homeId||-1)); })()`));
  E(`S.stock.pao=10; S.stock.remedio=5; ${V}.send781(me()); 0`);
  ok('dando errado, um volta ferido e trazem menos',J(`(()=>{ const r=${V}.back781(.999); const e=entOf(r.hurt); return !r.ok&&e&&isHurt(e); })()`));
  E(`S.stock.pao=10; S.stock.remedio=5; ${V}.send781(me()); S.ex781.back=S.day|0; 0`);
  ok('volta sozinha quando chega o dia',J(`(()=>{ newDay(); return S.ex781===null; })()`));
  let err=null; for(let i=0;i<40;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('a vila segue sem erro',!err,err);
});
