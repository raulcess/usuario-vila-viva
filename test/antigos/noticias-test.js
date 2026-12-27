// Notícias de outras vilas (Parte 101): marcos limpos por sala e a própria sala fica de fora.
const {spawn}=require('child_process'), WebSocket=require('ws'), os=require('os'), path=require('path');
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=3597;
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:Object.assign({},process.env,{PORT,DATA_DIR:path.join(os.tmpdir(),'nw'+Date.now())}),stdio:'ignore'});
(async()=>{ await sleep(1500); const ws=new WebSocket(`ws://localhost:${PORT}/ws?sala=norte&id=nnn1`); await new Promise(r=>ws.on('open',r)); await sleep(300);
  ws.send(JSON.stringify({t:'ds',path:'world/state',data:{name:'Vila do Norte',day:12,era:2,ents:[{id:1}],marcos:[{d:3,txt:'Fundada.'},{d:9,txt:'<b>Dragão</b> afastado www.x.com'}]}})); await sleep(500); ws.close();
  const a=(await (await fetch(`http://localhost:${PORT}/api/noticias?exceto=sul`)).json()).noticias, b=(await (await fetch(`http://localhost:${PORT}/api/noticias?exceto=norte`)).json()).noticias;
  const ok=a.length===1&&a[0].vila==='Vila do Norte'&&a[0].itens[1].t==='Dragão afastado [link]'&&b.length===0;
  console.log(JSON.stringify({a,b})); console.log(ok?'OK noticias':'FALHOU noticias'); srv.kill(); process.exit(ok?0:1); })();
