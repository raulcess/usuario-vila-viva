const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3908, SALA='c'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/c'+Date.now()}),stdio:'ignore'});
const F=[]; const chk=(c,t,d)=>{ console.log(c?'ok':'FALHA',t,d!==undefined?JSON.stringify(d).slice(0,200):''); if(!c) F.push(t); };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[]; const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(()=>window.__vila.born({name:'Dona',fem:true,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(2500); await pg.evaluate(()=>{ ['jr71','mm160'].forEach(i=>{ const e=document.getElementById(i); if(e) e.remove(); }); });
 await pg.keyboard.press('Escape'); await sleep(500); let has=await pg.evaluate(()=>!!document.getElementById('cfg86')); if(!has){ await pg.click('text=⚙'); await sleep(500); }
 const secs=async()=>pg.evaluate(()=>[...document.querySelectorAll('#cfg86 .sec')].map(x=>x.textContent));
 const tabs=await pg.evaluate(()=>[...document.querySelectorAll('#cfg86 [data-cfgt]')].map(x=>x.textContent)); chk(tabs.join()==='Geral,Som,Imagem,Teclas','abas da configuração',tabs);
 let g=await secs(); chk(!g.some(x=>/Lua|live|Festa/.test(x)),'Geral sem eventos',g); await pg.screenshot({path:'/home/claude/work/s199a.png'});
 for(const t of ['som','imagem','teclas']){ await pg.click(`#cfg86 [data-cfgt="${t}"]`); await sleep(300); console.log(t, (await secs()).join(' | ')); }
 await pg.click('#cfg86 [data-cfgt="imagem"]'); await sleep(200); await pg.click('#cfg86 [data-ls190="1"]'); await sleep(200); chk(await pg.evaluate(()=>JSON.parse(localStorage.getItem('vila-viva-prefs')).ls190===1),'efeitos suaves salvo e continua na aba Imagem', await pg.evaluate(()=>document.querySelector('#cfg86 [data-cfgt][aria-selected="true"]').textContent));
 await pg.screenshot({path:'/home/claude/work/s199b.png'});
 await pg.click('#cfg86 [data-cfgt="geral"]'); await sleep(200); await pg.click('#cfg86 [data-ev199]'); await sleep(600);
 const ev=await pg.evaluate(()=>{ const b=document.getElementById('sheetBody'); return b&&!document.getElementById('sheet').hidden?b.textContent.slice(0,300):null; }); chk(ev&&/Lua de Sangue/.test(ev)&&/Festa aberta|Modo live/.test(ev),'aba Eventos no menu Vila',ev);
 await pg.screenshot({path:'/home/claude/work/s199c.png'});
 await pg.click('#sheetBody [data-lsopen199]'); await sleep(800); chk(await pg.evaluate(()=>!!document.getElementById('lsp186')),'botão abre o painel da Lua');
 chk(errs.length===0,'sem erros',errs); console.log('FALHAS',F.length); await b.close(); srv.kill(); })();
