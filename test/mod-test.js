// Moderação (M31): link removido, limite de chat, denúncias silenciam, expulsão e log social.
const {spawn}=require('child_process'), WebSocket=require('ws'), os=require('os'), path=require('path');
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=3592, KEY='chavetest123';
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:Object.assign({},process.env,{PORT,ADMIN_KEY:KEY,DATA_DIR:path.join(os.tmpdir(),'mod'+Date.now())}),stdio:'ignore'});
const conn=(id,adm)=>new Promise(res=>{ const ws=adm?new WebSocket(`ws://localhost:${PORT}/ws?sala=modt&id=${id}`,['vv-adm-'+Buffer.from(KEY).toString('hex')]):new WebSocket(`ws://localhost:${PORT}/ws?sala=modt&id=${id}`); /* Parte 898: chave só pelo cabeçalho */ const c={ws,got:[],closed:null}; ws.on('message',b=>{ const m=JSON.parse(b); c.got.push(m); }); ws.on('close',code=>{ c.closed=code; }); ws.on('open',()=>setTimeout(()=>res(c),300)); ws.on('error',()=>res(c)); });
const send=(c,topic,data)=>c.ws.send(JSON.stringify({t:'e',topic,data}));
const chats=c=>c.got.filter(m=>m.t==='m'&&m.topic==='ch').map(m=>m.data);
(async()=>{ await sleep(1500); const out={}, A=await conn('adm1',true), B=await conn('bbb1'), C=await conn('ccc1'), D=await conn('ddd1');
  send(B,'ch',{e:1,t:'veja http://golpe.com e www.x.com agora'}); send(B,'ch',{e:1,t:'segunda rapida'}); await sleep(400);
  out.link=chats(A).map(d=>d.t); 
  // Parte 819: fala de narrador (n) só de quem hospeda; aqui ninguém hospeda, então não passa
  send(B,'ch',{e:1,n:1,t:'npc 1'}); send(B,'ch',{e:1,n:1,t:'npc 2'}); await sleep(300); out.npcs=chats(A).filter(d=>d.n).length;
  await sleep(800); send(C,'mod',{k:'rp',p:'bbb1',n:'Beto',t:'oi',w:'ofensa'}); await sleep(200); out.mutedAfter1=B.got.some(m=>m.topic==='mod');
  send(D,'mod',{k:'rp',p:'bbb1',n:'Beto',t:'oi',w:'spam'}); await sleep(300); out.mutedAfter2=B.got.some(m=>m.topic==='mod'&&m.data.k==='muted');
  const n0=chats(A).length; send(B,'ch',{e:1,t:'depois do silencio'}); await sleep(300); out.blocked=chats(A).length===n0;
  send(C,'mod',{k:'list'}); await sleep(200); out.listNonAdmin=C.got.some(m=>m.topic==='mod'&&m.data&&m.data.k==='list');
  send(A,'mod',{k:'list'}); await sleep(300); const L=A.got.filter(m=>m.topic==='mod'&&m.data.k==='list').pop(); out.online=L&&L.data.online.length; out.logKinds=L&&[...new Set(L.data.log.map(x=>x.k))].sort().join(',');
  send(A,'mod',{k:'kick',p:'ccc1',min:1}); await sleep(500); out.kicked=C.closed; const C2=await conn('ccc1'); await sleep(300); out.rejoin=C2.closed;
  send(D,'mod',{k:'kick',p:'bbb1',min:30}); await sleep(300); out.nonAdminKick=B.closed;
  send(A,'mod',{k:'unban',p:'ccc1'}); await sleep(200); const C3=await conn('ccc1'); await sleep(300); out.afterUnban=C3.closed;
  send(C3,'mod',{k:'ens'}); send(A,'mod',{k:'ens'}); await sleep(300); out.ensNonAdmin=C3.got.some(m=>m.topic==='mod'&&m.data&&m.data.k==='ens'); const ea=A.got.filter(m=>m.topic==='mod'&&m.data&&m.data.k==='ens').pop(); out.ensAdminSalaComum=ea?ea.data.ok:'sem resposta';
  console.log(JSON.stringify(out,null,1)); const ok=out.link[0]==='veja [link] e [link] agora'&&out.link.length===1&&out.npcs===0&&!out.mutedAfter1&&out.mutedAfter2&&out.blocked&&!out.listNonAdmin&&out.online>=4&&out.ensNonAdmin===false&&out.ensAdminSalaComum===false&&out.kicked===4011&&out.rejoin===4012&&out.nonAdminKick===null&&out.afterUnban===null;
  console.log(ok?'OK moderacao':'FALHOU moderacao'); srv.kill(); process.exit(0); })();
