// mede custo de CPU do jogo num cenário pesado (local, file://): noite, 25 monstros perto, Lua desligada
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const FILE=process.argv[2]||'/home/claude/vila/vila-viva.html';
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file://'+FILE); await sleep(3000);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'})); await sleep(2000); await pg.keyboard.press('Shift');
 await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.hp=999; const ks=['urso','javali','morcego','esqueleto','lobo']; for(let i=0;i<25;i++){ const a=V.mkAnimal(ks[i%ks.length],p.x+((i*7)%15)-7,p.y+((i*5)%13)-6); a.hx=a.x; a.hy=a.y; S.animals.push(a); } });
 const cdp=await pg.context().newCDPSession(pg); await cdp.send('Performance.enable');
 const m0=(await cdp.send('Performance.getMetrics')).metrics; await pg.evaluate(()=>{ window.__lt=0; window.__ltn=0; try{ new PerformanceObserver(l=>{ l.getEntries().forEach(e=>{ window.__lt+=e.duration; window.__ltn++; }); }).observe({entryTypes:['longtask']}); }catch(e){} window.__fr=0; const f=()=>{ window.__fr++; requestAnimationFrame(f); }; requestAnimationFrame(f); });
 await sleep(20000);
 const m1=(await cdp.send('Performance.getMetrics')).metrics; const g=(m,n)=>(m.find(x=>x.name===n)||{}).value||0;
 const r=await pg.evaluate(()=>({fr:window.__fr,lt:Math.round(window.__lt),ltn:window.__ltn}));
 console.log(JSON.stringify({script_ms_por_s:Math.round((g(m1,'ScriptDuration')-g(m0,'ScriptDuration'))*1000/20),task_ms_por_s:Math.round((g(m1,'TaskDuration')-g(m0,'TaskDuration'))*1000/20),layout_ms_por_s:Math.round((g(m1,'LayoutDuration')-g(m0,'LayoutDuration'))*1000/20),recalc_ms_por_s:Math.round((g(m1,'RecalcStyleDuration')-g(m0,'RecalcStyleDuration'))*1000/20),fps:Math.round(r.fr/20),longtasks:r.ltn,longtask_ms:r.lt,errs:errs.length}));
 await b.close(); })();
