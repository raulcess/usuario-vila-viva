// Parte 691: subir a serra. Uso: node test/serra-691.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u691';
  ok('parte carregada', E(`!!${U}`));
  // uma serrinha de teste perto da vila: 9x9 de montanha com chão em volta
  E(`const c=S.center; window.__mx=c.x+16; window.__my=c.y-14; for(let y=__my-6;y<=__my+6;y++) for(let x=__mx-6;x<=__mx+6;x++){ if(!inb(x,y)||bldAt(x,y)) continue; const i=idx(x,y); S.obj[i]=O.NONE; S.ground[i]=(Math.abs(x-__mx)<=4&&Math.abs(y-__my)<=4)?G.MOUNT:G.GRASS; }
     const p=me(); p.x=__mx-5; p.y=__my; p.face=[1,0]; p.cl691=0; p.bt132=0; p.riding=null;`);
  ok('sem equipamento a serra é parede', E(`!sail132(me(),__mx-4,__my)&&!walk(__mx-4,__my)`));
  E(`const p=me(); p.bag.gancho=0; p.bag.corda=0; window.__w=${U}.make691(p);`);
  ok('sem material não monta', E(`!!__w&&!me().cl691`));
  E(`const p=me(); p.bag.gancho=2; p.bag.corda=4; window.__w=${U}.make691(p);`);
  ok('monta o equipamento e gasta o material', E(`__w===null&&me().cl691===1&&(me().bag.gancho|0)===0&&(me().bag.corda|0)===0`), E(`__w`));
  ok('com equipamento dá para entrar na serra', E(`sail132(me(),__mx-4,__my)`));
  ok('moradores e bichos continuam sem pisar na serra', E(`!walk(__mx-4,__my)`));
  E(`const p=me(); stepTo(p,__mx-4,__my,.2); window.__sp=p.speed;`);
  ok('o passo na serra é mais lento', E(`Math.abs(__sp-.36)<1e-9&&me().x===__mx-4`), E(`__sp`));
  E(`const p=me(); stepTo(p,__mx-5,__my,.2); window.__sp=p.speed;`);
  ok('fora da serra o passo é normal', E(`Math.abs(__sp-.2)<1e-9`));
  ok('pedra no caminho da serra continua bloqueando', E(`(()=>{ S.obj[idx(__mx-4,__my+1)]=O.ROCK; const r=!sail132(me(),__mx-4,__my+1); S.obj[idx(__mx-4,__my+1)]=O.NONE; return r; })()`));
  ok('casa funda é a do meio da serra', E(`${U}.deep691(S.ground,__mx,__my,2)&&!${U}.deep691(S.ground,__mx-3,__my,2)`));
  // ninho de teste
  E(`S.al691={n:[{x:__mx-2,y:__my,d:-99}],c:[]}; const p=me(); p.x=__mx-3; p.y=__my; p.face=[1,0]; p.bag.pena=0; p.bag.ovo=0;`);
  ok('virado para o ninho, a ação é pegar', E(`(playerTarget(me())||{}).kind==='nest691'`), E(`playerTarget(me())`));
  E(`const p=me(); ${U}.takeNest691(p,playerTarget(p));`);
  ok('o ninho dá penas e ovo', E(`me().bag.pena===2&&me().bag.ovo===1`));
  ok('ninho vazio não dá de novo no mesmo dia', E(`!${U}.takeNest691(me(),playerTarget(me()))&&me().bag.pena===2`));
  ok('volta em 3 dias', E(`${U}.nestReady691({d:5},8)&&!${U}.nestReady691({d:5},7)`));
  ok('limpeza do save', E(`(()=>{ const o=${U}.clean691({n:[{x:3,y:4,d:2},{x:-9,y:2}],c:[5,'x',-3]}); return o.n.length===1&&o.c.length===2&&o.c[0]===5; })()`));
  // sorteio no mapa de verdade não quebra
  E(`S.al691=null; window.__A=${U}.seed691();`);
  ok('sorteia ninhos e veios no alto da serra', E(`!!__A&&__A.n.length>=1&&__A.c.every(i=>S.obj[i]===O.CRYSTAL)`), E(`__A&&[__A.n.length,__A.c.length]`));
  ok('desenho não quebra', E(`${U}.draw691({fillRect(){},set fillStyle(v){}},1,0,0,W-1,H-1)>=0`));
  ok('Personagem mostra o equipamento', E(`/Equipamento de escalada/.test(${U}.html691(me()))`));
  step(1);
});
