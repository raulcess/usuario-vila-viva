// Armazenamento remoto (simulado, mesmo protocolo REST do Upstash): salva, apaga o disco, reinicia e recupera.
const http=require('http'), fs=require('fs'), {spawn}=require('child_process'), WebSocket=require('ws');
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const store=new Map(); let calls=0, down=false;
const mock=http.createServer((req,res)=>{ let b=''; req.on('data',d=>b+=d); req.on('end',()=>{ calls++; if(down||req.headers.authorization!=='Bearer tok'){ res.writeHead(down?503:401); return res.end('{}'); }
  const a=JSON.parse(b); res.writeHead(200,{'content-type':'application/json'}); if(a[0]==='GET') return res.end(JSON.stringify({result:store.has(a[1])?store.get(a[1]):null})); if(a[0]==='SET'){ store.set(a[1],a[2]); return res.end('{"result":"OK"}'); } res.end('{"error":"cmd"}'); }); });
const start=(dir,port)=>spawn('node',['server.js'],{env:Object.assign({},process.env,{PORT:port,DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'http://localhost:3333',UPSTASH_REDIS_REST_TOKEN:'tok',REMOTE_SAVE_MS:'1500'}),stdio:'ignore'});
const client=(port,id)=>new Promise(res=>{ const w=new WebSocket(`ws://localhost:${port}/ws?sala=r&id=${id}`); w.on('open',()=>{}); w.on('message',m=>{ const d=JSON.parse(m); if(d.t==='welcome') res(w); }); });
const get=(w,path)=>new Promise(res=>{ w.once('message',m=>{ res(JSON.parse(m)); }); w.send(JSON.stringify({t:'dg',path,id:1})); });
(async()=>{ await new Promise(r=>mock.listen(3333,r)); const out={}; const D1='/tmp/vr1', D2='/tmp/vr2'; fs.rmSync(D1,{recursive:true,force:true}); fs.rmSync(D2,{recursive:true,force:true});
  let s=start(D1,3401); await sleep(1200); let w=await client(3401,'a1'); w.send(JSON.stringify({t:'ds',path:'world/state',data:{seed:42,dia:7}})); await sleep(3500);
  out.remoteHas=[...store.keys()]; w.close(); s.kill('SIGTERM'); await sleep(800);
  // disco novo (como no Render grátis): recupera do remoto
  s=start(D2,3402); await sleep(1200); w=await client(3402,'a2'); const r=await get(w,'world/state'); out.recovered=r; w.close();
  // remoto fora do ar: servidor não cai, guarda no disco e volta a tentar
  down=true; w=await client(3402,'a3'); w.send(JSON.stringify({t:'ds',path:'world/x',data:{n:1}})); await sleep(3500); out.aliveWhileDown=(await new Promise(r=>http.get('http://localhost:3402/health',x=>r(x.statusCode)))); down=false; await sleep(4500); out.retried=store.has('vila:r:world_x'); w.close(); s.kill();
  console.log(JSON.stringify(out)); const ok=out.remoteHas.includes('vila:r:world_state')&&out.recovered.exists&&out.recovered.data.seed===42&&out.aliveWhileDown===200&&out.retried; console.log(ok?'OK remote64':'FALHOU remote64'); mock.close(); process.exit(0); })();
