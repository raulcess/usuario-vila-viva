// Parte 699: túnel no mapa, nas estradas e no Governo. Uso: node test/tunel-699.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u699', T='window.__vila.u698';
  ok('parte carregada', E(`!!${U}`));
  ok('refaz só se encurtar 8 casas ou mais', E(`${U}.redo699(40,30)&&!${U}.redo699(40,35)&&!${U}.redo699(40,0)`));
  E(`const c=S.center; window.__wx=c.x+12; window.__y=c.y; for(let y=c.y-40;y<=c.y+40;y++) for(let x=__wx-4;x<=__wx+8;x++){ if(!inb(x,y)||bldAt(x,y)) continue; const i=idx(x,y); S.obj[i]=O.NONE; S.ground[i]=(x>=__wx&&x<=__wx+2)?G.MOUNT:G.GRASS; }
     S.tn698={L:[{n:'Túnel de teste',t:[idx(__wx,__y),idx(__wx+1,__y),idx(__wx+2,__y)],k:0,done:false,a:[__wx-1,__y],b:[__wx+3,__y],d0:10,d1:70}],w:0};
     S.rd672={r:[{k:'mina',n:'Mina da vila',to:[__wx+6,__y],t:Array.from({length:90},(_,i)=>({i:i,w:0})),done:true}]};
     S.ents.filter(e=>!PROF[e.prof].child&&e.id!==S.ctrl).slice(0,6).forEach(e=>{ e.prof='mineiro'; e.sick=0; }); S.stock.tabuas=200; for(let d=0;d<4;d++) ${T}.day698();`);
  ok('túnel de teste ficou pronto', E(`S.tn698.L[0].done`));
  ok('a estrada que fica mais curta pelo túnel vai ser refeita', E(`S.rd672.r[0].to[0]===-1&&!S.rd672.r[0].done`), E(`S.rd672.r[0].to`));
  ok('atalho do túnel', E(`${U}.gain699(S.tn698.L[0])===57`));
  ok('o túnel entra em Andar até', E(`places218(me()).some(l=>l.n==='Túnel de teste')`));
  ok('Governo mostra os túneis', E(`/Túneis/.test(governoHTML(me(),false))&&/Túnel de teste/.test(governoHTML(me(),false))`));
  ok('procurar o próximo sem esperar não quebra', E(`(()=>{ const w=${U}.now699(me()); return w===null||typeof w==='string'; })()`));
  step(1);
});
