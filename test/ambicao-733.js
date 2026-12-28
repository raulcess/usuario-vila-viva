// Parte 733: vila com ambição. Uso: node test/ambicao-733.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u733';
  ok('parte carregada',E(`!!${U}`));
  ok('amplia o que mais falta e nada que ainda não existe',E(`(()=>{ const c={padaria:1,taverna:1,torre:5}; const L=${U}.amb733(60,t=>c[t]||0,3); return L.length===2&&L[0]==='padaria'||L.length===2&&L.includes('padaria')&&L.includes('taverna'); })()`),E(`JSON.stringify(${U}.amb733(60,t=>({padaria:1,taverna:1,torre:5})[t]||0,3))`));
  ok('ambição maior quer mais',E(`${U}.amb733(60,t=>3,9,8).length>${U}.amb733(60,t=>3,9,0).length`));
  // o corte de quina: a casa da diagonal com prédio não entra no caminho
  ok('morador não corta caminho por dentro da quina de um prédio',E(`(()=>{ const c=nearestWalk(S.center.x+9,S.center.y+9); for(let y=-3;y<=3;y++) for(let x=-3;x<=3;x++){ const i=idx(c.x+x,c.y+y); if(bldAt(c.x+x,c.y+y)) continue; S.ground[i]=G.GRASS; S.obj[i]=O.NONE; } const b=addBld('casa',c.x+1,c.y-2,true,'vila',true); const P=window.__vila.u596.smooth596(c.x,c.y,[[c.x,c.y-1],[c.x,c.y-2],[c.x,c.y-3],[c.x+1,c.y-3]]); const r=P.every(([x,y])=>walk(x,y)&&!bldAt(x,y)); return r; })()`));
  // vila de tamanho médio, com tudo no armazém
  E(`window.__h83=humans83; humans83=()=>0; for(const k in S.stock) S.stock[k]=600; S.era=3; S.day=20; S.t=20.4; while(pop()<30) spawnVillager(pickProf(),S.center.x,S.center.y+2); S.explored.fill(1); S.animals=[]; DZ62.length=0;`);
  E(`for(let i=0;i<400;i++){ S.t+=.0001; plannerT=9; villagePlanner(); blds().forEach(b=>{ if(!b.done) completeBld(b); else if(b.upg) completeUpg(b); }); HC282.t=-9; } FL282.t=-9;`);
  ok('constrói muito, mas com limite por tipo',E(`(()=>{ const c={}; blds().forEach(b=>c[b.type]=(c[b.type]||0)+1); return blds().length>40&&(c.torre||0)<=9&&(c.padaria||0)<=5; })()`),E(`JSON.stringify([blds().length,blds().reduce((o,b)=>(o[b.type]=(o[b.type]||0)+1,o),{})])`));
  ok('casas para a próxima era foram reformadas',E(`countLvl('casa',2)>=3`),E(`countLvl('casa',2)`));
  E(`S.bn733=null; window.__b=${U}.bairro733();`);
  ok('funda um bairro longe do centro, com estrada',E(`!!__b&&Math.hypot(__b.x-S.center.x,__b.y-S.center.y)>=15`),E(`JSON.stringify(__b)`));
  ok('o bairro pede poço, torre, casa e comércio',E(`['poco','torre','casa','padaria'].every(t=>${U}.lack733(__b).includes(t))`),E(`${U}.lack733(__b)`));
  E(`for(const k in S.stock) S.stock[k]=600; const n0=blds().length; for(let i=0;i<60;i++){ S.t+=.0001; HC282.t=-9; villagePlanner(); blds().forEach(b=>{ if(!b.done) completeBld(b); }); }`);
  ok('e a vila constrói dentro dele',E(`blds().filter(b=>Math.hypot(b.x+b.w/2-__b.x,b.y+b.h/2-__b.y)<=11).length>=4`),E(`blds().filter(b=>Math.hypot(b.x+b.w/2-__b.x,b.y+b.h/2-__b.y)<=11).map(b=>b.type)`));
  ok('sem terreno não repete sem fim',E(`(()=>{ const b=cur733()||__b; b.n={torre:1,poco:1}; b.ok=0; const L=${U}.lack733(b); return !L.includes('torre')&&!L.includes('poco'); })()`));
  ok('bairro aparece na lista de bairros',E(`(()=>{ LC530.t=0; LC530.k=''; return list530().some(b=>b.x===__b.x&&b.y===__b.y&&b.n); })()`));
  ok('prédio quebrado não para todas as obras',E(`(()=>{ for(const k in S.stock) S.stock[k]=600; const b=blds().find(b=>b.type==='taverna'&&b.done)||blds().find(b=>b.type==='padaria'&&b.done); b.st=1; b.done=false; b.stDay=S.day; b.rep=0; S.stock.vidro=0; const n=blds().length; S.priority=null; NOP733.m={}; const o=wants282; let r=false; const w=o(); if(!w.length) r=true; for(let i=0;i<6&&!r;i++){ S.t+=.001; HC282.t=-9; villagePlanner(); r=blds().length>n; } delete b.st; b.done=true; return r; })()`));
  ok('com jogador na sala, só o inédito espera votação',E(`(()=>{ const h=humans83; humans83=()=>1; S.prop=null; const a=propGate83('casa')&&propGate83(blds().find(b=>b.type==='poco'||b.type==='torre').type); const sem=Object.keys(BD).find(t=>BD[t].vila&&!countType(t)&&t!=='nb557'); const c=propGate83(sem); const w=S.prop&&S.prop.until-S.t; humans83=h; S.prop=null; return a&&c===false&&w<=.31; })()`));
  ok('fica no save',E(`(()=>{ const n=S.bn733.L.length, r=JSON.stringify(snapshot()); return JSON.parse(r).bn733.L.length===n&&loadFrom(r)&&S.bn733.L.length===n; })()`));
  ok('save estranho não quebra',E(`(()=>{ const o=${U}.cleanB733({a:99,L:[null,{x:-5,y:3},{x:20,y:20,n:{xx:3,casa:999}}]}); return o.a===${U}.K733.amax&&o.L.length===1&&o.L[0].n.casa===20&&!o.L[0].n.xx; })()`));
  ok('tetos: cheia, a vila não pede mais casa',E(`(()=>{ const p=${U}.K733.pop; ${U}.K733.pop=pop(); HC282.v={pub:200,need:50,wip:0,short:-150}; HC282.t=S.t; HC282.s=S; const r=!wants282().includes('casa'); ${U}.K733.pop=p; HC282.t=-9; return r; })()`));
  ok('painel mostra o rumo da vila',E(`/Rumo da vila/.test(growHTML285())&&/Próxima era/.test(growHTML285())`));
  ok('na Praça nada disso roda',E(`(()=>{ S.praca=3; const r=${U}.bairro733()===null; S.praca=0; return r; })()`));
});
