const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3915, SALA='t'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/t6'+Date.now()}),stdio:'ignore'});
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm,prof)=>{ const c=await b.newContext({viewport:{width:1280,height:800}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(([n,p])=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:p,sn:'Lima'}),[nm,prof]); await sleep(2500); await pg.keyboard.press('Shift'); return pg; };
 const h=await mk('Dona','lenhador');
 const lk=await h.evaluate(()=>window.__vila.u256.skUse256(1)); chk(lk===false,'Skill 2 bloqueada abaixo do nível 20');
 const set=(prof)=>h.evaluate(prof=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.prof=prof; p.sk[prof]=4*19*19+2; V.u256.SKS256.cd[1]=0; return V.u254.famLvl254(p,V.u254.famOf254(prof)); },prof);
 const lv=await set('lenhador'); chk(lv>=20,'nível 20 alcançado',lv);
 const bar=await h.evaluate(()=>{ const b=document.querySelector('#sk256 [data-sk256="1"]'); return b&&b.title; }); await sleep(400);
 // Barricada: acha lugar livre na frente
 const bz=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.madeira=10; for(let r=3;r<20;r++) for(let a=0;a<24;a++){ const x=S.center.x+Math.round(Math.cos(a/24*6.28)*r), y=S.center.y+Math.round(Math.sin(a/24*6.28)*r); if(!V.walk(x,y)) continue; for(const f of [[1,0],[0,1],[-1,0],[0,-1]]) if(V.u260.fenceAt260(x+f[0],y+f[1])){ p.x=x; p.y=y; p.fx=x; p.fy=y; p.moveP=1; p.face=f; const ok=V.u256.skUse256(1); return {ok,obj:S.obj[(y+f[1])*V.W+x+f[0]]===V.O.FENCE,mad:p.bag.madeira}; } } return null; });
 chk(bz&&bz.ok&&bz.obj&&bz.mad===6,'Barricada Expressa: cerca na frente, gasta 4 madeiras',bz);
 await sleep(2500); const seen=await h.evaluate(()=>1);
 const tp=await (async()=>{ await set('mineiro'); return h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const d0=V.u252.dmg(p); const ok=V.u256.skUse256(1); const d1=V.u252.dmg(p); return {ok,d0,d1}; }); })();
 chk(tp.ok&&Math.abs(tp.d1-tp.d0*1.15)<1e-6,'Têmpera Viva: +15% de dano',tp);
 await set('explorador'); const ex=await h.evaluate(()=>window.__vila.u256.skUse256(1)); chk(ex===true,'Ler o Caminho funciona');
 await set('guarda'); const sh=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const ok=V.u256.skUse256(1); return {ok,prot:(V.u256.SKS256.prot[p.id]||0)>performance.now()}; }); chk(sh.ok&&sh.prot,'Postura de Escudo protege você',sh);
 await set('chef'); const bq=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.pao=2; p.hp=1; const ok=V.u256.skUse256(1); return {ok,pao:p.bag.pao,hp:p.hp}; }); chk(bq.ok&&bq.pao===0&&bq.hp>1,'Banquete Rápido gasta 2 pães e recupera vida',bq);
 // convidado contador: canção chega ao anfitrião
 const g=await mk('Beto','bardo'); await g.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.sk.bardo=4*19*19+2; }); await h.evaluate(()=>{ window.__vila.S.bardDay=-1; }); await sleep(1500);
 const gc=await g.evaluate(()=>window.__vila.u256.skUse256(1)); await sleep(2500); const hb=await h.evaluate(()=>window.__vila.S.bardDay===window.__vila.S.day);
 chk(gc&&hb,'Canção da Praça do convidado vale na vila (anfitrião)',{gc,hb});
 // melhoria escolhe Skill 2 no nível 30
 const up=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.prof='guarda'; p.sk.guarda=4*29*29+2; p.su259=null; const pend=V.u259.skPend259(p); const ok=V.u260.skUp260(p,1); return {pend,ok,r:V.u259.skR259(p,1),cd:V.u259.skCd259(p,1,50000)}; });
 chk(up.pend===2&&up.ok&&up.r===1&&up.cd===42500,'nível 30: pode melhorar a Skill 2 (recarga 50 s → 42 s)',up);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
