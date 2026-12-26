// Parte 671: manufaturas. Uso: node test/manufatura-671.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u671';
  ok('parte carregada', E(`!!${U}`));
  ok('regra da manufatura', E(`${U}.is671(5,2,true,3,true)&&!${U}.is671(4,2,true,3,true)&&!${U}.is671(5,1,true,3,true)&&!${U}.is671(5,2,false,3,true)&&!${U}.is671(5,2,true,2,true)&&!${U}.is671(5,2,true,3,false)`));
  E(`const c=S.center; window.__of=addBld('serraria',c.x+6,c.y+6,true,'vila'); __of.lvl=2; window.__rd=addBld('roda_agua',c.x+9,c.y+6,true,'vila'); S.era=5; S.stock.carvao=10;
     window.__ws=S.ents.filter(e=>e.id!==S.ctrl&&!PROF[e.prof].child).slice(0,3); __ws.forEach(e=>{ e.prof='carpinteiro'; e.job={kind:'smith',id:__of.id}; workTime(e,4); });`);
  ok('3 pessoas trabalhando contam', E(`${U}.seen671(__of)===3`), E(`${U}.seen671(__of)`));
  ok('vira manufatura', E(`${U}.mf671(__of)`));
  ok('rende uma peça a mais e dobra mais', E(`(()=>{ const e=__ws[0]; const a=batchPlus(e,'carpinteiro',2), d=dblChance(e,'carpinteiro',2); e.job=null; const b=batchPlus(e,'carpinteiro',2), d2=dblChance(e,'carpinteiro',2); e.job={kind:'smith',id:__of.id}; return a===b+1&&d>d2; })()`));
  E(`${U}.day671();`);
  ok('gasta carvão e avisa', E(`S.stock.carvao===9&&__of.mf671===1`));
  E(`S.stock.carvao=0; ${U}.day671();`);
  ok('sem carvão não rende a mais', E(`!${U}.mf671(__of)`));
  ok('painel diz o que falta ou o que é', E(`/manufatura/i.test(bldPanel(__of,me()))`));
  E(`S.stock.carvao=5; ${U}.day671();`);
  ok('com carvão volta', E(`${U}.mf671(__of)`));
  ok('governo lista manufaturas', E(`/Manufaturas/.test(governoHTML(me(),true))`));
  ok('fumaça não quebra o desenho', E(`(drawBld0(gctx,__of),true)`));
  E(`__rd.done=false;`); ok('sem força deixa de ser', E(`!${U}.mf671(__of)`));
  step(2);
});
