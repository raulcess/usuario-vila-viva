// Parte 103: chave de admin pelo subprotocolo do WebSocket (fora da URL).
const {spawn}=require('child_process'), WebSocket=require('ws'), os=require('os'), path=require('path');
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=3593, KEY='chavetest123';
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:Object.assign({},process.env,{PORT,ADMIN_KEY:KEY,DATA_DIR:path.join(os.tmpdir(),'admp'+Date.now())}),stdio:'ignore'});
const hex=s=>Buffer.from(s,'utf8').toString('hex');
const conn=(id,proto)=>new Promise(res=>{ const url=`ws://localhost:${PORT}/ws?sala=admp&id=${id}`; const ws=proto?new WebSocket(url,proto):new WebSocket(url); const c={ws,got:[]}; ws.on('message',b=>c.got.push(JSON.parse(b))); ws.on('open',()=>setTimeout(()=>res(c),300)); ws.on('error',e=>{c.err=String(e);res(c);}); });
const list=c=>c.got.some(m=>m.topic==='mod'&&m.data&&m.data.k==='list');
(async()=>{ await sleep(1500); const A=await conn('a1',['vv-adm-'+hex(KEY)]), B=await conn('b1',['vv-adm-'+hex('errada')]), C=await conn('c1');
  for(const c of [A,B,C]) c.ws.send(JSON.stringify({t:'e',topic:'mod',data:{k:'list'}})); await sleep(400);
  const out={protoAceito:A.ws.protocol, adminOk:list(A), erradaNega:!list(B), semChaveNega:!list(C), erro:A.err||B.err||C.err||null};
  console.log(JSON.stringify(out)); const ok=out.adminOk&&out.erradaNega&&out.semChaveNega&&!out.erro&&out.protoAceito.startsWith('vv-adm-');
  console.log(ok?'OK admin subprotocolo':'FALHOU admin subprotocolo'); srv.kill(); process.exit(0); })();
