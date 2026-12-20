const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3923, SALA='i'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/i'+Date.now()}),stdio:'ignore'});
const F=[]; const chk=(c,t,d)=>{ console.log(c?'ok':'FALHA',t,d!==undefined?JSON.stringify(d).slice(0,300):''); if(!c) F.push(t); };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.c=c; pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4500); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); return pg; };
 const a=await mk('Ana'), g=await mk('Beto'), c3=await mk('Caio'); await sleep(1500);
 const place=pg=>pg.evaluate(()=>{ const V=window.__vila,S=V.S; let id=null; for(let r=4;r<30&&id==null;r++) for(let dy=-r;dy<=r&&id==null;dy++) for(let dx=-r;dx<=r&&id==null;dx++){ const x=S.center.x+dx,y=S.center.y+dy; let ok=true; for(let yy=-1;yy<3;yy++) for(let xx=-1;xx<3;xx++) if(!V.walkable(x+xx,y+yy)) ok=false; if(ok) id=V.u170.placeBld('poco',x,y); } return id; });
 const ids=[]; for(let i=0;i<4;i++){ ids.push(await place(a)); await sleep(300); } await sleep(2500);
 const nb=[await a.evaluate(()=>window.__vila.S.nextB),await g.evaluate(()=>window.__vila.S.nextB)]; chk(nb[0]===nb[1],'convidado sabe o próximo número de prédio',nb);
 // Lua: convidado Caio fica parado (vivendo sozinho) no fim e ainda ganha título
 await a.evaluate(()=>window.__vila.u186.lsCmd186('marcar')); await sleep(5000);
 await c3.evaluate(()=>{ window.__vila.S.ctrl; }); 
 // a dona sai: Beto ou Caio vira anfitrião
 await a.evaluate(()=>window.__vila.u186.lsApplyCmd186('sino',null,'x')); await sleep(2500);
 const tt=[await g.evaluate(()=>{ const S=window.__vila.S; return (S.ents.find(e=>e.id===S.ctrl).tt||[]).length; }),await c3.evaluate(()=>{ const S=window.__vila.S; return (S.ents.find(e=>e.id===S.ctrl).tt||[]).length; })]; console.log('titulos convidados',tt);
 const before=await g.evaluate(()=>Object.values(window.__vila.S.blds).map(b=>b.id+':'+b.type).sort().join(','));
 await a.c.close(); await sleep(9000);
 const nh=(await g.evaluate(()=>window.__vila.role))==='host'?g:c3; const other=nh===g?c3:g;
 const nid=await place(nh); await sleep(2500);
 const after=await nh.evaluate(()=>Object.values(window.__vila.S.blds).map(b=>b.id+':'+b.type).sort().join(','));
 chk(!ids.includes(nid)&&before.split(',').every(x=>after.includes(x)),'novo anfitrião não reaproveita número de prédio e nada some',{nid,ids});
 const eid=await nh.evaluate(()=>{ const S=window.__vila.S; const ids=new Set(S.ents.map(e=>e.id)); const n=S.nextId; return [n,ids.has(n)]; }); chk(!eid[1],'próximo número de pessoa está livre',eid);
 const oa=await nh.evaluate(()=>{ const S=window.__vila.S; const ids=S.animals.map(a=>a.id); return ids.length?Math.max(...ids):0; });
 const og=await other.evaluate(()=>Object.values(window.__vila.S.blds).map(b=>b.id+':'+b.type).sort().join(',')); chk(og===after,'o outro convidado tem os mesmos prédios',[og.length,after.length]);
 chk(errs.length===0,'sem erros',errs); console.log('FALHAS',F.length); await b.close(); srv.kill(); })();
