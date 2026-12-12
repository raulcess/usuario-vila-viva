// Teste com vários clientes (navegadores simulados) contra o servidor local.
const {chromium}=require('/usr/lib/node_modules/playwright'.replace('/usr/lib/node_modules/playwright','playwright'));
const URL_=process.env.URL||'http://localhost:3111/?visitante=1&sala=teste'+Date.now();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const b=await chromium.launch(); const errs=[]; const out={};
  const mk=async(tag)=>{ const c=await b.newContext({viewport:{width:900,height:600}}); const p=await c.newPage(); p.on('pageerror',e=>errs.push(tag+': '+e.message)); await p.addInitScript(()=>{localStorage.setItem('vila-viva-tut','1');}); await p.goto(URL_); return p; };
  const st=p=>p.evaluate(()=>{const v=window.__vila; return {role:v.role,lobby:v.lobby,remote:v.remote.length,ents:v.S?v.S.ents.length:0,day:v.S?v.S.day:0,ctrl:v.S?v.S.ctrl:0,seed:v.S?v.S.seed:0}; });
  const A=await mk('A'); await sleep(4500); out.A0=await st(A);
  await A.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#2a1c12',skin:'#f1c9a0',prof:'lenhador'})); await sleep(3500); out.A1=await st(A);
  const B=await mk('B'); await sleep(6000); out.B0=await st(B);
  await B.evaluate(()=>window.__vila.born({name:'Beto',fem:false,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(4000); out.B1=await st(B); out.A2=await st(A);
  // B anda; A (anfitrião) deve ver o controle remoto
  const pos=await B.evaluate(()=>{const v=window.__vila,p=v.me(); return {x:p.x,y:p.y,id:p.id}; });
  await B.keyboard.down('ArrowRight'); await sleep(1800); await B.keyboard.up('ArrowRight');
  const posB=await B.evaluate(()=>{const p=window.__vila.me(); return {x:p.x,y:p.y}; });
  const seenOnA=await A.evaluate(id=>{const e=window.__vila.S.ents.find(o=>o.id===id); return e?{x:e.x,y:e.y,st:e.state}:null; },pos.id);
  out.move={start:pos,B:posB,onA:seenOnA};
  // convidado envia chat -> host recebe
  await B.evaluate(()=>window.__vila.chat('oi pessoal')); await sleep(800);
  out.chatOnA=await A.evaluate(()=>window.__vila.chatMsgs().some(m=>/oi pessoal/.test(m.txt||m.text||JSON.stringify(m))));
  // tempo sincronizado
  out.dayA=(await st(A)).day; out.dayB=(await st(B)).day;
  // C entra depois e carrega o mundo
  const C=await mk('C'); await sleep(6000); out.C0=await st(C);
  // anfitrião sai -> alguém assume
  await A.context().close(); await sleep(5000); out.B2=await st(B); out.C1=await st(C);
  out.erros=errs;
  console.log(JSON.stringify(out,null,1));
  const ok=out.A1.role==='host'&&out.B0.role==='guest'&&out.B0.seed===out.A1.seed&&out.A2.remote>=1&&out.move.onA&&out.move.onA.x>=out.move.start.x&&out.chatOnA&&out.C0.role==='guest'&&out.C0.seed===out.A1.seed&&(out.B2.role==='host'||out.C1.role==='host')&&errs.length===0;
  console.log(ok?'OK mmo64':'FALHOU mmo64'); await b.close(); process.exit(0);
})();
