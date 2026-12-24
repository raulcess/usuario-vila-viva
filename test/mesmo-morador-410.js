// Parte 410: um personagem, uma pessoa. Duas pessoas no mesmo morador, dono parado e volta do dono
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=4100+Math.floor(Math.random()*400)*10, B='http://localhost:'+PORT;
let ok=0,n=0; const T=(c,l,x)=>{ n++; if(c) ok++; console.log((c?'ok  ':'FALHA ')+l,c?'':JSON.stringify(x)); };
let SRV; (async()=>{ SRV=spawn('node',['server.js'],{cwd:path.join(__dirname,'..'),env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/vmm'+Date.now(),UPSTASH_REDIS_REST_URL:'',GAME_FILE:process.argv[2]||''}),stdio:'ignore'}); await sleep(1300); const b=await chromium.launch(), errs=[];
 const nova=async()=>{ const p=await (await b.newContext({viewport:{width:1000,height:640}})).newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.addInitScript(()=>localStorage.setItem('vila-viva-tut','1')); await p.goto(B+'/?visitante=1&sala=mesmo'); await p.waitForFunction(()=>window.__vila&&window.__vila.S&&window.__vila.S.ents.length,null,{timeout:30000}); await p.waitForFunction(()=>['host','guest'].includes(window.__vila.role),null,{timeout:30000}); await sleep(2500); return p; };
 const st=p=>p.evaluate(()=>{ const v=window.__vila; return {role:v.role,lobby:v.lobby,id:v.S.ctrl,txt:(document.getElementById('ecard')||{}).innerText||''}; });
 // clica no botão da lista, como a pessoa faria; o clique dos dois sai no mesmo instante
 const escolhe=(p,id)=>p.evaluate(id=>{ document.querySelector('#ecard [data-etab="assumir"]')?.click(); const x=document.querySelector(`#ecard [data-as="${id}"]`); if(!x) return false; x.click(); return true; },id);
 const a=await nova(), g1=await nova(), g2=await nova();
 const ids=await a.evaluate(()=>window.__vila.S.ents.filter(e=>e.age>=18).map(e=>e.id)); T(ids.length>=4,'vila com moradores para escolher',ids);
 const par=async(l,p,q,id)=>{ const c=await Promise.all([escolhe(p,id),escolhe(q,id)]); T(c[0]&&c[1],l+': os dois clicam no mesmo morador',c); await sleep(4000); const s=[await st(p),await st(q)]; const dentro=s.filter(x=>!x.lobby&&x.id===id).length; T(dentro===1,l+': só um fica com o morador',s.map(x=>[x.role,x.lobby,x.id])); const f=s.find(x=>x.lobby); T(!!f&&/já está vivendo/.test(f.txt),l+': o outro volta para a entrada com o aviso',f&&f.txt.slice(0,200)); return s; };
 let s=await par('dois convidados',g1,g2,ids[1]); const perdeu=s[0].lobby?g1:g2, ganhou=s[0].lobby?g2:g1;
 T(!(await escolhe(perdeu,ids[1])),'o morador ocupado não aparece mais para escolher'); 
 s=await par('anfitrião e convidado',a,perdeu,ids[2]); T(s[0].lobby===false&&s[0].id===ids[2],'entre os dois, fica o anfitrião',s.map(x=>[x.role,x.lobby]));
 T(await escolhe(perdeu,ids[3]),'quem voltou escolhe outro morador'); await sleep(2500); let x=await st(perdeu); T(!x.lobby&&x.id===ids[3],'e joga normalmente',[x.lobby,x.id]);
 // dono parado ("vivendo sozinho") não perde o personagem
 const id1=(await st(ganhou)).id; await ganhou.evaluate(()=>{ window.__vila.auto=true; if(window.__vila.u410) window.__vila.u410.setAuto(true); }); await sleep(2500);
 const novo=await nova(); T(!(await escolhe(novo,id1)),'personagem de quem está parado não pode ser assumido',id1);
 await sleep(1500); await ganhou.keyboard.press('ArrowLeft'); await sleep(2500); x=await st(ganhou); const y=await st(novo); T(!x.lobby&&x.id===id1&&!(y.id===id1&&!y.lobby),'o dono volta e segue com o mesmo personagem',[x.lobby,x.id,y.lobby,y.id]);
 // dono sai da sala: o morador fica livre de novo
 await ganhou.context().close(); await sleep(3000); T(await escolhe(novo,id1),'quando o dono sai da sala, o morador volta para a lista');
 T(!errs.length,'sem erros',errs.slice(0,3)); console.log(`mesmo-morador-410: ${ok}/${n}`); await b.close(); SRV.kill(); process.exit(ok===n?0:1); })().catch(e=>{ try{ SRV&&SRV.kill(); }catch(x){} console.log('ERRO',e.message.slice(0,500)); process.exit(1); });
