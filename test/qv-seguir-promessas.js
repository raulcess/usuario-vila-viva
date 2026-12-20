const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:700}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(2500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(1500);
 // seguir
 const tgt=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const e=S.ents.filter(o=>o.id!==p.id&&!o.inHome&&o.state!=='sleep').filter(o=>{ const d=Math.hypot(o.x-p.x,o.y-p.y); return d>=6&&d<=20; })[0]; if(!e) return null; V.u215.fol215(e); return {id:e.id,d0:Math.hypot(e.x-p.x,e.y-p.y)}; });
 await sleep(6000);
 const st=await pg.evaluate(id=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl),e=S.ents.find(o=>o.id===id); return {fol:!!window.__vila.u215.FOL,d:Math.hypot(e.x-p.x,e.y-p.y),why:document.getElementById('toast').textContent}; },tgt.id);
 chk(st.d<=Math.min(3,tgt.d0-3),'seguir aproxima da pessoa (ou para com motivo)',{d0:tgt.d0,...st});
 await pg.keyboard.down('KeyD'); await sleep(120); await pg.keyboard.up('KeyD'); await sleep(300);
 chk(!(await pg.evaluate(()=>!!window.__vila.u215.FOL)),'andar com tecla para de seguir');
 // promessas
 const pm=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const e=S.ents.find(o=>o.id!==p.id&&o.age>=18); S.reqs=S.reqs||[]; S.reqs.push({id:9901,eid:e.id,k:'traz',res:'madeira',n:3,why:'consertar a cerca',m:5,until:(S.day|0)+2,pm:{by:p.id,d:S.day|0}}); p.bag.madeira=5; const h=V.u215.cadReqHTML(p); const ax=V.u215.axHTML73(e,p); return {list:/Suas promessas \(1\/2\)/.test(h)&&/faltam 2 dias/.test(h)&&/pronto para entregar/.test(h), ficha:/Você prometeu ajudar/.test(ax), why:ax.match(/<small style="opacity:.95">([^<]*)/)[1]}; });
 chk(pm.list,'caderno mostra promessa com prazo e estado',pm); chk(pm.ficha,'ficha da pessoa mostra a promessa'); chk(/motivo|Confia|confiar/.test(pm.why),'frase simples de confiança',pm.why);
 const w2=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const e=S.ents.find(o=>o.id!==p.id&&o.age>=18); e.mm=[{k:'a',o:p.id,d:S.day|0,v:2,s:3,f:'vi',c:''}]; e.rt=e.rt||{}; e.rt[p.id]=[30,5]; return V.u215.why215(e,p); });
 chk(/Confia em você porque você ajudou/.test(w2),'confiança ligada à lembrança',w2);
 // menu de contexto tem Seguir sobre pessoa
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
