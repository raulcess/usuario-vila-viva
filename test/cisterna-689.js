// Parte 689: cisterna. Uso: node test/cisterna-689.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u689';
  ok('parte carregada', E(`!!${U}&&!!BD.cisterna`));
  ok('chuva enche, tempestade enche mais, sol não', E(`${U}.gain689(0,'chuva')===1&&${U}.gain689(0,'tempestade')===2&&${U}.gain689(5,'sol')===5&&${U}.gain689(40,'tempestade')===40`));
  ok('fazenda só cresce com água suficiente e fora do inverno', E(`${U}.farm689(1,5,false).amt===2&&${U}.farm689(1,5,false).use===2&&${U}.farm689(1,1,false).use===0&&${U}.farm689(1,9,true).use===0&&${U}.farm689(3,9,false).use===0`));
  // uma fazenda longe da água, sem cisterna
  E(`const c=S.center; window.__fx=null; for(let r=6;r<30&&!__fx;r++) for(let dy=-r;dy<=r&&!__fx;dy++) for(let dx=-r;dx<=r&&!__fx;dx++){ const x=c.x+dx,y=c.y+dy; if(fits(x,y,2,2,true)&&!nearWater(x+1,y+1,9)) __fx={x,y}; }
     if(__fx){ clear282(__fx.x,__fx.y,2,2); window.__f=addBld('fazenda',__fx.x,__fx.y,true,'vila'); __f.amt=0; }
     blds().filter(b=>b.type==='cisterna').forEach(b=>{ delete S.blds[b.id]; });`);
  ok('achou lugar de teste', E(`!!window.__f`));
  E(`while(pop()<8){ const e=S.ents.find(o=>!PROF[o.prof].child); const n=JSON.parse(JSON.stringify(e)); n.id=S.nextId++; S.ents.push(n); }
     Object.assign(S.stock,{pedra:200,tabuas:200}); window.__b=${U}.plan689();`);
  ok('a vila planeja uma cisterna perto da fazenda', E(`!!__b&&__b.type==='cisterna'&&!__b.done&&Math.hypot(__b.x+1-(__f.x+1),__b.y+1-(__f.y+1))<=${'7'}`), E(`__b&&[__b.x,__b.y,__f.x,__f.y]`));
  ok('só uma obra de cisterna por vez', E(`!${U}.plan689()`));
  E(`completeBld(__b);`);
  ok('aviso com gênero certo', E(`S.log.slice(0,5).some(l=>/Cisterna concluída/.test(l.txt||l))&&!S.log.slice(0,5).some(l=>/Cisterna concluído/.test(l.txt||l))`), E(`S.log.slice(0,3)`));
  E(`S.weather='chuva'; for(let k=0;k<12;k++) ${U}.rain689();`);
  ok('a chuva encheu', E(`__b.c689===12`), E(`__b.c689`));
  E(`S.weather='sol'; S.season=1; S.drought=1; __f.amt=0; window.__r=${U}.day689();`);
  ok('na seca a fazenda cresce com a água da cisterna', E(`__r.f===1&&__f.amt===1&&__b.c689===10`), E(`[__r,__f.amt,__b.c689]`));
  E(`__b.c689=1; __f.amt=0; window.__r=${U}.day689();`);
  ok('sem água suficiente não cresce', E(`__r.f===0&&__f.amt===0`));
  E(`__b.c689=20;`);
  ok('cisterna com água conta como água perto (regador)', E(`nearWater(__b.x-2,__b.y,2)`));
  ok('cisterna com água entra nas fontes das casas', E(`sources563().some(s=>Math.abs(s[0]-(__b.x+.5))<.01&&Math.abs(s[1]-(__b.y+.5))<.01)`));
  ok('painel e Governo mostram a água', E(`/Água guardada: 20 de 40/.test(bldPanel(__b,me()))&&/Cisternas/.test(governoHTML(me(),false))`));
  ok('desenho não quebra', E(`(${U}.draw689({fillRect(){},set fillStyle(v){}},__b,0,0),true)`));
  E(`S.drought=0;`);
  step(1);
});
