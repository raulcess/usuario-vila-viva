const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const PORT=3790; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/t'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>localStorage.setItem('vila-viva-tut','1'); const errs=[];
 const H=await (await b.newContext()).newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); await H.addInitScript(init); await H.goto('http://localhost:'+PORT+'/?visitante=1&sala=t1001'); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext()).newPage(); G.on('pageerror',e=>errs.push('G '+e.message)); await G.addInitScript(init); await G.goto('http://localhost:'+PORT+'/?visitante=1&sala=t1001'); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 const out={}; out.g=await G.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.madeira=10; const dirs=[[0,1],[1,0],[0,-1],[-1,0]]; for(const f of dirs){ p.face=f; const x=p.x+f[0], y=p.y+f[1]; if(!(S.signs100||[]).length){ V.signAsk100(p,'Recado do Beto'); if((S.signs100||[]).length) break; } } return JSON.stringify(S.signs100); });
 await sleep(4000); out.host=await H.evaluate(()=>JSON.stringify((window.__vila.S.signs100||[]).map(s=>[s.t,s.bn]))); out.guestAfter=await G.evaluate(()=>(window.__vila.S.signs100||[]).length);
 // anfitrião (moderador) tira a placa do convidado
 out.hostDel=await H.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),s=(S.signs100||[])[0]; return s?V.signDel100(p,s.x,s.y):false; }); await sleep(4000); out.guestAfterDel=await G.evaluate(()=>(window.__vila.S.signs100||[]).length);
 console.log(JSON.stringify(out)); console.log('erros',JSON.stringify(errs)); await b.close(); srv.kill(); process.exit(0); })();
