// Parte 757: pedidos das vilas na Liga (servidor local com duas vilas, sem navegador). Uso: node test/pedidos-757.js public/vila-viva.html
const path=require('path'), fs=require('fs'), {spawn}=require('child_process'); const REPO=process.env.VV_REPO||path.join(__dirname,'..'); const WS=require(path.join(REPO,'node_modules','ws'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=3795+Math.floor(Math.random()*50), DIR='/tmp/lp757-'+Date.now(); let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x===undefined?null:x))); };
const up=()=>spawn('node',['server.js'],{cwd:REPO,env:Object.assign({},process.env,{PORT,DATA_DIR:DIR,UPSTASH_REDIS_REST_URL:''}),stdio:'ignore'});
function conn(sala,id){ return new Promise((res,rej)=>{ const ws=new WS(`ws://localhost:${PORT}/ws?sala=${sala}&id=${id}`), box={ws,lk:[],dr:{}}; ws.on('message',b=>{ let m; try{ m=JSON.parse(b.toString()); }catch(e){ return; } if(m.t==='welcome') res(box); if(m.t==='m'&&m.topic==='lk') box.lk.push(m.data); if(m.t==='dr') box.dr[m.id]=m; }); ws.on('error',rej); }); }
const send=(c,data)=>c.ws.send(JSON.stringify({t:'e',topic:'lk',data}));
const last=(c,k)=>{ for(let i=c.lk.length-1;i>=0;i--) if(c.lk[i]&&c.lk[i].k===k) return c.lk[i]; return null; };
const state=async c=>{ send(c,{k:'lgs'}); await sleep(500); return last(c,'lgs'); };
const mail=async(c,id)=>{ c.ws.send(JSON.stringify({t:'dg',path:'mail/caravanas',id})); await sleep(500); return (c.dr[id]&&c.dr[id].data)||[]; };
(async()=>{ let srv=up(); await sleep(1800); try{
  const A=await conn('alfa','a1'), B=await conn('beta','b1'); await sleep(300);
  let s=await state(A); ok('a Liga mostra pedidos das vilas que estão jogando',!!s&&Array.isArray(s.ped)&&s.ped.length===2&&s.ped.every(p=>p.n>=20&&p.n<=60),s&&s.ped);
  const mine=s.ped.find(p=>p.meu), other=s.ped.find(p=>!p.meu); ok('a própria vila aparece como "meu"',!!mine&&!!other);
  send(A,{k:'lgped',id:mine.id,item:mine.item,n:5,de:'bag'}); await sleep(500); ok('não atende o próprio pedido e devolve',!!last(A,'lgvolta')&&last(A,'lgvolta').n===5);
  send(A,{k:'lgped',id:other.id,item:other.item,n:other.n,de:'arm'}); await sleep(500); ok('armazém sem permissão é recusado',!!last(A,'erro'));
  A.lk=[]; send(A,{k:'lgped',id:other.id,item:other.item,n:10,de:'bag'}); await sleep(600); s=last(A,'lgs')||await state(A); ok('mandar da mochila conta no pedido',s.ped.find(p=>p.id===other.id).got===10&&s.ped.find(p=>p.id===other.id).eu===10,s.ped);
  const sb=last(B,'lgs')||await state(B); ok('a outra vila vê a ajuda chegando',sb.ped.find(p=>p.id===other.id).got===10);
  A.lk=[]; send(A,{k:'lgped',id:other.id,item:other.item,n:999,de:'bag'}); await sleep(700); const v=last(A,'lgvolta'); s=await state(A); const P=s.ped.find(p=>p.id===other.id);
  ok('fecha sem passar do pedido e devolve o resto',P.done===1&&P.got===P.n&&v&&v.n===200-(P.n-10),{P,v});
  await sleep(600); const ma=await mail(A,1), mb=await mail(B,2);
  ok('quem mandou recebe moedas pelo correio',ma.filter(x=>x.de==='liga'&&x.bens&&x.bens.moedas>0).length>=2,ma);
  ok('a vila que pediu recebe o material',mb.some(x=>x.de==='liga'&&x.bens&&x.bens[other.item]===other.n),mb);
  send(A,{k:'lgped',id:other.id,item:other.item,n:5,de:'bag'}); await sleep(500); ok('pedido fechado não aceita mais',last(A,'lgmsg')&&/atendido/.test(last(A,'lgmsg').t));
  A.ws.close(); B.ws.close(); await sleep(3500); srv.kill('SIGTERM'); await sleep(2500); srv=up(); await sleep(1800); const A2=await conn('alfa','a1'); s=await state(A2); ok('depois de reiniciar o pedido continua fechado',s.ped.find(p=>p.id===other.id).done===1,s.ped); A2.ws.close();
  // a parte do jogo
  if(process.argv[2]){ const run=require(path.join(__dirname,'_ia586.js')); srv.kill('SIGTERM'); await new Promise(r=>run(process.argv[2],(E,ok2)=>{ const J=c=>JSON.parse(E(`JSON.stringify(${c})`)); E(`ST741={k:'lgs',p:{k:'ponte',need:{madeira:10},got:{},pct:0,done:0,fim:Date.now()+1e8},eu:{t:0,hoje:0,max:600,min:30},vilas:[],total:0,ped:[{id:1,vila:'Vila do Sol',item:'tabuas',n:40,got:0,done:0,meu:0,eu:0},{id:2,vila:'Nós',item:'pedra',n:30,got:0,done:0,meu:1,eu:0}]}; me().bag.tabuas=15; 0`);
    ok2(`parte do servidor: ${n}/${t}`,n===t); ok2('o painel mostra os pedidos',J(`(()=>{ const h=window.__vila.u757.html757(me()); return /Vila do Sol pede 40/.test(h)&&/A sua vila pediu 30/.test(h); })()`)); ok2('mandar da mochila tira só o que tem',J(`(()=>{ const e=window.__vila.u757.give757(1,false); return e===null&&(me().bag.tabuas|0)===0&&ST741.ped[0].got===15; })()`)); ok2('o próprio pedido não tem botão',J(`!/data-lp757="b:2"/.test(window.__vila.u757.html757(me()))`)); r(); })); return; }
}catch(e){ ok('sem exceção',false,String(e.stack||e)); } console.log(`resultado: ${n}/${t}`); srv.kill('SIGTERM'); process.exit(n===t?0:1); })();
