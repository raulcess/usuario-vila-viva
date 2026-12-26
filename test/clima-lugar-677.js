// Parte 677: frio na serra, calor na praia. Uso: node test/clima-lugar-677.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u677';
  ok('parte carregada', E(`!!${U}`));
  E(`window.__g=new Uint8Array(W*H).fill(G.GRASS); window.__o=new Uint8Array(W*H);`);
  ok('campo aberto não muda nada', E(`${U}.terr677(__g,__o,50,50,0,false).d===0`));
  E(`for(let y=48;y<=52;y++) for(let x=48;x<=52;x++) __g[idx(x,y)]=G.SNOW; __g[idx(50,50)]=G.GRASS;`);
  ok('perto da neve esfria', E(`${U}.terr677(__g,__o,50,50,0,false).d<=-10`), E(`${U}.terr677(__g,__o,50,50,0,false)`));
  ok('à noite a neve esfria mais', E(`${U}.terr677(__g,__o,50,50,0,true).d<${U}.terr677(__g,__o,50,50,0,false).d`));
  E(`__g.fill(G.GRASS); for(let y=17;y<=23;y++) for(let x=17;x<=23;x++) __g[idx(x,y)]=G.MOUNT; __g[idx(20,20)]=G.GRASS;`);
  ok('na serra esfria um pouco', E(`(()=>{ const d=${U}.terr677(__g,__o,20,20,0,false).d; return d<0&&d>-10; })()`), E(`${U}.terr677(__g,__o,20,20,0,false)`));
  E(`__g.fill(G.GRASS); __g[idx(30,30)]=G.SAND;`);
  ok('areia esquenta de dia no verão', E(`${U}.terr677(__g,__o,30,30,1,false).d>0`));
  ok('areia não esquenta no inverno nem à noite', E(`${U}.terr677(__g,__o,30,30,3,false).d===0&&${U}.terr677(__g,__o,30,30,1,true).d===0`));
  E(`__o[idx(29,30)]=O.TREE; __o[idx(31,30)]=O.TREE; __o[idx(30,29)]=O.PINE;`);
  ok('sombra das árvores refresca no verão', E(`${U}.terr677(__g,__o,30,30,1,false).d<0`), E(`${U}.terr677(__g,__o,30,30,1,false)`));
  ok('árvores cortam o vento no inverno', E(`${U}.terr677(__g,__o,30,30,3,false).d>0`));
  E(`__o.fill(0); __g[idx(31,30)]=G.WATER;`);
  ok('beira da água refresca a areia no verão', E(`${U}.terr677(__g,__o,30,30,1,false).d<${U}.K677.sand`));
  // no jogo de verdade
  E(`const c=S.center; window.__sx=Math.min(W-8,c.x+25), window.__sy=c.y; for(let y=__sy-4;y<=__sy+4;y++) for(let x=__sx-4;x<=__sx+4;x++){ if(bldAt(x,y)) continue; S.obj[idx(x,y)]=O.NONE; S.ground[idx(x,y)]=(x===__sx&&y===__sy)?G.GRASS:G.SNOW; }
     S.season=1; S.weather='sol'; S.t=Math.floor(S.t)+.25; DG=null; S.inside=null; const p=me(); p.x=c.x+15; p.y=c.y+15; window.__t0=tgtTmp62(p); p.x=__sx; p.y=__sy; window.__t1=tgtTmp62(p);`);
  ok('a temperatura do corpo segue o lugar', E(`__t1<=80&&__t1<__t0`), E(`[__t0,__t1]`));
  ok('aviso ao chegar perto da neve', E(`${U}.tick677()==='neve'`));
  ok('aviso não repete', E(`${U}.tick677()===null`));
  ok('ficha mostra o efeito do lugar', E(`/neve perto/.test(${U}.line677(me()))`));
  ok('perto da fogueira o lugar não pesa', E(`(()=>{ const f=blds().find(b=>b.done&&b.type==='fogueira'); const p=me(); p.x=f.x; p.y=f.y+1; return tgtTmp62(p)>=74; })()`));
  step(2);
});
