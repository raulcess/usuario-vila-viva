// Parte 738: a Grande Ameaça da estação. Uso: node test/ameaca-738.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u738';
  E(`while(pop()<20) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.era=3; S.day=20; S.t=20.4; S.explored.fill(1); for(const k in LABEL) S.stock[k]=400; S.animals=[]; Date.now0=Date.now; window.__d=0; Date.now=()=>Date.now0()+window.__d;`);
  ok('chefes, bichos e materiais existem',E(`${U}.GA738.every(g=>BOSS[g.boss]&&MON[g.boss]&&g.m.every(k=>MON[k]))&&Object.values(${U}.PR738).every(p=>Object.keys(p.c).every(k=>LABEL[k]))`));
  ok('vila nova não recebe ameaça',E(`(()=>{ const e=S.era; S.era=0; ${U}.day738(); S.era=e; return S.ga738.ph==='paz'; })()`));
  ok('anuncia com três dias',E(`(()=>{ ${U}.day738(); return S.ga738.ph==='aviso'&&S.ga738.d===23; })()`),E(`JSON.stringify(S.ga738)`));
  ok('a vila se prepara sozinha até certo ponto',E(`(()=>{ for(let i=0;i<8;i++) ${U}.day738(); const q=Object.values(S.ga738.pr); return q.every(v=>v>=60&&v<100); })()`),E(`JSON.stringify(S.ga738.pr)`));
  ok('jogador completa e ganha pontos; passou de 100 não gasta',E(`(()=>{ const p=me(); for(let i=0;i<9;i++) ${U}.give738('bar',p,'b'); return S.ga738.pr.bar===100&&S.ga738.co[p.id]>0&&typeof ${U}.give738('bar',p,'b')==='string'; })()`));
  ok('painel em Eventos',E(`/Grande Ameaça/.test(evHTML199())&&/Barricadas/.test(evHTML199())`));
  ok('sem ninguém jogando, espera e depois passa ao largo sem punir',E(`(()=>{ const g=JSON.stringify(S.ga738); lobby=true; S.day=23; S.t=23.5; ${U}.tick738(); const a=S.ga738.ph; for(let i=0;i<3;i++){ S.day++; ${U}.day738(); } const r=S.ga738.res, st=blds().some(b=>b.st); lobby=false; S.ga738=JSON.parse(g); S.day=23; S.t=23.5; return a==='aviso'&&r==='passou'&&!st; })()`));
  ok('começa na hora, com frentes alcançáveis e mais fortes pela barricada',E(`(()=>{ ${U}.tick738(); const Q=S.ga738; return Q.ph==='luta'&&Q.fr.length>=1&&Q.fr.every(f=>walk(f.x,f.y)&&f.mx===200); })()`),E(`JSON.stringify(S.ga738)`));
  ok('no meio da luta o save guarda como aviso',E(`(()=>{ const d=snapshot(); return d.ga738.ph==='aviso'&&d.ga738.d===23; })()`));
  E(`window.__pop=pop(); __d+=41000; ${U}.tick738();`); ok('primeira onda',E(`S.ga738.w===1&&${U}.R().q.length>0`),E(`JSON.stringify(S.ga738)`));
  let seen=0; for(let i=0;i<30;i++){ E(`__d+=600; ${U}.tick738(); ${U}.hud738();`); step(.6); seen=Math.max(seen,E(`S.animals.filter(${U}.mine738).length`)); }
  ok('os bichos nascem e marcham para as frentes',seen>0&&E(`S.ga738.fr.some(f=>f.hp<f.mx)||S.animals.filter(${U}.mine738).some(a=>S.ga738.fr.some(f=>Math.hypot(a.x-f.x,a.y-f.y)<8))||S.ga738.w>1`),seen);
  ok('placar na tela',E(`!!document.getElementById('ga738')`));
  ok('reforçar conserta a frente',E(`(()=>{ const f=S.ga738.fr[0], p=me(); f.hp=50; p.x=f.x; p.y=f.y+1; const r=${U}.fix738(p); return r===null&&f.hp===68; })()`));
  ok('chefe muda de frente quando cai e a vitória vem no fim',E(`(()=>{ S.ga738.fr.forEach(f=>f.hp=f.mx); S.animals=S.animals.filter(a=>!${U}.mine738(a)); ${U}.boss738(); const n=S.ga738.bl; let c=0; for(let i=0;i<=n;i++){ const b=S.animals.find(a=>${U}.mine738(a)&&a.boss); if(!b) break; c++; monDie(b,me()); } return c===n+1&&!S.animals.some(a=>${U}.mine738(a)); })()`),E(`JSON.stringify(S.ga738)`));
  E(`${U}.tick738()`); ok('vitória registrada, ninguém morreu',E(`S.ga738.res==='venceu'&&S.ga738.win===1&&pop()>=__pop`));
  ok('prêmio uma vez só',E(`(()=>{ const p=me(), m=p.bag.moedas|0; p.ga738=0; ${U}.self738(); const a=p.bag.moedas; ${U}.self738(); return a>m&&p.bag.moedas===a; })()`));
  ok('derrota: até 3 consertos e ninguém se perde',E(`(()=>{ S.ga738.ph='paz'; ${U}.warn738('gelo'); S.day=S.ga738.d; ${U}.start738(); const n=pop(), k=blds().length; S.ga738.fr.forEach(f=>f.hp=0); ${U}.tick738(); return S.ga738.res==='perdeu'&&pop()===n&&blds().length===k&&blds().filter(b=>b.st).length<=3; })()`));
  ok('save estranho não quebra',E(`(()=>{ const o=${U}.clean738({k:'x',ph:'z',fr:[null,{}],co:{a:1},pr:null}); return o.k==='mare'&&o.ph==='paz'&&o.fr.length===2; })()`));
  ok('fica no save',E(`(()=>{ const r=JSON.stringify(snapshot()); return loadFrom(r)&&S.ga738.win===1&&S.ga738.lose===1; })()`));
});
