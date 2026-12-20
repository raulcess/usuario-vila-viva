const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3931, SALA='g0'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/g0'+Date.now()}),stdio:'ignore'});
const F=[]; const chk=(c,t,d)=>{ console.log(c?'ok':'FALHA',t,d!==undefined?JSON.stringify(d).slice(0,300):''); if(!c) F.push(t); };
const TH=process.argv[2]||'';
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4500); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); return pg; };
 const h=await mk('Ana'), g=await mk('Beto'); await sleep(1500);
 if(TH==='frio') await h.evaluate(()=>{ window.__vila.S.season=3; });
 await h.evaluate(()=>window.__vila.u186.lsCmd186('marcar')); await sleep(2500);
 if(TH&&TH!=='frio') await h.evaluate(t=>{ window.__vila.S.ls186.th209=t; },TH);
 const th=await h.evaluate(()=>{ const S=window.__vila.S; return {th:S.ls186.th209,log:S.log.slice(0,4).map(l=>l.txt).filter(t=>/Lua de Sangue desta noite/.test(t))}; }); chk(th.th&&(th.log.length||TH),'tema da noite escolhido e anunciado',th);
 const pl=await h.evaluate(()=>{ const V=window.__vila,S=V.S; const T=V.u210.TH210[S.ls186.th209]; let n=0,tot=0; for(let i=0;i<20;i++){ const q=V.u186.lsPlan186?0:0; } return T.k; });
 // força onda 7 e acompanha
 await h.evaluate(()=>{ const L=window.__vila.S.ls186; L.w=6; L.ph='respiro'; L.dec=0; L.u=Date.now()+300; }); await sleep(1500);
 const q=await h.evaluate(()=>{ const S=window.__vila.S,L=S.ls186; return {q:L.q.slice(),w:L.w,ph:L.ph}; }); const tk=await h.evaluate(()=>{ const V=window.__vila; return V.u210.TH210[V.S.ls186.th209].k; });
 const seen=new Set(); for(let i=0;i<20;i++){ await sleep(700); (await h.evaluate(()=>window.__vila.S.animals.filter(window.__vila.u186.isLs186).map(a=>a.kind))).forEach(k=>seen.add(k)); }
 chk(tk.some(k=>seen.has(k)),'criaturas do tema aparecem na onda',{tema:tk,vistos:[...seen]});
 const gk=await g.evaluate(()=>window.__vila.S.animals.filter(window.__vila.u186.isLs186).map(a=>a.kind)); const hk=await h.evaluate(()=>window.__vila.S.animals.filter(window.__vila.u186.isLs186).map(a=>a.kind)); chk(gk.filter(k=>/javali|coruja|sapo|mosquitos|lobo|yeti|toupeira|mineiro/.test(k)).length>=hk.filter(k=>/javali|coruja|sapo|mosquitos|lobo|yeti|toupeira|mineiro/.test(k)).length-2,'convidado vê as criaturas do tema',{gk:gk.length,hk:hk.length});
 if(tk.includes('ls_toupeira')){ const tp=await h.evaluate(()=>{ const V=window.__vila,S=V.S,B=S.ls186.st.find(s=>s.k==='estandarte'); return S.animals.filter(a=>a.kind==='ls_toupeira').map(a=>Math.round(Math.hypot(a.x-B.x,a.y-B.y))); }); console.log('toupeiras dist estandarte',tp); }
 // termina na onda 6+ com o sino e confere título do tema
 await h.evaluate(()=>{ const V=window.__vila,S=V.S,L=S.ls186; L.q=[]; S.animals.filter(V.u186.isLs186).slice().forEach(a=>S.animals.splice(S.animals.indexOf(a),1)); }); await sleep(3000); await h.evaluate(()=>window.__vila.u186.lsApplyCmd186('sino',null,'x')); await sleep(3500);
 const tt=await g.evaluate(()=>{ const S=window.__vila.S; return (S.ents.find(e=>e.id===S.ctrl).tt||[]).map(t=>t.t); }); chk(tt.some(t=>/Vigia/.test(t)),'título do tema para o convidado',tt);
 const left=await h.evaluate(()=>window.__vila.S.animals.filter(window.__vila.u186.isLs186).length); chk(left===0,'nenhuma criatura rubra sobra no fim',left);
 chk(errs.length===0,'sem erros',errs); console.log('FALHAS',F.length); await b.close(); srv.kill(); })();
