const {chromium}=require('playwright'); const {spawn}=require('child_process'); const http=require('http'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
const PORT=+(process.argv[2]||3961), SALA='codigo'+(Date.now()%10000);
const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/t219-'+Date.now()}),stdio:'ignore'});
const get=u=>new Promise(r=>http.get('http://localhost:'+PORT+u,res=>{ r({st:res.statusCode,loc:res.headers.location}); res.resume(); }).on('error',e=>r({err:e.message})));
(async()=>{ await sleep(1500);
 const g=await get('/v/'+SALA); chk(g.st===302&&g.loc==='/?sala='+SALA,'link curto /v/<código> leva para a sala',g);
 const g2=await get('/v/'+encodeURIComponent('Ção <x>')); chk(g2.st===302&&/^\/\?sala=[\w-]*$/.test(g2.loc||''),'código estranho vira nome seguro',g2);
 const b=await chromium.launch(); const errs=[];
 const c1=await b.newContext({viewport:{width:1000,height:700}}); const A=await c1.newPage(); A.on('pageerror',e=>errs.push('A:'+e.message));
 await A.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"snd":0}'); });
 await A.goto(`http://localhost:${PORT}/v/${SALA}?x=1`); await sleep(500); chk(new URL(A.url()).searchParams.get('sala')===SALA,'navegador segue o link curto',A.url());
 await A.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(3000); for(let w=0;w<40;w++){ if(['host','guest'].includes(await A.evaluate(()=>window.__vila.role))) break; await sleep(500); }
 await A.evaluate(()=>window.__vila.born({name:'Hana',fem:true,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(1500);
 const link=await A.evaluate(()=>window.claude.link()); chk(link.endsWith('/v/'+SALA),'Convidar copia o link curto',link);
 const row=await A.evaluate(()=>{ const p=window.__vila.S.ents.find(e=>e.id===window.__vila.S.ctrl); return window.__vila.u219.salaHTML106(p); }); chk(row.includes('Código da sala')&&row.includes(SALA)&&row.indexOf('Código da sala')>row.indexOf('Quem está na vila agora'),'código aparece na lista Quem está');
 // amigo entra pelo código no lobby
 const c2=await b.newContext({viewport:{width:1000,height:700}}); const B=await c2.newPage(); B.on('pageerror',e=>errs.push('B:'+e.message));
 await B.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"snd":0}'); });
 await B.goto(`http://localhost:${PORT}/?visitante=1`); await sleep(3500); await B.getByText('Trocar de vila').first().click(); await sleep(2000);
 const inp=B.locator('input[aria-label="Código da sala"]'); chk(await inp.count()===1,'lobby tem Entrar com código');
 await inp.fill('nao-existe-xyz'); await inp.press('Enter'); await sleep(300); const er=await B.evaluate(()=>[...document.querySelectorAll('.err')].map(e=>e.textContent).join('|'));
 chk(/Não achei a sala/.test(er),'código errado avisa sem criar vila',er);
 await inp.fill('  '+SALA.toUpperCase()+' '); await inp.press('Enter'); await sleep(4000);
 chk(new URL(B.url()).searchParams.get('sala')===SALA,'código certo entra na sala do amigo (maiúsculas e espaços ignorados)',B.url());
 await B.screenshot({path:'/home/claude/work/t219-b.png'});
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
