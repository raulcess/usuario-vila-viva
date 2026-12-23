const etapa=async(pg,k)=>{ await pg.evaluate(k=>{ const b=document.querySelector(`[data-step326="${k}"]`); if(b) b.click(); },k); await new Promise(r=>setTimeout(r,250)); }; // Parte 326: entrada em etapas
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:860}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-tips144','{"dt":1}'); });
 await pg.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')); await sleep(1800);
 // tela de chegada
 const o={}; o.entry=await pg.evaluate(()=>!document.getElementById('entry').hidden);
 const tab=await pg.$('[data-etab="nascer"]'); if(tab){ await tab.click(); await sleep(200); }
 await pg.click('[data-b164="hs:3"]'); await pg.click('[data-b164="hair:#8a3a1e"]'); await pg.click('[data-b164="skin:#7a4a2c"]'); await sleep(200);
 await pg.fill('#bornName','Raul'); await pg.fill('#bornSn','Cesar'); await pg.screenshot({path:'/tmp/s164entry.png'});
 await etapa(pg,'final'); await pg.click('[data-born="1"]'); await sleep(2500); await pg.evaluate(()=>{ const j=document.getElementById('jr71'); if(j) j.remove(); });
 o.me=await pg.evaluate(()=>{ const S=window.__vila.S, p=S.ents.find(e=>e.id===S.ctrl); return [p.name,p.sn,p.hs,p.hair,p.skin]; });
 o.tag=await pg.evaluate(()=>{ const U=window.__vila.u163, S=window.__vila.S, p=S.ents.find(e=>e.id===S.ctrl); const a=U.tagName164(p); return a; });
 await pg.click('#cfgBtn'); await sleep(250); await pg.click('#cfg86 [data-ab164="1"]'); await sleep(150); o.tagAb=await pg.evaluate(()=>{ const U=window.__vila.u163, S=window.__vila.S; return U.tagName164(S.ents.find(e=>e.id===S.ctrl)); }); await pg.keyboard.press('Escape');
 // falas
 o.lines=await pg.evaluate(()=>{ const U=window.__vila.u163, S=window.__vila.S; const ad=S.ents.filter(e=>e.id!==S.ctrl&&e.age>=18); const all=[]; for(let k=0;k<120;k++){ const e=ad[k%ad.length]; const l=U.npcLine163(e); if(l) all.push(l); } const uniq=new Set(all); return {n:all.length,uniq:uniq.size,sample:all.slice(0,8)}; });
 // conquistas
 o.ach=await pg.evaluate(()=>{ const A=window.__vila.u163.ACH(); return ['arvores','dias','baus','achados','dragoes'].map(k=>{ const x=A.find(a=>a[0]===k); return k+':'+x[2].join('/'); }); });
 await pg.keyboard.press('KeyC'); await sleep(300); await pg.click('[data-tab="conquistas"], .tab:has-text("Conquistas")').catch(()=>{}); await sleep(300);
 await pg.evaluate(()=>window.__vila.u163.sp165Give('valsa')); await sleep(200); await pg.keyboard.press('Escape'); await sleep(100); await pg.keyboard.press('KeyC'); await sleep(300); await pg.click('.tab:has-text("Conquistas")').catch(()=>{}); await sleep(300);
 o.sp=await pg.evaluate(()=>{ const t=document.getElementById('sheetBody').innerText; return [/Feitos especiais · 1\/9/.test(t),/Pé de valsa/.test(t)]; });
 await pg.screenshot({path:'/tmp/s165.png'});
 console.log(JSON.stringify(o,null,1),errs); await b.close(); })();
