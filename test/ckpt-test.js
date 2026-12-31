// Ponto de volta (Parte 89): o moderador restaura ckpt/* em world/* e todos são desconectados (4030).
const {spawn}=require('child_process'), WebSocket=require('ws'), os=require('os'), path=require('path');
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=3596, KEY='chavetest456';
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:Object.assign({},process.env,{PORT,ADMIN_KEY:KEY,DATA_DIR:path.join(os.tmpdir(),'ck'+Date.now())}),stdio:'ignore'});
const conn=(id,adm)=>new Promise(res=>{ const ws=adm?new WebSocket(`ws://localhost:${PORT}/ws?sala=ckt&id=${id}`,['vv-adm-'+Buffer.from(KEY).toString('hex')]):new WebSocket(`ws://localhost:${PORT}/ws?sala=ckt&id=${id}`); /* Parte 898: chave só pelo cabeçalho */ const c={ws,got:[],closed:null}; ws.on('message',b=>{ c.got.push(JSON.parse(b)); }); ws.on('close',code=>{ c.closed=code; }); ws.on('open',()=>setTimeout(()=>res(c),250)); });
const ds=(c,p,data)=>c.ws.send(JSON.stringify({t:'ds',path:p,data}));
let seq=0; const dg=async(c,p)=>{ const id='q'+(++seq); c.ws.send(JSON.stringify({t:'dg',path:p,id})); await sleep(250); const m=c.got.find(x=>x.t==='dr'&&x.id===id); return m&&m.exists?m.data:null; };
const send=(c,topic,data)=>c.ws.send(JSON.stringify({t:'e',topic,data}));
(async()=>{ await sleep(1500); const out={}, A=await conn('adm1',true), B=await conn('bbb1');
  const ents=[{id:1,name:'Eva'}], g='AAAA', o='BBBB';
  ds(A,'world/state',{rev:1,ents,marca:'atual'}); ds(A,'world/tiles',{rev:1,ground:g,obj:o});
  ds(A,'ckpt/tiles',{rev:5,ground:g,obj:o}); ds(A,'ckpt/state',{rev:5,ents,marca:'ponto',ckw:'obra aprovada',ckd:7}); await sleep(400);
  send(A,'mod',{k:'list'}); await sleep(400); const L=A.got.filter(m=>m.topic==='mod'&&m.data.k==='list').pop(); out.ck=L&&L.data.ck;
  send(B,'mod',{k:'ckr'}); await sleep(400); out.nonAdminClosed=B.closed; out.stateAfterNonAdmin=(await dg(A,'world/state')||{}).marca;
  send(A,'mod',{k:'ckr'}); await sleep(600); out.closedA=A.closed; out.closedB=B.closed;
  const C=await conn('ccc1',true); const s=await dg(C,'world/state'), t=await dg(C,'world/tiles'); out.marca=s&&s.marca; out.revMatch=!!(s&&t&&s.rev===t.rev&&s.rev>5); out.noCk=!!(s&&s.ckw==null);
  send(C,'mod',{k:'list'}); await sleep(400); const L2=C.got.filter(m=>m.topic==='mod'&&m.data.k==='list').pop(); out.logCk=!!(L2&&L2.data.log.some(x=>x.k==='ck'&&x.w==='obra aprovada'&&x.d===7));
  // ponto inválido (revs diferentes) não restaura
  ds(C,'ckpt/tiles',{rev:9,ground:g,obj:o}); ds(C,'ckpt/state',{rev:8,ents,marca:'torto',ckw:'x',ckd:1}); await sleep(300); const before=(await dg(C,'world/state')).marca; out.before=before;
  console.log(JSON.stringify(out,null,1));
  const ok=out.ck&&out.ck.w==='obra aprovada'&&out.ck.d===7&&out.nonAdminClosed===null&&out.stateAfterNonAdmin==='atual'&&out.closedA===4030&&out.closedB===4030&&out.marca==='ponto'&&out.revMatch&&out.noCk&&out.logCk;
  console.log(ok?'OK ponto de volta':'FALHOU ponto de volta'); srv.kill(); process.exit(ok?0:1); })();
