'use strict';
// Parte 842: falha passageira do armazenamento não desloga ninguém. Precisa do pacote ws. Uso: node test/conexao-842.js
const {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs'), http=require('http'), WebSocket=require('ws');
const PORT=3442, RP=3443, dir=fs.mkdtempSync(path.join(os.tmpdir(),'c842-'));
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// Redis falso (REST do Upstash), que pode passar a falhar
const store=new Map(); let down=false;
const rs=http.createServer((q,r)=>{ let b=''; q.on('data',d=>b+=d); q.on('end',()=>{ if(down){ r.writeHead(500); return r.end('{}'); } let a=[]; try{ a=JSON.parse(b); }catch(e){} const c=String(a[0]||'').toUpperCase(); let res=null; if(c==='GET') res=store.has(a[1])?store.get(a[1]):null; else if(c==='SET'){ store.set(a[1],a[2]); res='OK'; } else if(c==='DEL'){ store.delete(a[1]); res=1; } else if(c==='SCAN') res=['0',[]]; r.writeHead(200,{'content-type':'application/json'}); r.end(JSON.stringify({result:res})); }); }).listen(RP);
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'http://127.0.0.1:'+RP,UPSTASH_REDIS_REST_TOKEN:'x',SESSION_SECRET:'segredo-de-teste-842'},stdio:'ignore'});
const post=(u,b)=>fetch('http://localhost:'+PORT+u,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}).then(async r=>({s:r.status,j:await r.json().catch(()=>({}))}));
const get=u=>fetch('http://localhost:'+PORT+u).then(async r=>({s:r.status,j:await r.json().catch(()=>({}))}));
const wsClose=tok=>new Promise(res=>{ const w=new WebSocket('ws://localhost:'+PORT+'/ws?sala=c842&id=x&tok='+encodeURIComponent(tok)); let wel=false; w.on('message',d=>{ try{ if(JSON.parse(d).t==='welcome'){ wel=true; w.close(); } }catch(e){} }); w.on('close',c=>res(wel?'welcome':c)); w.on('error',()=>{}); setTimeout(()=>{ try{ w.terminate(); }catch(e){} res('tempo'); },5000); });
(async()=>{ try{ await sleep(1500);
  const r=await post('/api/registrar',{nick:'Ana842',senha:'senha-boa-123'}); ok('registra',r.s===200&&!!r.j.tok,r); const tok=r.j.tok;
  // apaga a cópia do disco: o servidor depende só do armazenamento remoto, como no Render
  for(const f of fs.readdirSync(dir)) if(/^kv__/.test(f)) try{ fs.unlinkSync(path.join(dir,f)); }catch(e){}
  // reinicia para esquecer a conta guardada na memória
  ok('com tudo no ar a sessão vale',(await get('/api/eu?tok='+encodeURIComponent(tok))).s===200);
  srv.kill(); await sleep(500); const srv2=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'http://127.0.0.1:'+RP,UPSTASH_REDIS_REST_TOKEN:'x',SESSION_SECRET:'segredo-de-teste-842'},stdio:'ignore'}); await sleep(1500);
  down=true;
  const e1=await get('/api/eu?tok='+encodeURIComponent(tok)); ok('armazenamento fora: /api/eu responde 503, não 401',e1.s===503,e1);
  const c1=await wsClose(tok); ok('armazenamento fora: a sala fecha para tentar de novo, não com sessão inválida',c1===1011,c1);
  down=false; await sleep(300);
  ok('armazenamento de volta: a sessão continua valendo',(await get('/api/eu?tok='+encodeURIComponent(tok))).s===200);
  ok('e a sala abre',(await wsClose(tok))==='welcome');
  ok('sessão falsa continua 401',(await get('/api/eu?tok=abc.123.def')).s===401);
  srv2.kill();
  const sh=fs.readFileSync(path.join(__dirname,'..','shim.js'),'utf8');
  ok('o shim só apaga a conta com 401',/e&&e\.status===401/.test(sh)&&/Parte 842/.test(sh));
  ok('o shim avisa antes de jogar sozinho e trata sala sem espaço',/Jogar sozinho neste aparelho/.test(sh)&&/ev\.code===1008/.test(sh));
}catch(e){ ok('sem erro',false,String(e&&e.stack||e)); }
try{ srv.kill(); }catch(e){} rs.close(); console.log('conexão 842: '+n+'/'+t); process.exit(n===t?0:1); })();
