// Backup diário do mundo no Redis (simulado): cria, lista, restaura e recusa sem chave ou com sala ocupada.
const http=require('http'), fs=require('fs'), {spawn}=require('child_process'), WebSocket=require('ws');
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const store=new Map();
const mock=http.createServer((req,res)=>{ let b=''; req.on('data',d=>b+=d); req.on('end',()=>{ if(req.headers.authorization!=='Bearer tok'){ res.writeHead(401); return res.end('{}'); }
  const a=JSON.parse(b); res.writeHead(200,{'content-type':'application/json'}); if(a[0]==='GET') return res.end(JSON.stringify({result:store.has(a[1])?store.get(a[1]):null})); if(a[0]==='SET'){ store.set(a[1],a[2]); return res.end('{"result":"OK"}'); } if(a[0]==='DEL'){ store.delete(a[1]); return res.end('{"result":1}'); } res.end('{"error":"cmd"}'); }); });
const KEY='segredo-teste';
const start=(dir,port)=>spawn('node',['server.js'],{env:Object.assign({},process.env,{PORT:port,DATA_DIR:dir,ADMIN_KEY:KEY,UPSTASH_REDIS_REST_URL:'http://localhost:3334',UPSTASH_REDIS_REST_TOKEN:'tok',REMOTE_SAVE_MS:'1200'}),stdio:'ignore'});
const client=(port,id)=>new Promise(res=>{ const w=new WebSocket(`ws://localhost:${port}/ws?sala=b&id=${id}`); w.on('message',m=>{ if(JSON.parse(m).t==='welcome') res(w); }); });
const call=(port,method,path,body,key)=>new Promise(res=>{ const rq=http.request({port,path,method,headers:Object.assign({'content-type':'application/json'},key?{'x-admin-key':key}:{})},r=>{ let t=''; r.on('data',d=>t+=d); r.on('end',()=>{ let j=null; try{ j=JSON.parse(t); }catch(e){} res({code:r.statusCode,j}); }); }); rq.end(body?JSON.stringify(body):undefined); });
(async()=>{ await new Promise(r=>mock.listen(3334,r)); const out={}; const D='/tmp/vb1'; fs.rmSync(D,{recursive:true,force:true});
  const s=start(D,3403); await sleep(1300); let w=await client(3403,'a1');
  w.send(JSON.stringify({t:'ds',path:'world/state',data:{name:'T',day:5,ents:[{id:1,name:'Ana'}]}})); w.send(JSON.stringify({t:'ds',path:'world/tiles',data:{t:[1,2,3]}})); await sleep(3500);
  out.idxKey=store.has('vila:b:bak_idx'); out.bakState=[...store.keys()].filter(k=>k.includes(':bak:')&&k.endsWith('world_state')).length;
  out.semChave=(await call(3403,'GET','/api/admin/backups')).code; out.chaveErrada=(await call(3403,'GET','/api/admin/backups',null,'x')).code;
  const lst=await call(3403,'GET','/api/admin/backups',null,KEY); out.lista=lst.code===200&&lst.j.backups.b&&lst.j.backups.b.length===1; const dia=lst.j.backups.b[0].dia;
  // muda o mundo, tenta restaurar com sala ocupada (deve recusar), depois sai e restaura
  w.send(JSON.stringify({t:'ds',path:'world/state',data:{name:'T',day:99,ents:[{id:1,name:'Ana'}]}})); await sleep(2500);
  out.ocupada=(await call(3403,'POST','/api/admin/restaurar',{sala:'b',dia},KEY)).code; w.close(); await sleep(800);
  out.restaurar=(await call(3403,'POST','/api/admin/restaurar',{sala:'b',dia},KEY)).code;
  w=await client(3403,'a2'); const r=await new Promise(res=>{ w.once('message',m=>res(JSON.parse(m))); w.send(JSON.stringify({t:'dg',path:'world/state',id:1})); }); out.diaAposRestaurar=r.data&&r.data.day;
  out.copiaAntes=(await call(3403,'GET','/api/admin/backups',null,KEY)).j.backups.b.length===2;
  w.close(); s.kill('SIGTERM');
  console.log(JSON.stringify(out)); const ok=out.idxKey&&out.bakState===1&&out.semChave===403&&out.chaveErrada===403&&out.lista&&out.ocupada===409&&out.restaurar===200&&out.diaAposRestaurar===5&&out.copiaAntes; console.log(ok?'OK backup68':'FALHOU backup68'); mock.close(); process.exit(0); })();
