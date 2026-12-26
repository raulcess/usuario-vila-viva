// Parte 673: pontes e postes nas estradas. Uso: node test/estradas-673.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u673', R='window.__vila.u672';
  ok('parte carregada', E(`!!${U}`));
  // um rio de 3 casas cortando o caminho até um destino
  E(`const c=S.center; window.__X=c.x+20; for(let y=0;y<H;y++) for(let x=c.x+14;x<c.x+17;x++){ const i=idx(x,y); if(!bldAt(x,y)){ S.ground[i]=G.WATER; S.obj[i]=O.NONE; } }
     for(let y=c.y-3;y<=c.y+3;y++) for(let x=c.x+9;x<c.x+24;x++){ const i=idx(x,y); if(!bldAt(x,y)&&(x<c.x+14||x>=c.x+17)){ S.ground[i]=G.GRASS; S.obj[i]=O.NONE; } }
     S.nb557={k:'roca',x:__X,y:c.y,n:'Sítio do Rio',ch:'X',pop:6,rel:0,st:{},d:1,tr:0,td:0}; S.era=2; S.stock.pedra=300; S.stock.tabuas=300; S.stock.madeira=300;`);
  ok('sem caminho por terra', E(`!bfs(nearestWalk(S.center.x,S.center.y).x,nearestWalk(S.center.x,S.center.y).y,(x,y)=>Math.max(Math.abs(x-__X),Math.abs(y-S.center.y))<=2&&walk(x,y)?{x,y}:null,W*H)`));
  ok('acha caminho com ponte', E(`(()=>{ const P=${R}.route672(__X,S.center.y); return !!P&&P.some(([x,y])=>S.ground[idx(x,y)]===G.WATER); })()`));
  ok('planeja estrada com pedaços de ponte', E(`(()=>{ const r=${R}.plan672(); return r&&r.t.some(x=>x.w===1)&&r.t.filter(x=>x.w).length<=8; })()`), E(`S.rd672`));
  E(`window.__r=S.rd672.r[0]; window.__t0=S.stock.tabuas; for(let k=0;k<400;k++){ const n=${R}.next672(); if(!n) break; if(!${R}.build672(n.x)){ const i=n.r.t.indexOf(n.x); n.r.t.splice(i,1); } }`);
  ok('ponte construída e gastou tábuas', E(`__r.t.filter(x=>x.w).every(x=>S.ground[x.i]===G.PATH&&S.amt[x.i]===159)&&S.stock.tabuas<__t0`), E(`[S.stock.tabuas,__r.t.filter(x=>x.w)]`));
  ok('dá para atravessar andando', E(`!!bfs(nearestWalk(S.center.x,S.center.y).x,nearestWalk(S.center.x,S.center.y).y,(x,y)=>Math.max(Math.abs(x-__X),Math.abs(y-S.center.y))<=2&&walk(x,y)?{x,y}:null,W*H)`));
  E(`${R}.next672(); window.__pb=blds().filter(b=>b.type==='poste').length; ${U}.day673();`);
  ok('estrada pronta ganha postes', E(`__r.lit===1&&blds().filter(b=>b.type==='poste').length>=__pb`));
  ok('não repete postes', E(`(()=>{ const n=blds().filter(b=>b.type==='poste').length; __r.lit=0; ${U}.day673(); return blds().filter(b=>b.type==='poste').length===n; })()`));
  ok('aldeia fica mais amiga com a estrada', E(`S.nb557.rel>0`));
  // vila filha: carroça diária
  E(`S.vf662={k:'mata',x:__X,y:S.center.y,n:'Mata Nova',d:1,cd:S.day|0,st:{madeira:5},tot:{},ob:{cab:0,dep:0,ofi:0},ppl:[]}; S.rd672.r.push({k:'filha',n:'Mata Nova',to:[__X,S.center.y],t:__r.t.slice(),done:true});`);
  ok('com estrada pronta a carroça vem todo dia', E(`(${U}.cartRoad673(), window.__vila.u662.cartDay662((S.day|0)+1,S.vf662.cd))`));
  step(2);
});
