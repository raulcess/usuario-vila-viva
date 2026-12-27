// Parte 732: trilhas na serra, aviso para quem não escala e mouse para quem escala. Uso: node test/serra-732.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u732';
  ok('parte carregada',E(`!!${U}`));
  // serra de teste: bloco 14x9 encostado em grama ligada à vila, com minério preso no meio e uma clareira fechada
  E(`{ const c=S.center; const s=nearestWalk(c.x,c.y); window.__x=c.x+10; window.__y=c.y-4; for(let y=__y-2;y<=__y+10;y++) for(let x=c.x-2;x<=__x+15;x++){ if(!inb(x,y)||bldAt(x,y)) continue; const i=idx(x,y); S.obj[i]=O.NONE; S.ground[i]=(x>=__x&&x<__x+14&&y>=__y&&y<__y+9)?G.MOUNT:G.GRASS; }
     for(let i=0;i<N;i++){ const x=i%W,y=(i/W)|0; if((x<__x-1||x>__x+14||y<__y-1||y>__y+9)&&S.ground[i]>=G.MOUNT) S.obj[i]=O.NONE; }
     [[5,4],[5,5],[6,3]].forEach(([a,b])=>{ const i=idx(__x+a,__y+b); S.obj[i]=O.ORE; S.amt[i]=8; }); const g=idx(__x+8,__y+4); S.ground[g]=G.GRASS; [[9,4],[8,3],[8,5]].forEach(([a,b])=>{ const i=idx(__x+a,__y+b); S.obj[i]=O.COPPER; S.amt[i]=8; }); S.obj[idx(__x+3,__y+4)]=O.CAVE; S.tr732=null; S.tn698=null; S.al691={n:[{x:__x+4,y:__y+2,d:0}],c:[]}; }`);
  ok('conta o que está preso (seis minérios e a caverna)',E(`${U}.stuck732(${U}.home732()).size===7`),E(`${U}.stuck732(${U}.home732()).size`));
  ok('acha uma trilha que alcança pelo menos 3',E(`(()=>{ window.__f=${U}.find732(); return !!__f&&__f.g>=3&&__f.t.length<=12; })()`),E(`__f&&[__f.t.length,__f.g]`));
  ok('não passa por caverna nem por ninho',E(`!__f.t.includes(idx(__x+3,__y+4))&&!__f.t.includes(idx(__x+4,__y+2))&&__f.t.every(i=>S.ground[i]===G.MOUNT)`));
  E(`window.__M=S.ents.filter(e=>!PROF[e.prof].child&&e.id!==S.ctrl).slice(0,2); __M.forEach(e=>{ e.prof='mineiro'; e.sick=0; }); S.era=1; ${U}.K732.pop=1; S.stock.madeira=500; window.__t=${U}.plan732(true);`);
  ok('a vila marca a trilha e só uma por vez',E(`!!__t&&!__t.done&&${U}.plan732(true)===null`));
  E(`window.__k=${U}.day732();`); ok('um degrau por dia com dois mineiros, 3 madeiras cada',E(`__k===Math.max(1,Math.floor(window.__vila.u698.workers698()/2))&&S.stock.madeira===500-3*__k`),E(`[__k,S.stock.madeira]`));
  E(`for(let d=0;d<20;d++) ${U}.day732();`); ok('pronta: dá para chegar a pé ao que ela prometeu',E(`__t.done&&${U}.stuck732(${U}.home732()).size<=7-__t.g`),E(`[__t.g,${U}.stuck732(${U}.home732()).size]`));
  ok('sem madeira não abre',E(`(()=>{ S.tr732.L.push({n:'X',t:[idx(__x+12,__y+1)],k:0,done:false,g:3}); S.stock.madeira=10; const k=${U}.day732(); S.tr732.L.pop(); return k===0; })()`));
  ok('fica no save e abre de novo',E(`(()=>{ const n=S.tr732.L[0].t.length, r=JSON.stringify(snapshot()); return JSON.parse(r).tr732.L[0].t.length===n&&loadFrom(r)&&S.tr732.L[0].t.length===n&&S.tr732.L[0].done; })()`));
  ok('save estranho não quebra',E(`(()=>{ const o=${U}.clean732({L:[null,{t:[]},{n:'<b>',t:[1,-3,9e9,4],k:99}],w:'x'}); return o.L.length===1&&o.L[0].t.length===2&&o.L[0].k===2&&!/</.test(o.L[0].n)&&o.w===-9; })()`));
  ok('no Governo aparece a trilha',E(`governoHTML(me(),true).includes(S.tr732.L[0].n)`));
  // escalada
  E(`{ S.inside=null; DG=null; closeSheet(); const p=me(); delete p.cl691; window.__q=nearestWalk(__x-2,__y+4); p.x=__q.x; p.y=__q.y; p.moveP=1; const i=idx(__x+11,__y+2); S.obj[i]=O.GOLD; S.amt[i]=6; S.explored.fill(1); }`);
  ok('sem equipamento: explica como subir',E(`${U}.need732(me(),__x+11,__y+2)&&/ganchos/.test(${U}.text732(me()))&&path46(me(),[[__x+11,__y+2]],false)===null`));
  ok('com os materiais na mochila, diz para montar',E(`(()=>{ const p=me(), b=p.bag; p.bag=Object.assign({},b,{gancho:2,corda:4}); const t=${U}.text732(p); p.bag=b; return /já tem os materiais/.test(t); })()`));
  E(`me().cl691=1; window.__r=path46(me(),[[__x+11,__y+2]],false);`); ok('com equipamento: há caminho pela serra',E(`!!__r&&__r.path.some(([x,y])=>S.ground[idx(x,y)]>=G.MOUNT)`));
  E(`S.animals=[]; me().hp=me().hp||10; cw46={path:__r.path.slice(),tgt:null,goal:null};`); step(40); ok('anda até o ouro lá em cima',E(`Math.abs(me().x-(__x+11))+Math.abs(me().y-(__y+2))===1`),E(`[me().x-__x,me().y-__y,S.ents.length]`));
  ok('e consegue coletar',E(`(()=>{ const i=idx(__x+11,__y+2), a=S.amt[i], p=me(); p.face=[__x+11-p.x,__y+2-p.y]; const t=playerTarget(p); return !!t&&t.x===__x+11&&t.y===__y+2; })()`),E(`JSON.stringify(playerTarget(me()))`));
});
