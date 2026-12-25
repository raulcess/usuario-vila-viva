'use strict';
// Parte 507: o jogo vai comprimido e com ETag (304 para quem já tem). Precisa do pacote ws instalado. Uso: node test/compressao-507.js
const {spawn}=require('child_process'), path=require('path'), os=require('os'), fs=require('fs'), http=require('http'), zlib=require('zlib');
const PORT=3357, dir=fs.mkdtempSync(path.join(os.tmpdir(),'gz-'));
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT,DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const get=(hd)=>new Promise((res,rej)=>{ http.get({host:'localhost',port:PORT,path:'/',headers:hd||{}},r=>{ const c=[]; r.on('data',d=>c.push(d)); r.on('end',()=>res({s:r.statusCode,h:r.headers,b:Buffer.concat(c)})); }).on('error',rej); });
(async()=>{ try{ await sleep(1200);
  const plain=await get(); ok('sem compressão quando o navegador não pede',plain.s===200&&!plain.h['content-encoding']&&/<!doctype/i.test(plain.b.toString()));
  ok('tem ETag e no-cache',/^"[0-9a-f]{16}"$/.test(plain.h.etag||'')&&plain.h['cache-control']==='no-cache');
  const gz=await get({'accept-encoding':'gzip'}); ok('gzip',gz.h['content-encoding']==='gzip'&&zlib.gunzipSync(gz.b).equals(plain.b)); ok('gzip bem menor',gz.b.length<plain.b.length*.45,[gz.b.length,plain.b.length]);
  const br=await get({'accept-encoding':'gzip, deflate, br'}); ok('brotli quando aceito',br.h['content-encoding']==='br'&&zlib.brotliDecompressSync(br.b).equals(plain.b)); ok('brotli menor que gzip',br.b.length<gz.b.length,[br.b.length,gz.b.length]);
  const nm=await get({'if-none-match':plain.h.etag}); ok('304 para quem já tem a versão',nm.s===304&&nm.b.length===0);
  const ch=await get({'if-none-match':'"0000000000000000"'}); ok('versão velha baixa de novo',ch.s===200&&ch.b.length>1000);
  ok('vary',/Accept-Encoding/i.test(gz.h.vary||''));
  console.log('tamanhos: normal',plain.b.length,'gzip',gz.b.length,'brotli',br.b.length);
}catch(e){ ok('sem erro',false,String(e)); } srv.kill(); console.log('compressão 507: '+n+'/'+t); process.exit(n===t?0:1); })();
