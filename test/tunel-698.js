// Parte 698: túnel na serra. Uso: node test/tunel-698.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u698';
  ok('parte carregada', E(`!!${U}`));
  ok('vale a pena só se encurta bastante ou liga pedaço sem caminho', E(`${U}.worth698(10,60,4,false)===46&&${U}.worth698(10,25,4,false)===-1&&${U}.worth698(-1,5,4,true)>900&&${U}.worth698(-1,5,4,false)===-1`));
  ok('cava das pontas para o meio', E(`${U}.order698(5).join(',')==='0,4,1,3,2'&&${U}.order698(2).join(',')==='0,1'`));
  // muralha de serra de teste perto da vila, com chão dos dois lados
  E(`const c=S.center; window.__wx=c.x+12; for(let y=c.y-30;y<=c.y+30;y++) for(let x=__wx-4;x<=__wx+6;x++){ if(!inb(x,y)||bldAt(x,y)) continue; const i=idx(x,y); S.obj[i]=O.NONE; S.ground[i]=(x>=__wx&&x<=__wx+2)?G.MOUNT:G.GRASS; } S.tn698=null; window.__f=${U}.find698();`);
  ok('acha uma reta de serra com chão a pé nas duas pontas', E(`!!__f&&__f.t.every(i=>S.ground[i]===G.MOUNT||S.ground[i]===G.SNOW)&&walk(__f.a[0],__f.a[1])&&walk(__f.b[0],__f.b[1])&&__f.t.length<=16`), E(`__f&&[__f.t.length,__f.a,__f.b,__f.linked]`));
  // túnel de teste na muralha
  E(`const y=S.center.y; S.tn698={L:[{n:'Túnel de teste',t:[idx(__wx,y),idx(__wx+1,y),idx(__wx+2,y)],k:0,done:false,a:[__wx-1,y],b:[__wx+3,y]}],w:0}; S.obj[idx(__wx+1,y)]=O.ORE;
     window.__mn=S.ents.filter(e=>!PROF[e.prof].child&&e.id!==S.ctrl).slice(0,4); __mn.forEach(e=>{ e.prof='mineiro'; e.sick=0; });
     S.stock.tabuas=100; S.stock.minerio=0; window.__a=walk(__wx+1,y); window.__k=${U}.day698();`);
  ok('antes de cavar é parede', E(`!__a`));
  ok('cava 1 pedaço por dia para cada 2 mineiros, gastando 4 tábuas', E(`__k>=2&&S.stock.tabuas===100-__k*4`), E(`[__k,S.stock.tabuas]`));
  E(`for(let d=0;d<5;d++) ${U}.day698(); window.__y=S.center.y;`);
  ok('pronto, vira caminho a pé', E(`S.tn698.L[0].done&&walk(__wx,__y)&&walk(__wx+1,__y)&&walk(__wx+2,__y)`));
  ok('o minério que saiu foi para o armazém', E(`S.stock.minerio>=2`));
  ok('sem tábuas não cava', E(`(()=>{ S.tn698.L.push({n:'X',t:[idx(__wx,__y+5)],k:0,done:false,a:[0,0],b:[0,0]}); S.stock.tabuas=5; const k=${U}.day698(); S.tn698.L.pop(); return k===0; })()`));
  ok('limpeza do save', E(`(()=>{ const o=${U}.clean698({L:[{n:'<b>',t:[1,2,-5],k:9},{t:[]},null,{t:[3]},{t:[4]}],w:2}); return o.L.length===3&&o.L[0].t.length===2&&o.L[0].k===2&&o.w===2; })()`));
  ok('desenho não quebra', E(`${U}.draw698({fillRect(){},beginPath(){},arc(){},fill(){},set fillStyle(v){}},1,0,0,W-1,H-1)>=0`));
  step(1);
});
