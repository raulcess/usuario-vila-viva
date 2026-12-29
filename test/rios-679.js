// Parte 679: rios da serra ao mar. Uso: node test/rios-679.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u679';
  ok('parte carregada', E(`!!${U}`));
  // ilhas sorteadas: o rio nasce, desce e chega na água
  E(`window.__res=[]; for(const sd of [222,3333,44444,555555,77,8888]){ newWorld(sd); S.ctrl=S.ents[0].id; delete S.rv679; const bef=(bfs(S.center.x,S.center.y+2,()=>null,N),lastBfsCount); const R=${U}.make679()||[]; /* a Parte 687 confere a margem (tira argila que fecha passagem) logo depois; no jogo isso roda a cada 3 s */ try{ window.__vila.u687&&window.__vila.u687.fix687(); }catch(e){} const aft=(bfs(S.center.x,S.center.y+2,()=>null,N),lastBfsCount);
       __res.push({sd,n:R.length,len:R.map(r=>r.t.length),end:R.map(r=>r.e),f:R.map(r=>r.f.length),bef,aft,
         water:R.every(r=>r.t.every(i=>S.ground[i]===G.WATER)),
         noBld:R.every(r=>r.t.every(i=>{ const x=i%W,y=(i/W)|0; for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++) if(inb(x+dx,y+dy)&&S.obj[idx(x+dx,y+dy)]===O.BLD) return false; return true; })),
         far:R.every(r=>r.t.every(i=>Math.hypot(i%W-S.center.x,((i/W)|0)-S.center.y)>=${U}.K679.center)),
         fordWalk:R.every(r=>r.f.every(i=>walk(i%W,(i/W)|0))) }); }`);
  ok('toda ilha com serra ganha pelo menos um rio', E(`__res.filter(r=>r.n>=1).length>=5`), E(`__res`));
  ok('rios compridos', E(`__res.every(r=>r.len.every(l=>l>=${U}.K679.minLen))`));
  ok('a maioria chega no mar ou num lago', E(`(()=>{ const e=__res.flatMap(r=>r.end); return e.filter(x=>x==='agua').length>=e.length*.6; })()`), E(`__res.map(r=>r.end)`));
  ok('o leito virou água', E(`__res.every(r=>r.water)`));
  ok('rio não encosta em construção', E(`__res.every(r=>r.noBld)`));
  ok('rio longe do centro da vila', E(`__res.every(r=>r.far)`));
  ok('rios têm vaus e dá para pisar neles', E(`__res.every(r=>r.f.every(n=>n>=1)&&r.fordWalk)`));
  ok('o rio não deixa a vila sem chão para andar', E(`__res.every(r=>r.aft>=r.bef-r.len.reduce((a,b)=>a+b,0)-35)`), E(`__res.map(r=>[r.bef,r.aft])`));
  // na última ilha: faixa, pesca, save, não refaz
  E(`window.__rv=S.rv679.R[0]; window.__ri=__rv.t.find(i=>{ const x=i%W,y=(i/W)|0; return !${U}.ford679(i)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>walk(x+dx,y+dy)); });`);
  ok('não abre rio de novo', E(`${U}.make679()===null`));
  ok('quem está na margem vê o nome', E(`(()=>{ const p=me(); const x=__ri%W, y=(__ri/W)|0; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) if(walk(x+dx,y+dy)){ p.x=x+dx; p.y=y+dy; break; } S.inside=null; DG=null; return ${U}.tick679(1)===__rv.n; })()`));
  ok('faixa não repete logo', E(`${U}.tick679(2)===null`));
  ok('perto do rio pesca como rio de montanha', E(`fishCtx(me(),__ri%W,(__ri/W)|0).hab==='frio'`));
  ok('fica no save e a limpeza corta lixo', E(`(()=>{ const d=snapshot(); const c=${U}.clean679({R:[{n:'<b>',t:[1,-5,'x',99999999],f:[2]}]}); return !!(d.rv679&&d.rv679.R.length)&&c.R[0].t.length===1&&!/</.test(c.R[0].n); })()`));
  ok('carregar save sem rio deixa para abrir', E(`(()=>{ const d=snapshot(); delete d.rv679; loadFrom(JSON.stringify(d)); return !S.rv679; })()`));
  step(2);
});
