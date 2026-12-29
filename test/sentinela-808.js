// Parte 808: a Sentinela Primeira. Uso: node test/sentinela-808.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), R='window.__vila.u807.REG807.sentinela_primeira';
  ok('fora do hardcore ela não aparece',J(`(()=>{ CAD.ab774={w:1,d:1}; CAD.hb807={}; down774(me()); const r=!DG.mon.some(m=>m.kind==='sentinela_primeira'); dgExit(); return r; })()`));
  E(`CAD.ab774={w:1,d:1}; CAD.hc807=null; CAD.hb807={}; CAD.w816=null; CAD.pf817=null; if(DG) DG=null; window.__vila.u807.HC807.want=1; down774(me()); window.__vila.u807.HC807.want=0; 0`);
  const a=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='sentinela_primeira'); if(!m) return null; const os=DG.ab761.C[1]; return {zz:m.zz807,boss:m.boss,d:Math.hypot(m.x-os.x,m.y-os.y),w:!!BOSS.sentinela_primeira,it:!!ITEMS.lanca_primeira}; })()`);
  ok('no hardcore ela dorme no Bosque de Ossos',a&&a.zz&&!a.boss&&a.d<=12&&a.w&&a.it,a);
  const w=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='sentinela_primeira'); const s=DIRS.map(([x,y])=>[m.x+x,m.y+y]).find(([x,y])=>dgWalk(x,y)&&!dgMonAt(x,y)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; return 1; })()`);
  step(.3); ok('acorda quando alguém chega perto',J(`(()=>{ const m=DG.mon.find(m=>m.kind==='sentinela_primeira'); return m.boss&&!m.zz807; })()`));
  const g=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='sentinela_primeira'), Rr=${R}; Rr.tick(m,.1); const a=[Rr.mul({a:m,cat:'espada'}),Rr.mul({a:m,cat:'martelo'})]; for(let i=1;i<=3;i++){ m.rip463=1000+i; Rr.tick(m,.1); } a.push(m.gd808,Rr.mul({a:m,cat:'espada'})); return a; })()`);
  ok('o escudo segura metade (martelo passa mais) e três aparadas quebram a guarda',g[0]===.5&&g[1]===.8&&g[2]===0&&g[3]===1.6,g);
  const k=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='sentinela_primeira'), Rr=${R}; DG.tel152=[]; const l=Rr.go(m,'lancas'), n=DG.tel152.length; DG.tel152=[]; m.s807=null; const c=Rr.go(m,'chamado'), s=DG.mon.filter(o=>o.own807===m.id).length; return {l,n,c,s}; })()`);
  ok('muralha de lanças e chamado das Guardas',k.l&&k.n>=3&&k.c&&k.s>=1,k);
  const p=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='sentinela_primeira'); m.hp=Math.floor(m.max*.39); window.__vila.u807.phase807(m); return {ph:m.ph807,mul:${R}.mul({a:m,cat:'espada'}),sig:${R}.sig(m)}; })()`);
  ok('com 40% larga o escudo e passa a investir',p.ph===1&&p.mul===1&&p.sig.includes('investida'),p);
  const d=J(`(()=>{ const m=DG.mon.find(m=>m.kind==='sentinela_primeira'); const bd=((CAD.cav||{}).abismo||{}).bossDay; m.hp=0; dgKill(m,me()); return {day:CAD.hb807.sentinela_primeira===S.day,sum:DG.mon.some(o=>o.own807===m.id),bd:((CAD.cav||{}).abismo||{}).bossDay===bd,again:(()=>{ const F=dgGen(DG.ci,1); return F.mon.some(o=>o.kind==='sentinela_primeira'); })()}; })()`);
  ok('vencida: fica para amanhã, leva as Guardas e não mexe no dia do Titã',d.day&&!d.sum&&d.bd&&!d.again,d);
});
