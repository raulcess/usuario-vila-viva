const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3903, SALA='b'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/b'+Date.now()}),stdio:'ignore'});
const W=+process.argv[2]||10;
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); await pg.evaluate(()=>{ ['jr71','mm160'].forEach(i=>{ const e=document.getElementById(i); if(e) e.remove(); }); }); return pg; };
 const h=await mk('Dona'), g=await mk('Beto'); await sleep(1500);
 await h.evaluate(()=>window.__vila.u186.lsCmd186('marcar')); await sleep(800);
 await h.evaluate(w=>{ const L=window.__vila.S.ls186; L.w=w-1; L.ph='respiro'; L.dec=0; L.u=Date.now()+300; },W); for(let i=0;i<40;i++){ await sleep(300); if(await h.evaluate(()=>!!window.__vila.S.animals.find(window.__vila.u188.isBoss188))) break; } await sleep(600);
 // leva o chefe para perto
 const info=await h.evaluate(()=>{ const V=window.__vila,S=V.S,a=S.animals.find(V.u188.isBoss188); return a?{k:a.kind,hp:a.hp,bh:S.ls186.bh}:null; }); console.log('chefe',JSON.stringify(info));
 const intro=[await h.evaluate(()=>!!document.getElementById('lsin196')),await g.evaluate(()=>!!document.getElementById('lsin196'))]; console.log('faixa host/convidado',intro);
 await sleep(400); await h.screenshot({path:'/home/claude/work/s196a.png'});
 // traz o chefe para o lado do jogador anfitrião
 await h.evaluate(()=>{ const V=window.__vila,S=V.S,a=S.animals.find(V.u188.isBoss188),p=S.ents.find(e=>e.id===S.ctrl); for(const [dx,dy] of [[2,0],[-2,0],[0,2],[0,-2],[3,0]]){ if(V.walkable(p.x+dx,p.y+dy)){ a.x=p.x+dx;a.y=p.y+dy;a.fx=a.x;a.fy=a.y;a.moveP=1;a.path=[]; break; } } });
 let tg=null; for(let i=0;i<50&&!tg;i++){ await sleep(200); tg=await h.evaluate(()=>{ const L=window.__vila.S.ls186; return L.tg&&L.tg.length?JSON.stringify(L.tg[0]):null; }); }
 console.log('aviso',tg, await h.evaluate(()=>{ const V=window.__vila,S=V.S,a=S.animals.find(V.u188.isBoss188),p=S.ents.find(e=>e.id===S.ctrl); return {a:[a.x,a.y,a.nx196,!!a.pend196],p:[p.x,p.y,p.state,p.inHome]}; })); await sleep(500); await h.screenshot({path:'/home/claude/work/s196b.png'});
 const gtg=await g.evaluate(()=>{ const L=window.__vila.S.ls186; return L&&L.tg?L.tg.length:-1; }); console.log('convidado vê aviso',gtg, await g.evaluate(()=>JSON.stringify(window.__vila.S.ls186&&{ph:window.__vila.S.ls186.ph,w:window.__vila.S.ls186.w})), await g.evaluate(()=>window.__vila.role));
 const bars=[await h.evaluate(()=>{ const o=document.getElementById('lsbb196'); return o?o.textContent:null; }),await g.evaluate(()=>{ const o=document.getElementById('lsbb196'); return o?o.textContent:null; })]; console.log('barras',bars);
 await sleep(2500); const p=await h.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {hp:p.hp,hurt:!!p.lsHurt}; }); console.log('jogador depois do golpe',p);
 console.log('ERROS',errs); await b.close(); srv.kill(); })();
