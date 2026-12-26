// Parte 697: estaleiro. Uso: node test/estaleiro-697.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u697';
  ok('parte carregada', E(`!!${U}&&!!BD.estaleiro`));
  ok('ilhotas mandam madeira, frutas e conchas (até 3)', E(`${U}.isles697(0).madeira===undefined&&${U}.isles697(2).madeira===4&&${U}.isles697(9).concha===3`));
  E(`window.__c0=catch531(10,10,.9).peixe;`);
  // lago e cais de teste
  E(`const c=S.center; window.__lx=c.x+12; window.__ly=c.y+10; for(let y=__ly-6;y<=__ly+6;y++) for(let x=__lx-6;x<=__lx+6;x++){ if(!inb(x,y)||bldAt(x,y)) continue; S.obj[idx(x,y)]=O.NONE; S.ground[idx(x,y)]=(Math.abs(x-__lx)<=2&&Math.abs(y-__ly)<=2)?G.WATER:G.GRASS; }
     blds().filter(b=>b.type==='estaleiro').forEach(b=>{ delete S.blds[b.id]; }); window.__cais=addBld('cais',__lx-4,__ly-1,true,'vila'); S.era=3; Object.assign(S.stock,{tabuas:200,madeira:200,barras:50}); window.__b=${U}.plan697();`);
  ok('a vila constrói o estaleiro na beira da água perto do cais', E(`!!__b&&__b.type==='estaleiro'&&${U}.water697(__b.x,__b.y,2,2)`), E(`__b&&[__b.x,__b.y]`));
  ok('sem estaleiro pronto o barco não muda', E(`catch531(10,10,.9).peixe===__c0`));
  E(`completeBld(__b);`);
  ok('pescadores trazem 2 peixes a mais', E(`catch531(10,10,.9).peixe===__c0+2`));
  E(`S.isle132=[{x:1,y:1,r:3,n:'A',f:'x'},{x:2,y:2,r:3,n:'B',f:''}]; S.stock.concha=0; window.__d=${U}.day697();`);
  ok('barco de carga traz das ilhotas descobertas', E(`__d.is===4&&S.stock.concha===1`), E(`__d`));
  E(`const p=me(); p.bt132=0; p.bc697=0; p.bag.tabuas=30; p.bag.tecido=6; p.bag.barras=5; window.__w=${U}.up697(p);`);
  ok('sem canoa não transforma', E(`/canoa/.test(__w)&&!me().bc697`));
  E(`const p=me(); p.bt132=1; window.__w=${U}.up697(p);`);
  ok('transforma o barco em barco de carga', E(`__w===null&&me().bc697===1&&me().bag.tabuas===10`));
  E(`const p=me(); p.x=__lx-3; p.y=__ly; window.__c1=bonus(p,'carry'); p.x=__lx; p.y=__ly; window.__c2=bonus(p,'carry'); stepTo(p,__lx+1,__ly,.2); window.__sp=p.speed;`);
  ok('remando leva +20 e é mais rápido', E(`__c2-__c1===20&&Math.abs(__sp-.16)<1e-9`), E(`[__c1,__c2,__sp]`));
  ok('painel e desenho não quebram', E(`/Barco de carga/.test(bldPanel(__b,me()))&&(${U}.draw697({fillRect(){},set fillStyle(v){}},__b,0,0),true)`));
  step(1);
});
