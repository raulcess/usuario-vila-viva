const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3928, SALA='f7'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/f7'+Date.now()}),stdio:'ignore'});
const F=[]; const chk=(c,t,d)=>{ console.log(c?'ok':'FALHA',t,d!==undefined?JSON.stringify(d).slice(0,300):''); if(!c) F.push(t); };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4500); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); return pg; };
 const h=await mk('Ana'), g=await mk('Beto'); await sleep(1500);
 // gambá: noite, rouba do armazém, foge da luz, devolve quando cai
 const g1=await h.evaluate(()=>{ const V=window.__vila,S=V.S,st=V.u207.store207(); S.day=6; S.t=Math.floor(S.t)+.9; Object.assign(S.stock,{pao:40,frutas:40}); const a=V.mkAnimal('gamba',st.x+Math.floor(st.w/2),st.y+st.h+3); a.hx=a.x;a.hy=a.y;a.mode='wild'; S.animals.push(a); window.__gid=a.id; return {st:[st.x,st.y,st.w,st.h],a:[a.x,a.y],pao:S.stock.pao+S.stock.frutas,lit:V.u207.lit207(a.x,a.y,true)}; });
 console.log('gambá',g1); await sleep(16000);
 const g2=await h.evaluate(()=>{ const V=window.__vila,S=V.S,a=S.animals.find(o=>o.id===window.__gid); return {food:S.stock.pao+S.stock.frutas,st:a&&a.st207,alive:!!a,fled:a&&a.fled207,pos:a&&[a.x,a.y],log:S.log.slice(0,4).map(l=>typeof l==='string'?l:(l.t||l.txt||JSON.stringify(l))).join(' | ').slice(0,300)}; });
 chk(g1.lit||g2.food<g1.pao,'gambá rouba comida do armazém à noite (ou foge se há luz)',g2);
 const g3=await h.evaluate(()=>{ const V=window.__vila,S=V.S,a=S.animals.find(o=>o.id===window.__gid); if(!a) return null; const f0=S.stock.pao+S.stock.frutas; const p=S.ents.find(e=>e.id===S.ctrl); const m0=p.bag.moedas|0; a.hp=.1; V.u197.hit(a.id); return {back:S.stock.pao+S.stock.frutas-f0,coins:(p.bag.moedas|0)-m0}; });
 chk(g3&&g3.coins===0,'gambá derrotado não dá moedas',g3); if(g2.st) chk(g3&&g3.back>0,'o que ele levou volta para o armazém',g3);
 // vaga-lumes: neutros, observar gera crônica, apagar gera fofoca e nada de prêmio
 const v=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); S.season=1; const r=[]; for(let i=0;i<3;i++){ for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1],[1,1]]){ const x=p.x+dx*(i+1),y=p.y+dy; if(V.walkable(x,y)&&!S.animals.some(o=>o.x===x&&o.y===y)){ const a=V.mkAnimal('vagalume',x,y); a.hx=x;a.hy=y;a.mode='wild'; S.animals.push(a); r.push(a.id); break; } } } return r; });
 const keep=setInterval(()=>{ h.keyboard.press('Shift').catch(()=>{}); },700); const hp0=await h.evaluate(()=>{ const S=window.__vila.S; const p=S.ents.find(e=>e.id===S.ctrl); p.hp=10; return 10; }); await sleep(9000); clearInterval(keep);
 const v2=await h.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {hp:p.hp,log:S.log.slice(0,6).map(l=>typeof l==='string'?l:(l.t||l.txt||'')).filter(t=>/vaga-lume/.test(t))}; });
 chk(v2.hp===undefined||v2.hp>=hp0,'vaga-lume não machuca',v2.hp); chk(v2.log.length>0,'observar vaga-lumes vira crônica',v2.log);
 const v3=await h.evaluate(ids=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const a=S.animals.find(o=>o.id===ids[0]); if(!a) return null; const m0=p.bag.moedas|0; a.hp=.1; V.u197.hit(a.id); return {coins:(p.bag.moedas|0)-m0,log:S.log.slice(0,3).map(l=>typeof l==='string'?l:(l.t||l.txt||'')).filter(t=>/apagou/.test(t))}; },v);
 chk(v3&&v3.coins===0&&v3.log.length,'apagar vaga-lume não dá prêmio e vira fofoca',v3);
 // pegadas: aparecem perto da plantação e o javali vem no dia seguinte
 const pg=await h.evaluate(()=>{ const V=window.__vila,S=V.S; const hs=Object.values(S.blds).filter(b=>b.done&&(b.type==='horta'||b.type==='fazenda'||b.type==='curral')); if(!hs.length){ const id=V.u170.placeBld('fazenda',S.center.x+6,S.center.y+6); if(id!=null) S.blds[id].done=true; } const r0=Math.random; Math.random=()=>0.1; try{ V.u207.pegadas207(); }finally{ Math.random=r0; } const n=(S.pg207||[]).length, jv=S.jv207; const before=S.animals.filter(a=>a.kind==='javali').length; S.day=jv; V.u207.pegadas207(); return {n,jv,javNovo:S.animals.filter(a=>a.kind==='javali').length-before}; });
 chk(pg.n>0&&pg.javNovo>=1,'pegadas perto da plantação e o javali aparece no dia seguinte',pg);
 await sleep(2000); const gp=await g.evaluate(()=>(window.__vila.S.pg207||[]).length); console.log('convidado vê pegadas',gp);
 // esqueleto recua da luz
 const sk=await h.evaluate(async()=>{ const V=window.__vila,S=V.S; const f=Object.values(S.blds).find(b=>b.type==='fogueira'&&b.done); if(!f) return null; let pos=null; for(const [dx,dy] of [[2,0],[0,2],[-2,0],[0,-2],[2,2]]){ if(V.walkable(f.x+dx,f.y+dy)){ pos=[f.x+dx,f.y+dy]; break; } } const a=V.mkAnimal('esqueleto',pos[0],pos[1]); a.hx=a.x;a.hy=a.y;a.mode='wild'; S.animals.push(a); const d0=Math.hypot(a.x-f.x,a.y-f.y); await new Promise(r=>setTimeout(r,4000)); return {d0,d1:Math.hypot(a.x-f.x,a.y-f.y)}; });
 chk(sk&&sk.d1>sk.d0,'esqueleto recua da fogueira',sk);
 // morcego dá adubo
 const mb=await h.evaluate(()=>window.__vila.MON.morcego.loot); chk(mb.adubo===1,'morcego deixa adubo (vai para a composteira/horta)',mb);
 await h.evaluate(()=>{ const V=window.__vila,S=V.S; S.explored.fill(1); S.t=Math.floor(S.t)+.5; }); await sleep(1500); await h.screenshot({path:'/home/claude/work/s207.png'});
 chk(errs.length===0,'sem erros',errs); console.log('FALHAS',F.length); await b.close(); srv.kill(); })();
