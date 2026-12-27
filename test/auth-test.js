// Contas: cadastro, login, limites, token, ligação conta->personagem, sessão única, lobby.
const WebSocket=require('ws'); const {spawn}=require('child_process'); const fs=require('fs');
const PORT=3555, DIR='/tmp/vauth'+Date.now(); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const B='http://localhost:'+PORT;
const post=(p,b)=>fetch(B+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}).then(async r=>({s:r.status,j:await r.json()}));
const wsOpen=(q)=>new Promise((res,rej)=>{ const w=new WebSocket(`ws://localhost:${PORT}/ws?${q}`); const o={w,msgs:[],closed:null}; w.on('message',m=>{ const d=JSON.parse(m); o.msgs.push(d); if(d.t==='welcome') res(o); }); w.on('close',c=>{ o.closed=c; if(!o.msgs.length) rej(new Error('fechou '+c)); }); w.on('error',()=>{}); });
(async()=>{ const srv=spawn('node',['server.js'],{env:Object.assign({},process.env,{PORT,DATA_DIR:DIR}),stdio:'ignore'}); await sleep(1200); const out={}; let ok=true; const chk=(k,v)=>{ out[k]=v; if(!v) ok=false; };
  let r=await post('/api/registrar',{nick:'Ana_01',senha:'segredo1'}); chk('reg',r.s===200&&!!r.j.tok); const tok=r.j.tok;
  r=await post('/api/registrar',{nick:'ana_01',senha:'outra123'}); chk('dup409',r.s===409);
  r=await post('/api/registrar',{nick:'a b',senha:'segredo1'}); chk('nickRuim400',r.s===400);
  r=await post('/api/registrar',{nick:'Beto',senha:'123'}); chk('senhaCurta400',r.s===400);
  r=await post('/api/entrar',{nick:'Ana_01',senha:'errada'}); chk('senhaErrada401',r.s===401);
  r=await post('/api/entrar',{nick:'ana_01',senha:'segredo1'}); chk('login',r.s===200&&!!r.j.tok&&r.j.nick==='Ana_01');
  const eu=await fetch(B+'/api/eu?tok='+encodeURIComponent(tok)).then(x=>x.status); chk('eu200',eu===200);
  const bad=await fetch(B+'/api/eu?tok='+encodeURIComponent(tok.slice(0,-3)+'abc')).then(x=>x.status); chk('tokAdulterado401',bad===401);
  const senhaNoDisco=fs.readdirSync(DIR).map(f=>fs.readFileSync(DIR+'/'+f,'utf8')).join(''); chk('senhaNaoGuardadaEmTexto',!senhaNoDisco.includes('segredo1')&&senhaNoDisco.includes('"hash"'));
  // WS com conta
  const a=await wsOpen(`sala=lobbyteste&id=x&tok=${encodeURIComponent(tok)}`); const w0=a.msgs[0]; chk('welcomeConta',w0.nick==='Ana_01'&&/^a\w+$/.test(w0.self)&&w0.link===0);
  a.w.send(JSON.stringify({t:'pres',p:{c:7,x:1,y:2}})); a.w.send(JSON.stringify({t:'ds',path:'world/state',data:{name:'Vila Teste',day:5,era:2,joy:70,ents:[{id:7,name:'Ana',prof:'lenhador'},{id:8,name:'Bia',prof:'cacador'}]}})); await sleep(600);
  const sal=await fetch(B+'/api/salas').then(x=>x.json()); const s1=sal.salas.find(s=>s.sala==='lobbyteste'); chk('salaNoLobby',s1&&s1.online===1&&s1.vila==='Vila Teste'&&s1.pop===2&&s1.jogadores[0].nick==='Ana_01'&&s1.jogadores[0].pers==='Ana');
  // sessão única
  const a2=await wsOpen(`sala=lobbyteste&id=y&tok=${encodeURIComponent(tok)}`); await sleep(700); chk('sessaoUnica',a.closed&&a.closed.code===4001||a.closed===4001); // o personagem guardado na conta é testado em personagem-reservado-440
  // visitante e token inválido
  const g=await wsOpen('sala=lobbyteste&id=visit1'); chk('visitante',g.msgs[0].nick===null);
  let rej=null; try{ await wsOpen('sala=lobbyteste&id=z&tok=lixo'); }catch(e){ rej=e.message; } chk('tokenInvalidoRejeitado',/4002/.test(rej||''));
  // limite de tentativas
  let last=0; for(let i=0;i<10;i++){ last=(await post('/api/entrar',{nick:'Beto2',senha:'x'+i})).s; } chk('limiteTentativas429',last===429);
  out.arqs=fs.readdirSync(DIR).length; console.log(JSON.stringify(out)); console.log(ok?'OK auth65':'FALHOU auth65'); srv.kill(); process.exit(0); })();
