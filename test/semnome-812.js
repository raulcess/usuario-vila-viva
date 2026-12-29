// Parte 812: O Sem-Nome. Uso: node test/semnome-812.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), R='window.__vila.u807.REG807.sem_nome', V='window.__vila.u812';
  E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; CAD.pf817=null; if(DG) DG=null; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; 0`);
  ok('ele não está no Abismo antes do Titã cair',J(`!DG.mon.some(m=>m.kind==='sem_nome'&&!m.w816)`));
  const t=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='tita_coracao'&&m.boss); if(!m) return 'sem titã'; const r=${V}.rise(m.x,m.y); return r?{boss:r.boss,zz:r.zz807}:null; })()`);
  ok('quando o Titã cai ele aparece acordado',t&&t.boss&&!t.zz,t);
  const f=J(`(()=>{ const p=me(); const id=Object.keys(ITEMS).find(k=>ITEMS[k].boss&&ITEMS[k].slot==='amuleto'&&ITEMS[k].b&&ITEMS[k].b.def); p.equip=p.equip||{}; p.equip.amuleto=id; if(!p.items.includes(id)) p.items.push(id); const d0=bonus(p,'def'); const m=DG.mon.find(m=>m.kind==='sem_nome'&&!m.w816); ${R}.go(m,'esquecer'); const d1=bonus(p,'def'); DG.fg812=0; const d2=bonus(p,'def'); return {d0,d1,d2,id}; })()`);
  ok('o esquecimento tira o bônus das peças de chefe por um tempo',f.d1<f.d0&&f.d2===f.d0,f);
  const c=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='sem_nome'&&!m.w816); DG.tel152=[]; const a=${R}.go(m,'corte'), n=DG.tel152.length; DG.tel152=[]; m.s807=null; const s=${R}.go(m,'sombras'), k=DG.mon.filter(o=>o.own807===m.id).length; DG.tel152=[]; m.s807=null; const e=${R}.go(m,'eclipse'); return {a,n,s,k,e,safe:!!(m.s807&&m.s807.safe)}; })()`);
  ok('corte em X, sombras dos Primeiros e eclipse com casa segura',c.a&&c.n>=5&&c.s&&c.k>=1&&c.e&&c.safe,c);
  const h=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='sem_nome'&&!m.w816); m.s807=null; const A=window.__vila.u783, a0=A.all783; A.all783=()=>true; m.hp=Math.floor(m.max*.6); window.__vila.u807.phase807(m); const r={ph:m.ph807,hes:m.hs812>performance.now(),mul:${R}.mul({a:m,cat:'espada'})}; A.all783=()=>false; m.hp=Math.floor(m.max*.3); m.hs812=0; window.__vila.u807.phase807(m); r.ph2=m.ph807; r.hes2=m.hs812>performance.now(); A.all783=a0; return r; })()`);
  ok('três fases; quem leu as sete pedras faz ele hesitar',h.ph===1&&h.hes&&h.mul===1.6&&h.ph2===2&&!h.hes2,h);
  const k=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='sem_nome'&&!m.w816); m.hp=0; dgKill(m,me()); const again=${V}.rise(DG.px,DG.py); return CAD.hb807.sem_nome===S.day&&!again; })()`);
  ok('vencido não volta no mesmo dia',k);
});
