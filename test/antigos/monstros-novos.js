const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3914, SALA='z'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/z'+Date.now()}),stdio:'ignore'});
const F=[]; const chk=(c,t,d)=>{ console.log(c?'ok':'FALHA',t,d!==undefined?JSON.stringify(d).slice(0,300):''); if(!c) F.push(t); };
const K=['sapo','enguia','mosquitos','lobisomem','coruja','arvore_viva','yeti','lobo_neve','aguia','mimico','toupeira','mineiro'];
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4500); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); await pg.evaluate(()=>{ ['jr71','mm160'].forEach(i=>{ const e=document.getElementById(i); if(e) e.remove(); }); }); return pg; };
 const h=await mk('Dona'), g=await mk('Beto'); await sleep(1500);
 // lugares
 const spots=await h.evaluate(K=>{ const V=window.__vila,S=V.S; S.season=3; const r={}; K.forEach(k=>{ if(k==='mimico') return; const a=V.spawnMon(k); r[k]=a?[a.x,a.y,a.id]:null; }); return r; },K);
 const sem=Object.entries(spots).filter(([k,v])=>!v).map(x=>x[0]); chk(sem.length<=1,'cada monstro acha lugar no mapa',sem.length?sem:spots);
 await sleep(3500);
 const gk=await g.evaluate(ids=>{ const S=window.__vila.S; const r={}; for(const [k,v] of Object.entries(ids)){ if(!v) continue; const a=S.animals.find(o=>o.id===v[2]); r[k]=a?a.kind:null; } return r; },spots);
 chk(Object.entries(gk).every(([k,v])=>k===v),'convidado vê o mesmo tipo de monstro (código de sincronia)',gk);
 // mímico ao abrir baú
 const mm=await h.evaluate(()=>{ const V=window.__vila,S=V.S; S.day=Math.max(S.day,7); const p=S.ents.find(e=>e.id===S.ctrl); const r0=Math.random; Math.random=()=>0.01; let ok=false; try{ for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const x=p.x+dx,y=p.y+dy; if(V.walkable(x,y)&&!S.animals.some(a=>a.x===x&&a.y===y)){ S.obj[y*V.W+x]=V.O.CHEST; p.face=[dx,dy]; V.act(); ok=S.animals.some(a=>a.kind==='mimico'&&a.x===x&&a.y===y); break; } } } finally{ Math.random=r0; } return ok; });
 chk(mm,'abrir baú pode virar Mímico');
 // disfarce: árvore viva parada sem ninguém perto, acorda com jogador do lado
 const dz=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); let a=S.animals.find(x=>x.kind==='arvore_viva'); if(!a) return null; const x0=a.x,y0=a.y; return {x0,y0,id:a.id}; });
 if(dz){ await sleep(3000); const still=await h.evaluate(id=>{ const a=window.__vila.S.animals.find(x=>x.id===id); return a?[a.x,a.y]:null; },dz.id); chk(still&&still[0]===dz.x0&&still[1]===dz.y0,'árvore viva fica parada disfarçada',[dz,still]);
   await h.keyboard.press('Shift'); const woke=await h.evaluate(id=>{ const V=window.__vila,S=V.S,a=S.animals.find(x=>x.id===id),p=S.ents.find(e=>e.id===S.ctrl); for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ if(V.walkable(a.x+dx,a.y+dy)){ p.x=a.x+dx;p.y=a.y+dy;p.fx=p.x;p.fy=p.y;p.moveP=1;p.path=[]; break; } } p.hp=10; return 10; },dz.id); for(let i=0;i<5;i++){ await h.keyboard.press('Shift'); await sleep(800); }
   const hit=await h.evaluate(()=>{ const S=window.__vila.S; const p=S.ents.find(e=>e.id===S.ctrl); return p.hp; }); chk(hit<woke,'árvore viva acorda e ataca quem chega perto',[woke,hit]); }
 // sapo cospe de longe
 const keep=setInterval(()=>{ h.keyboard.press('Shift').catch(()=>{}); },700);
 const sp=await h.evaluate(()=>{ const V=window.__vila,S=V.S,a=S.animals.find(x=>x.kind==='sapo'),p=S.ents.find(e=>e.id===S.ctrl); if(!a) return null; p.hp=10; for(const [dx,dy] of [[3,0],[-3,0],[0,3],[0,-3],[2,0]]){ if(V.walkable(a.x+dx,a.y+dy)&&!V.bldAt?.(a.x+dx,a.y+dy)){ p.x=a.x+dx;p.y=a.y+dy;p.fx=p.x;p.fy=p.y;p.moveP=1;p.path=[]; break; } } a.hx=a.x; a.hy=a.y; return p.hp; }); await sleep(3500);
 if(sp!==null){ const s2=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),a=S.animals.find(x=>x.kind==='sapo'); return {hp:p.hp,pois:(p.poisT||0)>performance.now(),a:a&&[a.x,a.y,a.hx,a.hy,a.tgt,a.angry,a.bite],p:[p.x,p.y,p.state,p.inHome],auto:V.auto,c:[S.center.x,S.center.y]}; }); chk(s2.hp<sp||s2.pois,'sapo acerta de longe e envenena',[sp,s2]); } clearInterval(keep);
 // fim do inverno leva yeti e lobos
 const w=await h.evaluate(()=>{ const V=window.__vila,S=V.S; S.season=0; const b0=S.animals.filter(a=>a.kind==='yeti'||a.kind==='lobo_neve').length; try{ V.monDaily&&V.monDaily(); }catch(e){} return [b0,S.animals.filter(a=>a.kind==='yeti'||a.kind==='lobo_neve').length,typeof V.monDaily]; });
 console.log('inverno',w);
 await h.screenshot({path:'/home/claude/work/s203.png'});
 chk(errs.length===0,'sem erros',errs); console.log('FALHAS',F.length); await b.close(); srv.kill(); })();
