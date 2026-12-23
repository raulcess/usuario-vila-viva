const etapa=async(pg,k)=>{ await pg.evaluate(k=>{ const b=document.querySelector(`[data-step326="${k}"]`); if(b) b.click(); },k); await new Promise(r=>setTimeout(r,250)); }; // Parte 326: entrada em etapas
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT:3971,DATA_DIR:'/tmp/t223-'+Date.now()}),stdio:'ignore'}); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1100,height:800}}); const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await sleep(1500); await pg.goto('http://localhost:3971/?visitante=1&sala=cria'+Date.now()); await sleep(4000);
 const tab=await pg.evaluate(()=>{ const t=document.querySelector('[data-etab="nascer"]'); if(t) t.click(); return !!document.getElementById('bornName'); }); await sleep(300);
 chk(tab,'tela de chegada aberta');
 chk(await pg.locator('[data-ball223]').count()===1,'botão Tudo aleatório na etapa de aparência');
 await pg.fill('#bornName','Zuleica'); await pg.fill('#bornSn','Prado'); await sleep(200); await etapa(pg,'oficio');
 await pg.click('.fam254:has-text("da Floresta")').catch(()=>{}); await sleep(200); await pg.click('.famd254 [data-bprof="pescador"]').catch(()=>{}); await sleep(200);
 await pg.screenshot({path:'/home/claude/work/t223-criar.png'});
 await pg.reload(); await sleep(4000); await pg.evaluate(()=>{ const t=document.querySelector('[data-etab="nascer"]'); if(t) t.click(); }); await sleep(300);
 const v0=await pg.evaluate(()=>({n:document.getElementById('bornName').value,s:document.getElementById('bornSn').value})); await etapa(pg,'oficio'); const v=Object.assign(v0,await pg.evaluate(()=>({prof:(document.querySelector('[data-bprof][aria-selected="true"]')||{}).dataset}))); await etapa(pg,'visual');
 chk(v.n==='Zuleica'&&v.s==='Prado','nome e sobrenome voltam depois de recarregar',v);
 chk(v.prof&&v.prof.bprof==='pescador','profissão escolhida volta',v.prof);
 const before=await pg.evaluate(()=>JSON.stringify(window.__vila.u223.born)); let changed=false; for(let i=0;i<3&&!changed;i++){ await pg.click('[data-ball223]'); await sleep(150); changed=(await pg.evaluate(()=>JSON.stringify(window.__vila.u223.born)))!==before; }
 chk(changed,'Tudo aleatório muda o personagem');
 await etapa(pg,'como'); chk(await pg.locator('[data-quick223]').count()===1,'Entrar já fica na primeira etapa'); await pg.click('[data-quick223]'); await sleep(1500);
 const st=await pg.evaluate(()=>({lobby:!document.getElementById('entry').hidden, ctrl:!!window.__vila.S.ctrl, draft:localStorage.getItem('vila-born223')}));
 chk(!st.lobby&&st.ctrl&&!st.draft,'Entrar já entra na vila e apaga o rascunho',st);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
