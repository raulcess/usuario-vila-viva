const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3806, SALA='p2'+Date.now(), DATA='/tmp/p2'+Date.now(); let srv; const start=()=>{ srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:DATA}),stdio:'ignore'}); };
(async()=>{ start(); await sleep(1500); const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:780}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-tips144','{"dt":1}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2500); await pg.evaluate(()=>{ const j=document.getElementById('jr71'); if(j) j.remove(); });
 const o={};
 // casa própria
 o.casa=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,U=V.u173,p=S.ents.find(e=>e.id===S.ctrl); let h=null; const W=Math.round(Math.sqrt(S.ground.length)); for(let r=4;r<20&&!h;r++) for(let dy=-r;dy<=r&&!h;dy++) for(let dx=-r;dx<=r&&!h;dx++){ const x=p.x+dx,y=p.y+dy; let ok=true; for(let yy=0;yy<3;yy++) for(let xx=0;xx<3;xx++) if(!V.walkable(x+xx,y+yy)) ok=false; if(ok){ const id=V.u170.placeBld('casa',x,y); h=S.blds[id]; } } if(!h) return 'sem casa'; h.own=p.id; h.ownN=p.name; h.decor=[{x:1,y:2,k:'sofa'},{x:2,y:2,k:'tapete'},{x:3,y:3,k:'mesa'},{x:1,y:0,k:'luminaria'}]; const c0=U.comfortOf(h); U.setSheet(h); U.ist173Cmd(p,'f:4'); U.ist173Cmd(p,'w:2'); const c1=U.comfortOf(h); return {id:h.id,c0,c1,amb:U.amb173(h).filter(a=>a.ok).map(a=>a.n),hj:U.houseJoy173()}; });
 // entrar na casa para ver o piso
 await pg.evaluate(id=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),h=S.blds[id]; p.x=h.x+(h.w>>1); p.y=h.y+h.h; p.fx=p.x; p.fy=p.y; p.face=[0,-1]; },o.casa.id); await pg.evaluate(id=>window.__vila.u173.enter(window.__vila.S.blds[id]),o.casa.id); await sleep(1500);
 o.inside=await pg.evaluate(()=>!!window.__vila.S.inside); await pg.screenshot({path:'/tmp/s173in.png'}); await pg.keyboard.press('Escape'); await sleep(300);
 // mercado
 o.mk0=await pg.evaluate(async()=>{ const U=window.__vila.u173; U.mkRep174('trigo',280); U.mkRep174('mel',-250); await U.mkSync174(); return {p:U.MK174().p,n:U.MK174().n,gt:U.gm174('trigo'),gm:U.gm174('mel')}; });
 o.api=await pg.evaluate(async()=>{ const r=await fetch('/api/mercado'); return r.json(); });
 // aposentar
 o.ap=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,U=V.u173,p=S.ents.find(e=>e.id===S.ctrl); p.age=52; const k=S.ents.find(e=>e.id!==p.id&&e.age>=20); k.par=[p.id]; p.bag.moedas=100; const hr=U.heir(p); const html=U.ap175HTML(p); U.ap175Cmd(p,'ask'); U.ap175Cmd(p,'ok'); return {hr:hr&&hr.ent.name,ctrlNovo:S.ctrl===k.id,velhoVivo:S.ents.includes(p),ret:p.ret175,moedasHerdeiro:k.bag.moedas,html:/Aposentar/.test(html)}; });
 await sleep(1200); o.ov=await pg.evaluate(()=>!!document.getElementById('ap175'));
 await sleep(500); console.log(JSON.stringify(o,null,1),errs);
 // persistência do mercado após reinício
 await sleep(1000); srv.kill(); await sleep(1500); start(); await sleep(2000); const r=await pg.evaluate(async()=>{ try{ const r=await fetch('/api/mercado'); return r.json(); }catch(e){ return String(e); } }); console.log('apos reinicio',JSON.stringify(r));
 await b.close(); srv.kill(); process.exit(0); })();
