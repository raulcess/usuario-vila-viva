// Parte 752: leis novas e pedidos do povo. Uso: node test/leis-752.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u752', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`while(pop()<30) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.era=5; S.day=40; for(const k in LABEL) S.stock[k]=500; S.stock.moedas=2000; S.party=null; 0`);
  ok('cada caminho tem quatro leis, com material que existe',J(`Object.values(CM740).every(c=>Object.keys(c.l).length===4&&Object.values(c.l).every(l=>Object.keys(l.c).every(k=>LABEL[k]||k==='moedas')))`));
  const set=k=>E(`S.cm740={k:'${k}',ph:'',v:{},u:0,d:S.day,l:{},f:S.day+99,nv:0}; S.lw752=null; 0`);
  set('reino'); ok('as leis novas aparecem no Governo',J(`/Imposto da coroa/.test(governoHTML(me(),true))&&/Cavaleiros/.test(governoHTML(me(),true))`));
  E(`law740('imposto'); 0`); ok('imposto rende ao cofre e tira alegria',J(`(()=>{ const a=S.stock.moedas; day740(); let j=0; joy53((n,t)=>{ if(/Imposto/.test(t)) j+=n; }); return S.stock.moedas-a>=Math.floor(pop()/2)&&j===-4; })()`));
  E(`law740('cavaleiros'); 0`); ok('cavaleiros deixam as frentes mais fortes',J(`(()=>{ S.ga738=null; warn738('mare'); const L=fronts738(); return L.length>0&&L.every(f=>f.mx>=Math.round(100*1.2)); })()`));
  set('republica'); E(`law740('saude'); law740('imprensa'); 0`);
  ok('saúde pública cura um doente por dia',J(`(()=>{ const e=folk737()[0]; e.sick=S.day+3; day740(); return !e.sick; })()`));
  ok('jornal deixa as histórias mais frequentes',J(`K737.gap===1`)); E(`S.cm740.l={}; day740(); 0`); ok('sem o jornal volta ao normal',J(`K737.gap===2`));
  set('porto'); E(`law740('marinha'); 0`); ok('marinha só ajuda contra ameaça da água',J(`(()=>{ S.ga738=null; warn738('mare'); const a=fronts738()[0].mx; S.ga738=null; warn738('serra'); const b=fronts738()[0].mx; return a>b; })()`));
  set('mata'); E(`law740('guardioes'); law740('colheita'); 0`);
  ok('guardiões enfraquecem os bichos da mata',J(`(()=>{ S.ga738=null; warn738('mata'); S.ga738.fr=fronts738(); S.ga738.ph='luta'; const a=put738('aranha',0); const hp=a&&a.hp; S.animals=S.animals.filter(x=>x!==a); return !!a&&hp<=Math.round(MON.aranha.hp*.8)+1; })()`));
  ok('mutirão traz trigo',J(`(()=>{ const a=S.stock.trigo; day740(); return S.stock.trigo-a===8; })()`));
  // pedido do povo
  set('reino'); const p=J(`(()=>{ const P=${V}.ask752(); return P&&{k:P.k,n:P.n,h:/Pedido do povo/.test(governoHTML(me(),true))}; })()`);
  ok('um morador pede uma lei e aparece no Governo',!!p&&p.h,p);
  ok('atender liga a lei e alegra',J(`(()=>{ const k=S.lw752.p.k; const e=${V}.answer752(me()); let j=0; joy53((n,t)=>{ if(/Lei pedida/.test(t)) j+=n; }); return e===null&&!!S.cm740.l[k]&&j===3&&!S.lw752.p; })()`));
  ok('sem resposta, desanima um pouco',J(`(()=>{ S.lw752.nx=0; S.cm740.l={}; ${V}.ask752(); S.day+=5; ${V}.day752(); let j=0; joy53((n,t)=>{ if(/esquecido/.test(t)) j+=n; }); return j===-2&&!S.lw752.p; })()`));
  ok('convidado com permissão atende pelo pedido',J(`(()=>{ S.lw752.p=null; S.lw752.nx=0; ${V}.ask752(); const g=S.ents.find(e=>e.id!==S.ctrl&&!PROF[e.prof].child); S.mayor=g.id; const k=S.lw752.p.k; reqApply(['lw752','a'],g.id); return !!S.cm740.l[k]; })()`));
  ok('salva e carrega',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); const c=${V}.clean752(d.lw752); const l=window.__vila.u740.clean740(d.cm740); return !!c&&Object.keys(l.l).length>=1; })()`));
});
