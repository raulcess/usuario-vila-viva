// Mede o anfitrião com 4 convidados (servidor local). Uso: node host266.js [arquivo]
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const fs=require('fs');
(async()=>{ const PORT=3790, DD='/tmp/th'+Date.now(); fs.mkdirSync(DD+'/pub',{recursive:true});
 const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:DD,GAME_FILE:process.argv[2]||'/home/claude/vila/vila-viva.html'}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const P=[]; const errs=[];
 for(let i=0;i<5;i++){ const pg=await (await b.newContext({viewport:{width:900,height:560}})).newPage(); pg.on('pageerror',e=>errs.push(e.message));
  await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); window.__iv=[]; const si=window.setInterval; window.setInterval=function(fn,ms,...a){ const rec={ms,t:0,src:String(fn).slice(0,70)}; window.__iv.push(rec); return si(function(){ const t=performance.now(); try{ return fn.apply(this,arguments);} finally{ rec.t+=performance.now()-t; } },ms,...a); }; });
  await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=h266`); await sleep(i?4500:3500);
  await pg.evaluate(i=>window.__vila.born({name:'R'+i,sn:'Lima',fem:i%2==1,hair:'#222',skin:'#c68642',prof:['lenhador','mineiro','cacador','chef','guarda'][i]}),i); await sleep(2000); P.push(pg); }
 // convidados andam
 for(const p of P.slice(1)) p.evaluate(()=>{ setInterval(()=>{ try{ const V=window.__vila,S=V.S,e=S.ents.find(x=>x.id===S.ctrl); if(e){ e.tx=e.x+(Math.random()*10-5)|0; e.ty=e.y+(Math.random()*10-5)|0; } }catch(_){} },1500); });
 const H=P[0]; console.log('papel',await H.evaluate(()=>window.__vila.role));
 const cdp=await H.context().newCDPSession(H); await cdp.send('Performance.enable');
 const m=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
 await H.evaluate(()=>window.__iv.forEach(r=>r.t=0)); const a=await m(); const T=15; await sleep(T*1000); const z=await m();
 const iv=await H.evaluate(T=>({tot:Math.round(window.__iv.reduce((s,r)=>s+r.t,0)/T*10)/10,top:window.__iv.slice().sort((x,y)=>y.t-x.t).slice(0,8).map(r=>[r.ms,Math.round(r.t/T*10)/10,r.src])}),T);
 console.log(JSON.stringify({script_ms_s:Math.round((z.ScriptDuration-a.ScriptDuration)*1000/T),task_ms_s:Math.round((z.TaskDuration-a.TaskDuration)*1000/T),intervals_ms_s:iv.tot,ivTop:iv.top,errs:errs.length}));
 // perfil JS do anfitrião
 await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval',{interval:250}); await cdp.send('Profiler.start'); await sleep(8000); const {profile}=await cdp.send('Profiler.stop');
 const by=new Map(profile.nodes.map(n=>[n.id,n])); const self=new Map(); profile.samples.forEach((id,i)=>{ const n=by.get(id); const k=(n.callFrame.functionName||'(anon)')+':'+n.callFrame.lineNumber; self.set(k,(self.get(k)||0)+(profile.timeDeltas[i]||0)); });
 console.log(JSON.stringify([...self.entries()].filter(([k])=>!/^\((program|idle|garbage)/.test(k)).sort((x,y)=>y[1]-x[1]).slice(0,20).map(([k,v])=>[k,Math.round(v/8000)+'ms/s'])));
 await b.close(); srv.kill(); process.exit(0); })();
