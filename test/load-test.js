// Carga: N clientes simulados entram na mesma sala, se movem e chateiam; mede banda e fps.
const {chromium}=require('playwright'); const N=+process.env.N||10; const URL_=process.env.URL||'http://localhost:3111/?visitante=1&sala=carga'+Date.now(); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const errs=[], pages=[];
  for(let i=0;i<N;i++){ const c=await b.newContext({viewport:{width:480,height:320}}); const p=await c.newPage(); p.on('pageerror',e=>errs.push(i+': '+e.message)); await p.addInitScript(()=>{localStorage.setItem('vila-viva-tut','1');}); await p.goto(URL_); pages.push(p); await sleep(6000);
    await p.evaluate(i=>window.__vila.born({name:'J'+i,fem:i%2===0,hair:'#222',skin:'#c68642',prof:['lenhador','cacador','pescador','mineiro'][i%4]}),i); }
  await sleep(4000);
  const s0=await (await fetch(URL_.replace(/\/\?.*/,'/api/status'))).json();
  // todos andam por 20 s
  const keys=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'];
  for(let t=0;t<20;t++){ await Promise.all(pages.map((p,i)=>p.keyboard.press(keys[(t+i)%4]).catch(()=>{}))); if(t%5===0) await pages[t%N].evaluate(()=>window.__vila.chat('oi')); await sleep(1000); }
  const s1=await (await fetch(URL_.replace(/\/\?.*/,'/api/status'))).json();
  const roles=await Promise.all(pages.map(p=>p.evaluate(()=>window.__vila.role)));
  const remote=await pages[0].evaluate(()=>window.__vila.remote.length);
  const ents=await Promise.all(pages.map(p=>p.evaluate(()=>window.__vila.S.ents.length)));
  const kbps=((s1.stat.out-s0.stat.out)/20/1024).toFixed(0), inKb=((s1.stat.inn-s0.stat.inn)/20/1024).toFixed(0);
  console.log(JSON.stringify({N,roles:roles.join(','),hostSees:remote,ents:[...new Set(ents)],serverOutKBps:kbps,serverInKBps:inKb,perClientKBps:(kbps/N).toFixed(1),errs:errs.length,errsSample:errs.slice(0,3)}));
  await b.close(); process.exit(0); })();
