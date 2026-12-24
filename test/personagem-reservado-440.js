// Parte 440: o personagem de uma conta fica reservado para ela, mesmo fora da vila
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path'), fs=require('fs'), crypto=require('crypto'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=4400+Math.floor(Math.random()*400)*10, B='http://localhost:'+PORT, DATA='/tmp/vre'+Date.now();
let ok=0,n=0; const T=(c,l,x)=>{ n++; if(c) ok++; console.log((c?'ok  ':'FALHA ')+l,c?'':JSON.stringify(x)); };
const kv=k=>path.join(DATA,'kv__'+crypto.createHash('sha1').update(k).digest('hex').slice(0,20)+'.json'), le=k=>{ try{ return JSON.parse(fs.readFileSync(kv(k),'utf8')); }catch(e){ return null; } };
let SRV; const liga=async()=>{ SRV=spawn('node',['server.js'],{cwd:path.join(__dirname,'..'),env:Object.assign({},process.env,{PORT,DATA_DIR:DATA,UPSTASH_REDIS_REST_URL:'',GAME_FILE:process.argv[2]||''}),stdio:['ignore','ignore','inherit']}); await sleep(1400); }, desliga=()=>new Promise(r=>{ SRV.once('exit',r); SRV.kill('SIGTERM'); });
(async()=>{ await liga(); const b=await chromium.launch(), errs=[];
 const conta=async nick=>(await (await fetch(B+'/api/registrar',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nick,senha:'segredo-'+nick})})).json()).tok;
 const abre=async(tok,sala='res')=>{ const p=await (await b.newContext({viewport:{width:1000,height:640}})).newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.addInitScript(t=>{ localStorage.setItem('vila-viva-tut','1'); if(t) localStorage.setItem('vila-tok',t); },tok); await p.goto(B+'/?sala='+sala+(tok?'':'&visitante=1')); await p.waitForFunction(()=>window.__vila&&window.__vila.S&&window.__vila.S.ents.length&&['host','guest'].includes(window.__vila.role),null,{timeout:40000}); await sleep(2500); return p; };
 const st=p=>p.evaluate(()=>{ const v=window.__vila; return {lobby:v.lobby,id:v.S.ctrl,txt:(document.getElementById('ecard')||{}).innerText||'',cont:+((document.querySelector('#ecard [data-cont]')||{dataset:{}}).dataset.cont||0)}; });
 const lista=(p,id)=>p.evaluate(id=>{ const v=document.querySelector('#ecard [data-etab="como"]'); if(v) v.click(); const l=document.querySelector('#ecard [data-etab="assumir"]'); if(l) l.click(); return {pode:!!document.querySelector(`#ecard [data-as="${id}"]`),txt:document.getElementById('ecard').innerText}; },id);
 const assume=async(p,id)=>{ const r=await lista(p,id); if(r.pode) await p.evaluate(id=>document.querySelector(`#ecard [data-as="${id}"]`).click(),id); await sleep(2600); return r.pode; };
 const fecha=p=>p.context().close();
 const [tA,tB,tC]=[await conta('Dona'),await conta('Beto'),await conta('Caio')];
 let z=await abre(tB), a=await abre(tA); // z segura a sala
 await a.evaluate(()=>window.__vila.born({name:'Dalva',fem:true,hair:'#222',skin:'#c68642',prof:'coletor',sn:'Reis'})); await sleep(4000); const id=(await st(a)).id; T(id>0,'Dona chega com personagem novo',id);
 await fecha(a); await sleep(2500);
 let r=await lista(z,id); T(!r.pode&&/Reservado/.test(r.txt),'com a dona fora, ninguém pode assumir',[r.pode,/Dalva/.test(r.txt)]);
 await z.evaluate(id=>window.__vila.u440&&window.__vila.u440.enterAs(id),id); await sleep(500); let s=await st(z); T(s.lobby,'nem chamando direto',s.lobby);
 const NP=(await z.evaluate(()=>window.__vila.S.ents.filter(e=>e.age>=18).map(e=>e.id))).filter(x=>x!==id); T(await assume(z,NP[0]),'morador sem dono continua livre');
 // visitante que entra antes do aviso do servidor também não fica
 let v=await abre(null); r=await lista(v,id); T(!r.pode,'visitante não assume personagem reservado'); await v.evaluate(id=>{ const V=window.__vila; V.u410.setAuto(false); },id); await fecha(v);
 a=await abre(tA); s=await st(a); T(s.cont===id,'a dona volta e vê Continuar',[s.cont,id]); await a.evaluate(()=>document.querySelector('#ecard [data-cont]').click()); await sleep(2500); s=await st(a); T(!s.lobby&&s.id===id,'e segue com o mesmo personagem',[s.lobby,s.id]);
 await sleep(3000); await fecha(a); await sleep(500); await fecha(z); await sleep(3000);
 // servidor reinicia
 await desliga(); const D=le('vila:res:@donos'); T(D&&D.e[id]&&Object.keys(D.e).length===2,'reservas gravadas fora dos documentos da vila',D); await liga();
 z=await abre(tB); s=await st(z); T(s.cont===NP[0],'Beto volta ao morador que escolheu',[s.cont,NP[0]]); r=await lista(z,id); T(!r.pode,'reserva continua depois de reiniciar o servidor'); 
 // até três por conta: o quarto libera o mais antigo
 const jog=await abre(tC); const livres=NP.slice(1,5); let fez=0; for(const x of livres){ if(await jog.evaluate(()=>window.__vila.lobby)){ if(await assume(jog,x)) fez++; } else { await jog.evaluate(x=>{ const V=window.__vila; V.takeControl?V.takeControl(x):V.u440.enterAs(x); },x); fez++; } await sleep(4500); }
 r=await lista(z,livres[0]); const r2=await lista(z,livres[3]); T(fez===4&&r.pode&&!r2.pode,'cada conta reserva até três; o quarto libera o mais antigo',[fez,r.pode,r2.pode,livres]);
 await fecha(jog); await fecha(z); await sleep(2500);
 // conta de antes desta parte: tem ligação e a sala ainda não tem registro de donos
 await desliga(); try{ fs.unlinkSync(kv('vila:res:@donos')); }catch(e){} await liga(); a=await abre(tA); s=await st(a); T(s.cont===id,'conta antiga continua com o personagem',[s.cont,id]); v=await abre(null); r=await lista(v,id); T(!r.pode,'e passa a ter a reserva ao entrar');
 await fecha(v); await fecha(a); await sleep(2500);
 // vila recomeçada: os números mudam de dono, a reserva antiga não vale
 await desliga(); const f=path.join(DATA,'res__world_state.json'), W=JSON.parse(fs.readFileSync(f,'utf8')); const f2=path.join(DATA,'res__world_tiles.json'); const o=le('vila:res:@donos'); o.seed=(W.seed|0)+7; fs.writeFileSync(kv('vila:res:@donos'),JSON.stringify(o)); await liga();
 z=await abre(tB); r=await lista(z,id); T(r.pode,'em mundo novo a reserva antiga não prende morador nenhum',[W.seed,le('vila:res:@donos')]); await fecha(z);
 T(!errs.length,'sem erros',errs.slice(0,3)); console.log(`personagem-reservado-440: ${ok}/${n}`); await b.close(); SRV.kill(); process.exit(ok===n?0:1); })().catch(e=>{ try{ SRV&&SRV.kill(); }catch(x){} console.log('ERRO',e.message.slice(0,500)); process.exit(1); });
