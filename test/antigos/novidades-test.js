// Parte 109: atalhos para novidades no Caderno, marca como visto e some.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:800}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1')); await pg.goto('file://'+(process.argv[2]||'/home/claude/vila/vila-viva.html')); await sleep(1500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(1200);
 const r=await pg.evaluate(async()=>{ const V=window.__vila, sl=ms=>new Promise(r=>setTimeout(r,ms)), out={}; out.n0=V.d108.disc108Left().length;
  V.p106.openSheet('caderno','pedidos'); await sl(300); const body=()=>document.getElementById('sheetBody').innerText; out.secao=/Para descobrir/.test(body()); out.primeiro=(document.querySelector('[data-disc108]')||{}).dataset?.disc108;
  document.querySelector('[data-disc108]').click(); await sl(300); out.abriu=document.querySelector('#tabs [aria-selected="true"]')?.dataset.tab; out.n1=V.d108.disc108Left().length;
  V.p106.openSheet('vila','moradores'); await sl(200); const t=document.querySelector('#tabs [data-tab="relacoes"]'); if(t) t.click(); await sl(200); out.n2=V.d108.disc108Left().length;
  V.p106.openSheet('vila','guia'); await sl(200); out.guia=/Tudo o que a vila tem/.test(body()); return out; });
 await pg.evaluate(()=>window.__vila.p106.openSheet('caderno','pedidos')); await sleep(400); await pg.screenshot({path:'/tmp/claude-0/-home-claude/4eb15357-253f-5a1e-9286-fdd904f1ac26/scratchpad/disc108.png'});
 console.log(JSON.stringify(r)); console.log('erros',errs); const ok=r.n0>=4&&r.secao&&r.primeiro==='conselho'&&r.abriu==='conselho'&&r.n1===r.n0-1&&r.n2===r.n1-1&&r.guia&&!errs.length;
 console.log(ok?'OK novidades':'FALHOU novidades'); await b.close(); })();
