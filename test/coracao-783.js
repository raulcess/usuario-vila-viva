// Parte 783: fim da história do Abismo. Uso: node test/coracao-783.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u783', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('em várias ilhas cabem as quatro pedras novas',J(`[3,17,91,404,7777,12345].every(s=>{ S.seed=s; const F=dgGen(${A}.ci761(),1); return [...F.obj.values()].filter(o=>o.k==='pedra783').length===4; })`));
  E(`S.era=4; S.seed=17; S.cz783=null; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; CAD.pd783=null; CAD.ab761=null; DG=null; down743(me()); ${A}.down761(); 0`);
  ok('sem ler as sete, não há altar',J(`![...DG.obj.values()].some(o=>o.k==='alt783')`));
  const near=k=>E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='${k}'&&at<0) at=i; }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=DG.mon.filter(m=>m.boss); 0 }`);
  near('pedra783'); ok('a ação diz ler a pedra',J(`dgTarget(me()).label`)==='Ler a pedra');
  ok('ler guarda a pedra',J(`(()=>{ dgAction(me()); return ${V}.rd783().p.length===1; })()`));
  E(`[0,1,2].forEach(n=>${A}.stone761(n)); [0,1,2,3].forEach(n=>${V}.read783(me(),n)); 0`);
  ok('lidas as sete, o altar aparece ao descer de novo',J(`(()=>{ DG=null; down743(me()); ${A}.down761(); return ${V}.all783()&&[...DG.obj.values()].some(o=>o.k==='alt783'); })()`));
  near('alt783'); ok('o altar oferece as duas escolhas a quem governa',J(`(()=>{ const h=${V}.altar783(me()); return h.includes('data-cz783="dormir"')&&h.includes('data-cz783="acordar"'); })()`));
  ok('escolher dormir vale uma vez e entra na Crônica',J(`(()=>{ const a=${V}.choose783(me(),'dormir'), b=${V}.choose783(me(),'acordar'); return a&&!b&&S.cz783==='dormir'&&(S.cr765||[]).some(x=>/dormir/.test(x.t)); })()`));
  ok('dormindo, o armazém ganha carvão e cinza todo dia',J(`(()=>{ const c=S.stock.carvao|0, z=S.stock.cinza_coracao|0; newDay(); return (S.stock.carvao|0)===c+2&&(S.stock.cinza_coracao|0)===z+1; })()`));
  ok('acordado, vem mithril e o Titã fica mais forte',J(`(()=>{ CAD.cav={}; const F0=dgGen(${A}.ci761(),1), h0=(F0.mon.find(m=>m.kind==='tita_coracao')||{}).max; S.cz783='acordar'; const m=S.stock.mithril|0; newDay(); CAD.cav={}; const F1=dgGen(${A}.ci761(),1), h1=(F1.mon.find(m=>m.kind==='tita_coracao')||{}).max; return (S.stock.mithril|0)===m+1&&h1>h0; })()`));
  ok('a escolha fica no save',J(`(()=>{ const d=snapshot(); return d.cz783==='acordar'; })()`));
  E(`DG.mon.forEach(m=>{ m.dmg=0; }); delete me().hp; 0`); let err=null; for(let i=0;i<40;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda no Abismo sem erro',!err,err);
  E('DG=null; 0');
});
