const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const errs=[];const o={};
const p=await (await b.newContext({viewport:{width:1100,height:760}})).newPage(); p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('vila-viva-tut','1');localStorage.setItem('vila-tips144','{"dt":1,"obra":1,"oficina":1,"troca":1,"cais":1,"noite":1}');});
await p.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')+''); await sleep(1500); await p.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(1200);
// caverna: achar uma de nível >=2
o.cave=await p.evaluate(()=>{ const v=window.__vila,S=v.S,O=v.u152.O,me=S.ents.find(e=>e.id===S.ctrl); const W=Math.round(Math.sqrt(S.obj.length)); let best=null; for(let i=0;i<S.obj.length;i++){ if(S.obj[i]!==O.CAVE) continue; const ci=v.caveInfo(i%W,(i/W)|0); if(!best||ci.t>best.ci.t) best={x:i%W,y:(i/W)|0,ci}; } if(!best) return null; me.hp=undefined; v.dgEnter(me,best.x,best.y); v.dgFloor(best.ci.floors); const D=v.u152.DG(); const objs={}; D.obj.forEach(q=>objs[q.k]=(objs[q.k]||0)+1); return {t:best.ci.t,floors:best.ci.floors,boss:D.boss,objs,pat:v.u152.PAT152[D.boss]}; });
// fonte/altar em vários andares
o.especiais=await p.evaluate(()=>{ const v=window.__vila,D0=v.u152.DG(); let f=0,a=0; for(let k=1;k<=D0.ci.floors;k++){ v.dgFloor(k); const D=v.u152.DG(); D.obj.forEach(q=>{ if(q.k==='fonte') f++; if(q.k==='altar') a++; }); } v.dgFloor(D0.ci.floors); return {fonte:f,altar:a}; });
// golpe do chefe
o.golpe=await p.evaluate(async()=>{ const v=window.__vila,S=v.S,me=S.ents.find(e=>e.id===S.ctrl),D=v.u152.DG(); const m=D.mon.find(x=>x.boss); if(!m) return 'sem chefe'; me.hp=undefined; const hp0=v.hpOf?v.hpOf(me):null; m.sp152=0; D.px=m.x+1; D.py=m.y; D.fx=D.px; D.fy=D.py; v.u152.boss152(m,me,.016); const tel=(D.tel152||[]).length, extra=D.mon.filter(x=>x.sum152).length, slow=D.slow152||0, poi=!!D.poi152;
  for(let i=0;i<120;i++) v.u152.dg152Tick(me,.016); return {tel,extra,slow,poi,dgStill:!!v.u152.DG(),hpAfter:me.hp}; });
await p.screenshot({path:'/tmp/s152cave.png'});
// baú do chefe
o.bau=await p.evaluate(()=>{ const v=window.__vila,S=v.S,me=S.ents.find(e=>e.id===S.ctrl),D=v.u152.DG(); if(!D) return 'fora'; const m=D.mon.find(x=>x.boss); if(!m) return 'sem chefe'; const adj=[[1,0],[-1,0],[0,1],[0,-1]].find(([dx,dy])=>{ const x=m.x+dx,y=m.y+dy; return D.t[y*D.w+x]&&!D.mon.some(o=>o.x===x&&o.y===y); }); D.px=m.x+adj[0]; D.py=m.y+adj[1]; D.fx=D.px; D.fy=D.py; D.moveP=1; D.face=[-adj[0],-adj[1]]; m.hp=0.01; v.dgAction(me); return D.mon.includes(m)?'vivo':'morto'; });
await p.evaluate(()=>window.__vila.dgExit()); await sleep(500);
// ilhas
o.ilhas=await p.evaluate(()=>{ const v=window.__vila,S=v.S; v.u152.sec152Init(); return (S.isec152||[]).map(q=>q&&q.tp+'@'+q.x+','+q.y); });
o.acts=await p.evaluate(()=>{ const v=window.__vila,S=v.S,me=S.ents.find(e=>e.id===S.ctrl),out={}; me.bag.madeira=20; me.bag.barras=3; (S.isec152||[]).forEach((q,i)=>{ const t=v.u152.sec152At(q.x,q.y); if(!t){ out[q.tp]='sem alvo'; return; } const m0=me.bag.moedas|0,f0=me.bag.frutas|0; v.u152.sec152Act(me,t); out[q.tp]={moedas:(me.bag.moedas|0)-m0,frutas:(me.bag.frutas|0)-f0}; }); out.farol=S.farol152; out.tes=S.tes152; if(S.tes152){ const t=v.u152.sec152At(S.tes152.x,S.tes152.y); const m0=me.bag.moedas|0; if(t) v.u152.sec152Act(me,t); out.tesouro=(me.bag.moedas|0)-m0; out.tesBy=S.tes152.by; } return out; });
// clima
o.clima=await p.evaluate(()=>{ const v=window.__vila,S=v.S; S.weather='tempestade'; let n=0; const e0=S.ents.filter(e=>e.id!==S.ctrl); e0.forEach(e=>{ if(v.u152.wx152Npc(e)) n++; }); return {abrigou:n,de:e0.length}; });
await p.evaluate(()=>{ const S=window.__vila.S; const isl=S.isle132&&S.isle132[0]; const me=S.ents.find(e=>e.id===S.ctrl); if(S.isec152&&S.isec152[1]){ me.x=S.isec152[1].x-1; me.y=S.isec152[1].y; me.fx=me.x; me.fy=me.y; } S.t=Math.floor(S.t)+16/24; }); await sleep(1500); await p.screenshot({path:'/tmp/s152ilha.png'});
console.log(JSON.stringify(o,null,1),'ERROS',JSON.stringify(errs)); await b.close(); })();
