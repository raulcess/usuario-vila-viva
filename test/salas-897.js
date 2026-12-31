'use strict';
// Parte 897: salas fantasmas não ocupam vaga, sala vazia sai da memória e o índice de salas aguenta um kill -9. Precisa do pacote ws. Uso: node test/salas-897.js
const {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs'), http=require('http'), WebSocket=require('ws');
const PORT=3497, dir=fs.mkdtempSync(path.join(os.tmpdir(),'s897-')), OWN='0123456789abcdef0123';
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let srv; const start=()=>{ srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,MAX_ROOMS:'3',EMPTY_MS:'1200',UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:'ignore'}); };
function conn(q){ return new Promise(res=>{ const ws=new WebSocket('ws://localhost:'+PORT+'/ws?'+q); const P={ws,got:[],closed:null,send:o=>ws.send(JSON.stringify(o))}; ws.on('message',d=>{ try{ P.got.push(JSON.parse(d)); }catch(e){} }); ws.on('close',c=>{ P.closed=c; }); ws.on('open',()=>setTimeout(()=>res(P),300)); ws.on('error',()=>setTimeout(()=>res(P),300)); }); }
const get=p=>new Promise(res=>{ http.get('http://localhost:'+PORT+p,r=>{ let b=''; r.on('data',d=>b+=d); r.on('end',()=>{ try{ res(JSON.parse(b)); }catch(e){ res(null); } }); }).on('error',()=>res(null)); });
const world=(day,name)=>({v:4,seed:day,day,name,ents:[{id:1,name:'Ana'}],ground:'x'});
(async()=>{ try{
  fs.writeFileSync(path.join(dir,'perdida__world_state.json'),JSON.stringify(world(9,'Vila Perdida')));
  start(); await sleep(1500);
  let L=await get('/api/salas'); ok('vila com mundo no disco e fora do índice volta para o lobby',!!L&&L.salas.some(x=>x.sala==='perdida'),L&&L.salas);
  // fantasmas: entra e sai de salas sem gravar mundo
  for(const s of ['g1','g2','g3','g4']){ const P=await conn('sala='+s+'&id=u'+s+'xx'); P.ws.close(); await sleep(100); }
  const A=await conn('sala=boa&id=uaaaa&own='+OWN); ok('salas vazias sem mundo não lotam as vagas',A.ws.readyState===1&&A.got.some(m=>m.t==='welcome'),A.closed);
  A.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(300); A.send({t:'ds',path:'world/state',data:world(3,'Vila Boa')}); await sleep(300);
  srv.kill('SIGKILL'); await sleep(400); start(); await sleep(1500);
  L=await get('/api/salas?own='+OWN); const boa=L&&L.salas.find(x=>x.sala==='boa'); ok('vila gravada 300 ms antes de um kill -9 continua no lobby e com dono',!!boa&&boa.meu===true,L&&L.salas);
  const B=await conn('sala=cheia1&id=ub1'); B.send({t:'pres',p:{h:1,r:1,hc:1}}); await sleep(300); B.send({t:'ds',path:'world/state',data:world(2,'Cheia')}); await sleep(300);
  const C=await conn('sala=nova9&id=uc1'); await sleep(300); ok('com as vagas tomadas por vilas de verdade, sala nova é recusada',C.closed===1008||C.ws.readyState!==1,C.closed);
  B.ws.close(); await sleep(3500); const S=await get('/api/status'); ok('sala vazia e já gravada sai da memória',S&&S.salas&&!('cheia1' in S.salas),S&&S.salas&&Object.keys(S.salas));
  const B2=await conn('sala=cheia1&id=ub2'); const d=await new Promise(r=>{ const id=7; B2.send({t:'dg',path:'world/state',id}); setTimeout(()=>{ const x=B2.got.find(m=>m.t==='dr'&&m.id===id); r(x&&x.data); },600); });
  ok('quem volta encontra o mundo da sala que saiu da memória',!!d&&d.name==='Cheia',d);
}catch(e){ ok('sem exceção',false,String(e&&e.stack||e)); }
  console.log(`salas 897: ${n}/${t}`); try{ srv.kill(); }catch(e){} process.exit(n===t?0:1); })();
