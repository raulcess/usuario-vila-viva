// Parte 736: grandes construções em cinco etapas. Uso: node test/grandes-736.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u736';
  ok('parte carregada',E(`!!${U}`));
  ok('materiais existem e a conta por etapa é paga com o que a vila tem',E(`Object.values(${U}.GW736).every(g=>Object.keys(g.c).every(k=>LABEL[k]&&VALUE[k]>0))`),E(`JSON.stringify(Object.values(${U}.GW736).map(g=>Object.keys(g.c).filter(k=>!LABEL[k]||!(VALUE[k]>0))))`));
  ok('vila pequena ainda não pode',E(`typeof ${U}.start736('gw_teatro','')==='string'&&!S.gw736`)||E(`!(S.gw736&&S.gw736.c)`));
  E(`while(pop()<42) spawnVillager(pickProf(),S.center.x,S.center.y+2); S.era=6; S.day=45; S.t=45.4; S.explored.fill(1); S.animals=[]; DZ62.length=0; for(const k in S.stock) S.stock[k]=900; S.stock.moedas=3000; FL282.t=-9; { const c=S.center; for(let y=c.y+8;y<c.y+18;y++) for(let x=c.x-8;x<c.x+8;x++){ if(!inb(x,y)||bldAt(x,y)) continue; const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; } } window.__r=${U}.start736('gw_teatro','Ana'); window.__c=S.gw736.c; window.__b=__c&&S.blds[__c.id];`);
  ok('começa e paga a primeira etapa',E(`__r===null&&!!__b&&!__b.done&&__c.p===1&&S.stock.moedas===2750&&S.stock.pedra===850`),E(`JSON.stringify([__r,__c,S.stock.moedas,S.stock.pedra])`));
  ok('só uma por vez',E(`typeof ${U}.start736('gw_catedral','')==='string'`));
  ok('a obra para no fim da etapa paga',E(`(()=>{ for(let i=0;i<100;i++) workBld(__b,3); return Math.abs(__b.prog-40)<.01&&!workable(__b)&&!__b.done; })()`),E(`__b.prog`));
  ok('sem material, só espera',E(`(()=>{ S.stock.marmore=0; S.stock.moedas=100; ${U}.day736(); const a=__c.p; S.stock.marmore=900; S.stock.moedas=9000; return a===1&&!!S.blds[__b.id]; })()`));
  ok('um dia por etapa até ficar pronta, e a vila faz festa',E(`(()=>{ let d=0; while(!__b.done&&d<12){ S.day++; S.t++; ${U}.day736(); for(let i=0;i<60;i++) workBld(__b,3); d++; } return __b.done&&d===4&&S.gw736.c===null&&partyOn(); })()`),E(`JSON.stringify([__b.prog,__b.done,S.gw736])`));
  ok('pronta, alegra e rende',E(`(()=>{ computeJoy(); const a=S.joyF.some(f=>f[1]==='Teatro da Vila'); const m=S.stock.moedas; S.gw736.d=S.day; ${U}.day736(); return a&&S.stock.moedas===m+25; })()`));
  ok('não quebra',E(`(()=>{ dmgBld(__b,2,'teste'); return __b.done&&!__b.st; })()`));
  ok('aqueduto dá água às casas em volta',E(`(()=>{ const n=sources563().length, b=addBld('gw_aqueduto',2,2,true,'vila',true); const r=sources563().length===n+1; removeBldLocal(b.id); return r; })()`));
  ok('dá para escolher a próxima, e ela começa sozinha',E(`(()=>{ ${U}.pick736('gw_observatorio'); S.day+=8; S.t+=8; const Q=S.gw736; ${U}.day736(); return Q.c?Q.c.t==='gw_observatorio':Q.no===S.day; })()`),E(`JSON.stringify(S.gw736)`));
  ok('teto de moradores: cheia, não abre vaga',E(`(()=>{ const k=window.__vila.u733.K733.pop; window.__vila.u733.K733.pop=pop(); const r=cap()<=pop(); window.__vila.u733.K733.pop=k; return r; })()`));
  ok('acha terreno mesmo sem margem em volta, com passagem em cima e embaixo',E(`(()=>{ const s=${U}.site736(5,3); return !!s&&[0,1,2,3,4].every(a=>walk(s.x+a,s.y+3)); })()`));
  ok('fica no save com a etapa certa',E(`(()=>{ const a=JSON.stringify(S.gw736), r=JSON.stringify(snapshot()); return loadFrom(r)&&JSON.stringify(S.gw736)===a&&blds().some(b=>b.type==='gw_teatro'&&b.done); })()`));
  ok('save estranho não quebra',E(`(()=>{ const o=${U}.clean736({c:{t:'zz'},nx:'<b>',d:'x'}); return o.c===null&&o.nx===''&&o.d===-99; })()`));
  ok('aparece no Governo',E(`/Grandes construções/.test(governoHTML(me(),true))`));
});
