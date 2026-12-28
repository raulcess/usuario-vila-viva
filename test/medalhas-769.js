// Parte 769: medalhas da Liga (servidor local com duas vilas, sem navegador). Uso: node test/medalhas-769.js public/vila-viva.html
const path=require('path'), fs=require('fs'), {spawn}=require('child_process'); const REPO=process.env.VV_REPO||path.join(__dirname,'..'); const WS=require(path.join(REPO,'node_modules','ws'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=3855+Math.floor(Math.random()*50), DIR='/tmp/lm769-'+Date.now(); let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x===undefined?null:x))); };
const up=()=>spawn('node',['server.js'],{cwd:REPO,env:Object.assign({},process.env,{PORT,DATA_DIR:DIR,UPSTASH_REDIS_REST_URL:''}),stdio:'ignore'});
function conn(sala,id){ return new Promise((res,rej)=>{ const ws=new WS(`ws://localhost:${PORT}/ws?sala=${sala}&id=${id}`), box={ws,lk:[],dr:{}}; ws.on('message',b=>{ let m; try{ m=JSON.parse(b.toString()); }catch(e){ return; } if(m.t==='welcome') res(box); if(m.t==='m'&&m.topic==='lk') box.lk.push(m.data); if(m.t==='dr') box.dr[m.id]=m; }); ws.on('error',rej); }); }
const send=(c,data)=>c.ws.send(JSON.stringify({t:'e',topic:'lk',data}));
const last=(c,k)=>{ for(let i=c.lk.length-1;i>=0;i--) if(c.lk[i]&&c.lk[i].k===k) return c.lk[i]; return null; };
const state=async c=>{ send(c,{k:'lgs'}); await sleep(500); return last(c,'lgs'); };
const mail=async(c,id)=>{ c.ws.send(JSON.stringify({t:'dg',path:'mail/caravanas',id})); await sleep(500); return (c.dr[id]&&c.dr[id].data)||[]; };

const crypto=require('crypto'); const kvFile=k=>path.join(DIR,'kv__'+crypto.createHash('sha1').update(k).digest('hex').slice(0,20)+'.json');
(async()=>{ fs.mkdirSync(DIR,{recursive:true}); const w=Math.floor((Date.now()/86400000+3)/7)-2; fs.writeFileSync(kvFile('vila:liga'),JSON.stringify({p:{w,k:'ponte',need:{madeira:900},got:{madeira:500},g:{alfa:{t:300,hj:0,dia:''},beta:{t:120,hj:0,dia:''},gama:{t:200,hj:0,dia:''},delta:{t:10,hj:0,dia:''}},st:2,at:Date.now()-14*86400000,done:Date.now()-10*86400000},h:[],bn:null}));
  let srv=up(); await sleep(1800); try{
  const A=await conn('alfa','a1'), B=await conn('beta','b1'); await sleep(300);
  let s=await state(A); ok('o estado da Liga traz as medalhas',!!s&&s.md&&Array.isArray(s.md.L),s&&s.md);
  ok('pódio: alfa ouro, gama prata, beta bronze',s.md.L.length===3&&s.md.L[0].vila==='alfa'&&s.md.L[0].i===0&&s.md.L[0].meu===1&&s.md.L[1].vila==='gama'&&s.md.L[2].vila==='beta',s.md.L);
  ok('quem entregou menos que o mínimo fica fora',!s.md.L.some(x=>x.vila==='delta'));
  ok('a vila conta as próprias medalhas',s.md.eu.join()==='1,0,0',s.md.eu);
  const sb=await state(B); ok('a outra vila vê o pódio e a dela',sb.md.eu.join()==='0,0,1'&&sb.md.L[2].meu===1,sb.md);
  await sleep(500); const ma=await mail(A,1), mb=await mail(B,2);
  ok('ouro chega pelo correio',ma.some(x=>x.de==='liga'&&x.bens&&x.bens.moedas===150&&/ouro/.test(x.msg)),ma);
  ok('bronze chega pelo correio',mb.some(x=>x.de==='liga'&&x.bens&&x.bens.moedas===60&&/bronze/.test(x.msg)),mb);
  A.ws.close(); B.ws.close(); await sleep(3500); srv.kill('SIGTERM'); await sleep(2500); srv=up(); await sleep(1800); const A2=await conn('alfa','a1'); s=await state(A2);
  ok('depois de reiniciar não dá medalha de novo',s.md.eu.join()==='1,0,0'&&s.md.L.length===3,s.md); const ma2=await mail(A2,3); ok('nenhum presente repetido',ma2.filter(x=>/Medalha/.test(x.msg||'')).length===1,ma2.length); A2.ws.close();
  if(process.argv[2]){ const run=require(path.join(__dirname,'_ia586.js')); srv.kill('SIGTERM'); await new Promise(r=>run(process.argv[2],(E,ok2)=>{ const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
    ok2(`parte do servidor: ${n}/${t}`,n===t);
    E(`S.md769=0; ST741={k:'lgs',p:{k:'ponte',need:{madeira:10},got:{},pct:0,done:0,fim:Date.now()+1e8},eu:{t:0,hoje:0,max:600,min:30},vilas:[],total:0,bn:null,h:[],ped:[],md:{w:9,L:[{vila:'Vila do Sol',i:0,t:300,meu:0},{vila:S.name,i:1,t:200,meu:1}],eu:[0,2,1]}}; 0`);
    ok2('o painel mostra o pódio e as medalhas',J(`(()=>{ const h=window.__vila.u769.html769(); return /Ouro: Vila do Sol/.test(h)&&/a sua vila/.test(h)&&/3 medalhas/.test(h); })()`));
    ok2('medalha nova entra no diário uma vez só',J(`(()=>{ const a=window.__vila.u769.seen769(ST741.md); const b=window.__vila.u769.seen769(ST741.md); return !!a&&b===null&&S.md769===9&&S.log.slice(0,3).some(l=>/medalha de prata/.test(typeof l==='string'?l:(l.txt||l.t||''))); })()`));
    ok2('salva a última semana vista',J(`JSON.parse(JSON.stringify(snapshot())).md769===9`));
    ok2('convidado não escreve',J(`(()=>{ const r0=role; role='guest'; S.md769=0; const v=window.__vila.u769.seen769(ST741.md); role=r0; return v===null; })()`));
  r(); })); return; }
}catch(e){ ok('sem exceção',false,String(e.stack||e)); } console.log(`resultado: ${n}/${t}`); srv.kill('SIGTERM'); process.exit(n===t?0:1); })();
