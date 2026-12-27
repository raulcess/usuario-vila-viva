// Parte 394: virada do dia redesenha aos poucos e a abertura não desenha a vila provisória
const {chromium}=require('playwright'); const path=require('path'), fs=require('fs'); const F='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../public/vila-viva.html'));
let ok=0,n=0; const T=(c,l,x)=>{ n++; if(c) ok++; console.log((c?'ok  ':'FALHA ')+l,c&&!process.env.V?'':JSON.stringify(x)); };
(async()=>{ const b=await chromium.launch(), errs=[];
 const abre=async(sv,bak)=>{ const p=await (await b.newContext({viewport:{width:1000,height:640}})).newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.addInitScript(([s,k])=>{ if(window.__ja) return; window.__ja=1; localStorage.setItem('vila-viva-tut','1'); if(s) localStorage.setItem('vila-viva-save-v4',s); if(k) localStorage.setItem('vila-viva-save-v4-bak',k); },[sv,bak]); await p.goto(F); await p.waitForFunction(()=>window.__vila&&window.__vila.u394,null,{timeout:60000}); return p; };
 const cheio=p=>p.evaluate(()=>{ const v=window.__vila, [g,o]=v.u394.camadas(); let a=0,c=0,t=g.length/4; for(let i=3;i<g.length;i+=4){ if(g[i]>0) a++; if(o[i]>0) c++; } v.u394.drawAll(); const N=v.u394.camadas(); let dif=0; for(const [A,B] of [[g,N[0]],[o,N[1]]]) for(let i=0;i<A.length;i+=4) if(Math.abs(A[i]-B[i])>6||Math.abs(A[i+3]-B[i+3])>6) dif++; return {chao:a/t,obj:c/t,dif,vezes:v.u394.abertura()-1,nome:v.S.name}; });
 let p=await abre(); let r=await cheio(p); T(r.chao>.99&&r.obj>.005&&r.dif<8000,'primeira vez: mapa desenhado',r);
 // virada de dia com troca de estação: nada redesenhado na hora, tudo na fila
 r=await p.evaluate(()=>{ window.requestAnimationFrame=()=>0; const v=window.__vila,S=v.S,U=v.u394; for(let z=0;z<9999&&U.fila();z++) U.tick(1e9); const q0=U.fila(); S.day=8; S.t=7.0001; S.season=0; U.novoDia(); const q1=U.fila(); let g=0; while(U.fila()&&g++<5000) U.tick(8); return {q0,q1,est:S.season,fim:U.fila()}; });
 T(r.q0===0&&r.q1>50&&r.fim===0,'virada do dia vai para a fila e a fila acaba',r);
 // o desenho pela fila é igual ao desenho completo?
 r=await p.evaluate(()=>{ const v=window.__vila,S=v.S,U=v.u394,W=112; U.drawAll(); const L=[]; for(let i=0;i<S.obj.length&&L.length<60;i+=37) if(S.obj[i]&&S.obj[i]!==v.O.BLD&&i%W>5&&i%W<W-6) L.push([i,S.obj[i],S.amt[i]]);
  const dif=(A,B)=>{ let d=0; for(let k=0;k<2;k++) for(let i=0;i<A[k].length;i+=4) if(Math.abs(A[k][i]-B[k][i])>6||Math.abs(A[k][i+3]-B[k][i+3])>6) d++; return d; };
  const antes=U.camadas(); L.forEach(([i])=>{ S.obj[i]=0; }); L.forEach(([i])=>U.redraw(i%W,i/W|0,i%W,i/W|0)); const dir=U.camadas(); L.forEach(([i,o,a])=>{ S.obj[i]=o; S.amt[i]=a; }); U.drawAll(); L.forEach(([i])=>{ S.obj[i]=0; }); U.cx(()=>L.forEach(([i])=>U.redraw(i%W,i/W|0,i%W,i/W|0))); const q=U.fila(); for(let z=0;z<9999&&U.fila();z++) U.tick(1e9); const fila=U.camadas(); U.drawAll(); const cert=U.camadas(); return {mudou:dif(antes,cert),q,direto:dif(dir,cert),fila:dif(fila,cert)}; });
 T(r.mudou>100&&r.fila<=Math.max(60,r.direto*1.5),'fila deixa o mapa igual ao desenho completo',r);
 const sv=await p.evaluate(()=>{ const s=window.__vila.u265.snap(); s.name='Vila Guardada'; return JSON.stringify(s); }); await p.close();
 p=await abre(sv); r=await cheio(p); T(r.nome==='Vila Guardada'&&r.chao>.99&&r.obj>.005&&r.dif<8000,'save abre com o mapa desenhado',r); T(r.vezes===1,'mapa inteiro desenhado uma vez só',r.vezes); await p.close();
 p=await abre('{estragado',sv); r=await cheio(p); T(r.nome==='Vila Guardada'&&r.chao>.99,'save estragado: abre a cópia de segurança desenhada',r); await p.close();
 p=await abre('{estragado','{também'); r=await cheio(p); T(r.chao>.99&&r.obj>.005&&r.dif<8000,'sem save válido: vila nova desenhada',r); await p.close();
 T(!errs.length,'sem erros',errs.slice(0,3)); console.log(`travadas-394: ${ok}/${n}`); await b.close(); process.exit(ok===n?0:1); })().catch(e=>{ console.log('ERRO',e.message.slice(0,500)); process.exit(1); });
