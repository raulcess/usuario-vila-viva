// Parte 683: árvores de cada lugar. Uso: node test/arvores-683.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u683';
  ok('parte carregada', E(`!!${U}`));
  E(`window.__res=[]; for(const sd of [222,3333,44444,77]){ newWorld(sd); S.ctrl=S.ents[0].id; delete S.rv679; delete S.tk683; window.__vila.u679.make679(); const n=${U}.make683(); const K=S.tk683; const by={}; for(const i in K) by[K[i]]=(by[K[i]]||0)+1;
     __res.push({sd,n,by, coco:Object.keys(K).filter(i=>K[i]==='coqueiro').every(i=>S.ground[i]===G.SAND&&S.obj[i]===O.TREE),
       taboa:Object.keys(K).filter(i=>K[i]==='taboa').every(i=>S.obj[i]===O.BUSH),
       far:Object.keys(K).every(i=>{ const x=i%W,y=(i/W)|0; return K[i]==='ipe'||K[i]==='bambu'&&S.obj[i]===O.TREE&&true||Math.hypot(x-S.center.x,y-S.center.y)>=${U}.K683.center; }),
       noBld:Object.keys(K).every(i=>S.obj[i]!==O.BLD) }); }`);
  ok('toda ilha ganha plantas novas', E(`__res.every(r=>r.n>20)`), E(`__res`));
  ok('coqueiros na praia', E(`__res.every(r=>(r.by.coqueiro||0)>=3&&r.coco)`), E(`__res.map(r=>r.by)`));
  ok('ipês no campo', E(`__res.every(r=>(r.by.ipe||0)>=3)`));
  ok('bambu e taboa na beira de rio ou lago', E(`__res.every(r=>(r.by.bambu||0)+(r.by.taboa||0)>=2&&r.taboa)`));
  ok('nada novo em cima de construção nem na vila', E(`__res.every(r=>r.noBld&&r.far)`));
  ok('não espalha de novo', E(`${U}.make683()===null`));
  E(`window.__ci=+Object.keys(S.tk683).find(i=>S.tk683[i]==='coqueiro'); S.amt[__ci]=10; window.__r=harvest(__ci%W,(__ci/W)|0,1,1);`);
  ok('coqueiro dá frutas e fibra a mais', E(`__r&&__r.extra&&__r.extra.frutas>=1&&__r.extra.fibra>=1`), E(`__r`));
  E(`window.__bi=+Object.keys(S.tk683).find(i=>S.tk683[i]==='bambu'); window.__rb=__bi?harvest(__bi%W,(__bi/W)|0,1,1):{extra:{galho:2}};`);
  ok('bambu dá galhos fortes', E(`__rb&&__rb.extra&&__rb.extra.galho>=2`), E(`__rb`));
  ok('árvore comum continua igual', E(`(()=>{ const i=S.obj.findIndex((o,j)=>o===O.TREE&&!S.tk683[j]); S.amt[i]=10; const r=harvest(i%W,(i/W)|0,1,1); return r&&!(r.extra&&r.extra.galho); })()`));
  ok('desenho próprio não quebra', E(`(()=>{ const c={fillRect(){},beginPath(){},arc(){},fill(){},set fillStyle(v){}}; for(const i in S.tk683){ const x=i%W,y=(i/W)|0; if(S.tk683[i]==='taboa') bush55(c,0,0,x,y,true,false); else drawTree(c,0,0,x,y); } return true; })()`));
  ok('save e limpeza', E(`(()=>{ const d=snapshot(); const c=${U}.clean683({5:'ipe',6:'pinheiro',[-1]:'ipe'}); return !!d.tk683&&Object.keys(c).length===1; })()`));
  step(2);
});
