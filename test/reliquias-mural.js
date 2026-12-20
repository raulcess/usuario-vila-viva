const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3932, SALA='g1'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/g1'+Date.now()}),stdio:'ignore'});
const F=[]; const chk=(c,t,d)=>{ console.log(c?'ok':'FALHA',t,d!==undefined?JSON.stringify(d).slice(0,320):''); if(!c) F.push(t); };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4500); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),n=nm); await sleep(2500); return pg; };
 const h=await mk('Ana'), g=await mk('Beto'); await sleep(1500);
 // chefes: um para cada (dropam sempre no teste)
 const ids=await h.evaluate(()=>{ const V=window.__vila,S=V.S; S.day=20; const a1=V.spawnMon('javali',true), a2=V.spawnMon('slime',true); return [a1&&a1.id,a2&&a2.id]; }); await sleep(2500);
 const kill=async(pg,id)=>pg.evaluate(id=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),a=S.animals.find(o=>o.id===id); if(!a) return 'sem'; const r0=Math.random; Math.random=()=>0.01; try{ a.hp=.1; V.u197.hit(id); }finally{ Math.random=r0; } return {items:p.items.filter(k=>V.u201.BOSS&&Object.values(V.u201.BOSS).some(b=>b.item===k)),rh:(p.rh||[]).filter(r=>r.b)}; },id);
 const kh=await kill(h,ids[0]); const kg=await kill(g,ids[1]); console.log('anfitrião',JSON.stringify(kh)); console.log('convidado',JSON.stringify(kg));
 chk(kh.rh&&kh.rh[0]&&kh.rh[0].b&&kh.rh[0].w==='Ana'&&kh.rh[0].v,'relíquia guarda chefe, quem derrotou e a vila',kh.rh);
 chk(kg.rh&&kg.rh[0]&&kg.rh[0].b,'convidado também tem a história da relíquia',kg.rh);
 await sleep(14000);
 const mf=await h.evaluate(()=>window.__vila.S.mf211); chk(mf&&mf.length>=2,'mural dos feitos junta as relíquias de todos',mf);
 const gm=await g.evaluate(()=>window.__vila.S.mf211); chk(gm&&gm.length>=2,'convidado vê o mural',gm&&gm.length);
 // herança mantém a história do chefe
 const inh=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const k=p.rh.find(r=>r.b).k; const H={name:'Filha',rh:[]}; V.u211.rh.pass(p,H,k); const c=V.u211.rh.clean(JSON.parse(JSON.stringify(H.rh))); return c; }); chk(inh[0]&&inh[0].b&&inh[0].o==='Ana'&&inh[0].g===1,'na herança a relíquia continua contando quem venceu o chefe',inh);
 // tela: aba Eventos mostra mural e relíquias
 const ev=await h.evaluate(()=>{ const html=window.__vila.u211.mfHTML211()+window.__vila.u211.rh.html(window.__vila.me?window.__vila.me():window.__vila.S.ents.find(e=>e.id===window.__vila.S.ctrl)); return /Mural dos feitos/.test(html)&&/Relíquias de chefe/.test(html); }); chk(ev,'aba Eventos mostra mural e relíquias');
 chk(errs.length===0,'sem erros',errs); console.log('FALHAS',F.length); await b.close(); srv.kill(); })();
