const {chromium,devices}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:412,height:860},hasTouch:true,isMobile:false}); const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-tips144','{"dt":1}'); localStorage.setItem('vila-viva-prefs',JSON.stringify({hb160:[{t:'f',k:'pao'},{t:'f',k:'agua'}]})); });
 await pg.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')); await sleep(1500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2500);
 await pg.evaluate(()=>{ const j=document.getElementById('jr71'); if(j) j.remove(); const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.pao=3; p.bag.agua=2; }); await sleep(800);
 const r=await pg.evaluate(()=>['hb160','mm160','run160'].map(id=>{ const e=document.getElementById(id); if(!e) return id+':none'; const r=e.getBoundingClientRect(); return id+':'+(e.hidden?'hidden':[r.left|0,r.top|0,r.width|0,r.height|0].join(',')); }));
 await pg.screenshot({path:'/tmp/s160mob.png'}); console.log(r,errs); await b.close(); })();
