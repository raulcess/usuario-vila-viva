const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3927, SALA='f6'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/f6'+Date.now()}),stdio:'ignore'});
const F=[]; const chk=(c,t,d)=>{ console.log(c?'ok':'FALHA',t,d!==undefined?JSON.stringify(d).slice(0,300):''); if(!c) F.push(t); };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4500); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); return pg; };
 const h=await mk('Ana'), g=await mk('Beto'); await sleep(1500);
 // teto de monstros
 const cap=await h.evaluate(()=>{ const V=window.__vila,S=V.S; S.day=30; let made=0; for(let i=0;i<120;i++){ if(V.spawnMon(['javali','cobra','slime','esqueleto','sapo','toupeira'][i%6])) made++; } return {made,vivos:V.u206.wildMon206(),boss:!!V.spawnMon('javali',true)}; });
 chk(cap.vivos<=40&&cap.boss,'teto de 40 monstros comuns, chefe ainda pode nascer',cap);
 // morador por um fio
 const pf=await h.evaluate(()=>{ const V=window.__vila,S=V.S; const t=S.ents.find(e=>e.id!==S.ctrl&&e.age>=18&&!V.remote.includes(e.id)); const a=S.animals.find(x=>V.MON[x.kind]&&!x.boss); const log0=S.log.length; t.falls=[S.t]; t.hp=.1; const fall=()=>{ t.hp=0.2; t.state='idle'; t.inHome=false; V.u197&&0; }; 
   // usa a mesma regra do jogo
   return {id:t.id,name:t.name}; });
 const r1=await h.evaluate(id=>{ const V=window.__vila,S=V.S,t=S.ents.find(e=>e.id===id); const n0=S.log.length; window.__vila.npcFallT?0:0; return 0; },pf.id);
 // chama npcFall pelo caminho do jogo: um monstro morde até derrubar
 const st=await h.evaluate(async id=>{ const V=window.__vila,S=V.S,t=S.ents.find(e=>e.id===id); let a=S.animals.find(x=>x.kind==='javali'&&!x.boss); a.x=t.x+1; a.y=t.y; for(let i=0;i<60;i++){ if(V.u206.danger206(t)) break; t.inHome=false; t.state='idle'; t.hurt=0; t.hp=0.1; V.biteEnt?V.biteEnt(a,t):0; await new Promise(r=>setTimeout(r,20)); } return {danger:V.u206.danger206(t),falls:(t.falls||[]).length,log:S.log.slice(0,3).map(l=>typeof l==='string'?l:l.t)}; },pf.id);
 console.log('morador',st);
 // teto de moedas
 const cn=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.moedas=0; let gained=[]; for(let i=0;i<14;i++){ const a=V.mkAnimal('mimico',p.x+1,p.y); a.hp=.1; S.animals.push(a); V.u197.hit(a.id); gained.push(p.bag.moedas); } return {final:p.bag.moedas,mc:p.mc206}; });
 chk(cn.final<=25&&cn.final>=20,'moedas de monstros comuns param em 25 por dia',cn);
 const bm=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const m0=p.bag.moedas; const a=S.animals.find(x=>x.boss); if(!a) return null; a.hp=.1; V.u197.hit(a.id); return p.bag.moedas-m0; }); chk(bm>0,'chefe ainda paga moedas acima do teto',bm);
 await sleep(2000); const gs=await g.evaluate(()=>{ const S=window.__vila.S; return S.ents.filter(e=>e.pf206).map(e=>e.name); }); console.log('convidado vê por um fio',gs);
 chk(errs.length===0,'sem erros',errs); console.log('FALHAS',F.length); await b.close(); srv.kill(); })();
