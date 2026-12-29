// Parte 803: Kit do Abismo. Uso: node test/kit-803.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u803', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('o kit existe como coisa da mochila',J(`LABEL.kit_abismo==='Kit do Abismo'&&RES.includes('kit_abismo')`));
  E(`me().bag={remedio:2,carvao:3,pao:3,ervas:1}; 0`);
  ok('a Enfermaria mostra o kit, sem material o botão fica desligado',J(`(()=>{ const h=bldPanel({type:'enfermaria',done:true,x:S.center.x,y:S.center.y,lvl:1},me()); return /Kit do Abismo/.test(h)&&/data-b="k803:1" disabled/.test(h); })()`));
  ok('sem material não monta',J(`(()=>{ bldAction('k803:1',me()); return (me().bag.kit_abismo|0)===0&&me().bag.remedio===2; })()`));
  E(`me().bag.ervas=2; 0`);
  ok('com material monta e gasta tudo',J(`(()=>{ bldAction('k803:1',me()); const b=me().bag; return b.kit_abismo===1&&!(b.remedio|0)&&!(b.carvao|0)&&!(b.pao|0)&&!(b.ervas|0); })()`));
  ok('o aviso da escada conta o kit como preparo',J(`(()=>{ const t=window.__vila.u797.tips797(me()); return !t.some(x=>/remédio|comida|carvão|Kit/.test(x)); })()`));
  E(`S.era=5; while(pop()<38) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); CAD.fd798={w:1}; DG=null; down743(me()); 0`);
  ok('ao descer ao Abismo, o kit abre',J(`(()=>{ ${A}.down761(); const b=me().bag; return ${A}.in761()&&(b.kit_abismo|0)===0&&b.remedio===3&&b.carvao===3&&b.pao===3; })()`),J(`me().bag`));
  ok('sem kit, descer não dá nada',J(`(()=>{ ${A}.upTo743(); const r=me().bag.remedio; ${A}.down761(); return me().bag.remedio===r; })()`));
  ok('pelo Elevador direto também abre',J(`(()=>{ DG=null; me().bag.kit_abismo=1; CAD.ab774={w:1}; const r=me().bag.remedio; const ok=window.__vila.u774.down774(me()); return ok&&me().bag.remedio===r+3&&!(me().bag.kit_abismo|0); })()`));
  E('DG=null; 0');
});
