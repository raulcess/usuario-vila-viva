// Parte 643: quintal das casas. Uso: node test/quintal-643.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u643`));
  const U='window.__vila.u643';
  ok('casa maior, mais quintal', E(`${U}.slots643(1)===1&&${U}.slots643(2)===2&&${U}.slots643(4)===3`));
  ok('fazendeiro quer horta primeiro', E(`${U}.want643({farm:1},[],0)==='horta'`));
  ok('com criança, varal', E(`${U}.want643({kids:1},[],0)==='varal'`));
  ok('não repete o que já tem', E(`${U}.want643({farm:1},['horta'],0)!=='horta'`));
  ok('horta dá verdura, galinha dá ovo, inverno sem verdura', E(`(()=>{ const a=${U}.yield643(['horta','galinhas','flores'],false,[0,0,0]), b=${U}.yield643(['horta','galinhas'],true,[0,0]); return a.cenoura===1&&a.ovo===1&&!b.cenoura&&b.ovo===1; })()`));
  // casa pronta perto do centro
  E(`window.__b=(()=>{ const c=S.center; for(let r=4;r<20;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=c.x+dx,y=c.y+dy; if(fits(x-2,y-2,6,6,true)) return addBld('casa',x,y,true,0,true); } return null; })(); __b.lvl=1;
     window.__F=spawnVillager('fazendeiro',__b.x,__b.y+__b.h,30); __F.homeId=__b.id; S.stock.madeira=50; S.stock.tabuas=50; S.stock.frutas=50;`);
  ok('casa criada', E(`!!__b`));
  ok('acha lugar e tipo: horta para o fazendeiro', E(`(()=>{ const n=${U}.next643(); return !!n&&n.k==='horta'; })()`), E(`${U}.next643()`));
  E(`(()=>{ const n=${U}.next643(); window.__ok=${U}.put643(n.x,n.y,n.k); window.__n=n; })()`);
  ok('quintal posto e pago', E(`__ok&&S.stock.madeira===49`));
  ok('peça marcada como quintal', E(`${U}.yardTiles643(__b).length===1&&${U}.yardTiles643(__b)[0].k==='horta'`));
  ok('quintal não fica na frente da porta', E(`!(__n.y>=__b.y+__b.h&&__n.x>=__b.x-1&&__n.x<=__b.x+__b.w)`));
  ok('quintal não fecha a passagem', E(`walk(__n.x,__n.y)`));
  ok('cabana para em 1 pedaço', E(`${U}.next643()===null||${U}.next643().b!==__b`));
  E(`__b.lvl=2;`); ok('casa de tijolo ganha o 2º', E(`(()=>{ const n=${U}.next643(); return !!n&&n.b===__b&&n.k!=='horta'; })()`));
  E(`S.stock.cenoura=0; S.season=1;`);
  E(`window.__g=${U}.daily643()`); ok('horta dá verdura no armazém', E(`Object.keys(__g).some(k=>${U}.K643.veg.includes(k))`), E(`__g`));
  ok('desenho não quebra', E(`(()=>{ const c=document.createElement('canvas').getContext('2d'); ['horta','varal','galinhas','flores'].forEach(k=>${U}.draw643(c,k,0,16,1)); piece136(c,'arbusto',8,0,0,1,0); return true; })()`));
  ok('governo mostra quintais', E(`/Quintais/.test(governoHTML(me(),true))`));
  // fluxo: morador monta sozinho
  E(`S.t=10; __b.lvl=2;`); for(let k=0;k<4;k++){ E(`${U}.tick643()`); step(12); }
  ok('a família montou o 2º pedaço sozinha', E(`${U}.yardTiles643(__b).length>=2`), E(`${U}.yardTiles643(__b)`));
  step(1);
});
