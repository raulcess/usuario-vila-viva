// Parte 678: lugares com nome. Uso: node test/nomes-678.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u678';
  ok('parte carregada', E(`!!${U}`));
  // mapa feito à mão: mar em volta, uma lagoa por dentro, um pico, uma praia e uma mata
  E(`window.__g=new Uint8Array(W*H).fill(G.GRASS); window.__o=new Uint8Array(W*H);
     for(let y=0;y<H;y++) for(let x=0;x<W;x++){ if(x<8||y<8||x>=W-8||y>=H-8) __g[idx(x,y)]=G.DEEP; else if(x<16) __g[idx(x,y)]=G.SAND; }
     for(let y=40;y<56;y++) for(let x=40;x<56;x++) __g[idx(x,y)]=G.WATER;
     for(let y=16;y<32;y++) for(let x=80;x<96;x++) __g[idx(x,y)]=G.SNOW;
     for(let y=72;y<88;y++) for(let x=24;x<40;x++) __o[idx(x,y)]=O.TREE;
     window.__D=${U}.build678(__g,__o,123);`);
  const kAt=(x,y)=>`(__D.R[__D.g[Math.floor(${y}/8)*${U}.CW678+Math.floor(${x}/8)]]||{}).k`;
  ok('lagoa por dentro vira lagoa', E(`${kAt(44,44)}==='lagoa'`), E(kAt(44,44)));
  ok('mar aberto não tem nome', E(`__D.g[0]===255`));
  ok('neve vira pico', E(`${kAt(84,20)}==='pico'`));
  ok('areia na beira do mar vira praia', E(`${kAt(12,50)}==='praia'`), E(kAt(12,50)));
  ok('árvores juntas viram mata', E(`${kAt(28,76)}==='mata'`));
  ok('campo grande vira campo', E(`${kAt(70,70)}==='campo'`));
  ok('todo lugar grande tem nome', E(`__D.R.filter(r=>r.k!=='campo').every(r=>r.n)`), E(`__D.R`));
  ok('nomes não se repetem', E(`(()=>{ const n=__D.R.filter(r=>r.n).map(r=>r.n); return new Set(n).size===n.length; })()`));
  ok('mesma semente dá os mesmos nomes', E(`JSON.stringify(${U}.build678(__g,__o,123))===JSON.stringify(__D)`));
  // ilha de verdade
  E(`delete S.nm678;`);
  ok('a ilha da vila ganha lugares', E(`(${U}.data678().R.filter(r=>r.n).length)>=3`), E(`S.nm678&&S.nm678.R`));
  ok('perto da vila o lugar é a vila', E(`${U}.at678(S.center.x,S.center.y).n===S.name`));
  E(`window.__L=S.nm678.R.find(r=>r.n&&Math.hypot(r.x-S.center.x,r.y-S.center.y)>16&&${U}.at678(r.x,r.y)&&${U}.at678(r.x,r.y).n===r.n);`);
  ok('achou um lugar longe da vila', E(`!!__L`));
  E(`const p=me(); p.x=__L.x; p.y=__L.y; S.inside=null; DG=null; window.__a=${U}.tick678(1000); window.__b=${U}.tick678(1500); window.__c=${U}.tick678(2600);`);
  ok('a faixa espera um pouco e mostra o nome', E(`__a===null&&__b===null&&__c===__L.n`), E(`[__a,__b,__c,__L.n]`));
  ok('a faixa está na tela com o nome', E(`(document.getElementById('nm678')||{}).textContent.includes(__L.n)`));
  ok('não repete logo depois', E(`${U}.tick678(5000)===null`));
  ok('fica no save e a limpeza corta lixo', E(`(()=>{ const d=snapshot(); const c=${U}.clean678({g:[999,-1,0],R:[{k:'x',n:'<i>a</i>'}]}); return !!d.nm678&&c.g[0]===255&&c.R[0].k==='campo'&&!/</.test(c.R[0].n)&&c.g.length===${U}.CW678*${U}.CH678; })()`));
  step(2);
});
