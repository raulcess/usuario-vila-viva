// Partes 103–105: entrada clara, fila de avisos, sons, barras, memórias, chave fora da URL, travadas.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const out={}, errs=[];
  const ctx=await b.newContext({viewport:{width:1280,height:800}}); const pg=await ctx.newPage(); pg.on('pageerror',e=>errs.push(String(e)));
  const wsUrls=[]; await pg.addInitScript(()=>{ const W=window.WebSocket; window.__wsLog=[]; window.WebSocket=function(u,p){ window.__wsLog.push({u:String(u),p:p?String(p):''}); return p?new W(u,p):new W(u); }; window.WebSocket.prototype=W.prototype; Object.assign(window.WebSocket,{OPEN:1,CLOSED:3,CONNECTING:0,CLOSING:2}); });
  await pg.goto('http://localhost:3111/?visitante=1&sala=p103t'+Date.now()+'&admin=chavetest123'); await sleep(5000);
  out.urlSemChave=!pg.url().includes('admin='); const L=await pg.evaluate(()=>window.__wsLog); out.wsSemChave=L.length>0&&L.every(x=>!x.u.includes('admin=')); out.wsProto=L.map(x=>x.p.slice(0,7));
  out.entrada=await pg.evaluate(()=>{ const t=document.querySelector('#ecard [data-tab].on,#ecard .on[data-etab]'); return {aba:__vila.etab103(), frase:/gerações de histórias/.test(document.body.innerText), convidar:!!document.querySelector('[data-inv103]')}; });
  out.invBtn=await pg.evaluate(()=>{ const b=document.getElementById('invBtn'); return b?(!b.hidden):null; });
  out.toast=await pg.evaluate(async()=>{ const sl=ms=>new Promise(r=>setTimeout(r,ms)); const t=__vila.toast103; t('A'); t('A'); t('B'); t('C'); const first=document.getElementById('toast').textContent; const q=__vila.tq103().length; t('A'); const q2=__vila.tq103().length; return {first,q,q2}; });
  out.sfx=await pg.evaluate(()=>{ window.SFXT103={}; const T=window.SFXT103; T.x=performance.now(); return typeof __vila.sfx103==='function'; });
  out.barra=await pg.evaluate(()=>{ const e=document.querySelector('#survBars .sv'); if(!e) return null; const cs=getComputedStyle(e), f=e.querySelector('b'); return {w:cs.width,h:cs.height,f:f?getComputedStyle(f).fontSize:null}; });
  out.relogioOculto=await pg.evaluate(()=>{ const c=document.querySelector('.chip.clockchip'); return c?getComputedStyle(c).display==='none':null; });
  out.mem=await pg.evaluate(()=>{ const p={id:7,name:'Eu'}, e={name:'Ana',mm:[{k:'a',o:7,d:1,v:2,s:3,f:'vi',c:''},{k:'h',o:7,d:1,v:-1,s:2,f:'ou',c:''},{k:'r',o:7,d:1,v:2,s:2,f:'vi',c:''},{k:'d',o:7,d:1,v:-1,s:1,f:'ou',c:''}]}; const S=__vila.S; e.mm.forEach(m=>m.d=S.day||1); const h=__vila.mem103(e,p); return {itens:(h.match(/<small>/g)||[]).length, ouviu:/Ouviu falar/.test(h), viu:/Viu que/.test(h)}; });
  out.ws=wsUrls.map(u=>u.replace(/sala=[^out.perf=await]*/,''));out.perf=await pg.evaluate(()=>typeof window.__vvPerf==='function');
  console.log(JSON.stringify(out,null,1)); console.log('erros',errs);
  const ok=out.urlSemChave&&out.wsSemChave&&out.entrada.frase&&out.toast.first==='A'&&out.toast.q===2&&out.toast.q2===2&&out.mem.itens===3&&out.mem.ouviu&&out.mem.viu&&!errs.length;
  console.log(ok?'OK parte103':'FALHOU parte103'); await b.close(); })();
