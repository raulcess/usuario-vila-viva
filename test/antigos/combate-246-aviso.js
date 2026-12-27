const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3910, SALA='w'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/w'+Date.now()}),stdio:'ignore'});
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); await pg.keyboard.press('Shift'); return pg; };
 const h=await mk('Dona'), g=await mk('Beto'); await sleep(1500);
 // anfitrião longe do centro, urso colado
 const setup=async(kind)=>h.evaluate(k=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); S.animals=S.animals.filter(a=>!V.u241.M()[a.kind]); const c=S.center; let spot=null;
   for(let r=14;r<30&&!spot;r++) for(let d=0;d<16&&!spot;d++){ const x=c.x+Math.round(Math.cos(d)*r), y=c.y+Math.round(Math.sin(d)*r); if(V.walkable?0:1){} try{ if(window.__vila.u246&&x>2&&y>2){ const ok=(xx,yy)=>{ try{ return V.S.ground&&V.S.obj&&!V.S.ents.some(e=>e.x===xx&&e.y===yy); }catch(e){ return false; } }; spot=[x,y]; } }catch(e){} }
   p.x=spot[0]; p.y=spot[1]; p.fx=p.x; p.fy=p.y; p.moveP=1; p.path=[]; p.hp=V.hpMax(p); const a=V.u244.mk(k,p.x+1,p.y); a.hx=a.x; a.hy=a.y; a.angry=8; a.bite=0; return {id:a.id,ms:V.u246.wuMs246(a),hp:V.hpOf(p)}; },kind);
 const s1=await setup('urso'); await sleep(250);
 const m1=await h.evaluate(id=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),a=S.animals.find(o=>o.id===id); return {wu:!!(a&&a.wu246),hp:V.hpOf(p),ax:a&&a.x,px:p.x}; },s1.id);
 chk(m1.wu&&m1.hp===s1.hp,'urso prepara antes de morder (sem dano ainda)',{s1,m1});
 const gw=await g.evaluate(id=>{ const a=window.__vila.S.animals.find(o=>o.id===id); return a?(a.wuV246||0)>performance.now():null; },s1.id); chk(gw===true,'convidado vê o preparo',gw);
 await sleep(s1.ms+500); const m2=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); return V.hpOf(p); }); chk(m2<s1.hp,'depois do preparo a mordida pega',{antes:s1.hp,depois:m2});
 chk(s1.ms===750,'urso (pesado) tem preparo longo',s1.ms);
 // esquiva no preparo: erra
 const s2=await setup('urso'); await sleep(200);
 await h.evaluate(()=>{ const V=window.__vila; V.u240.DG240.inv=performance.now()+3000; });
 await sleep(s2.ms+300);
 const m3=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); return V.hpOf(p); }); chk(m3===s2.hp,'no tempo da esquiva o bicho erra',{antes:s2.hp,depois:m3});
 const s2b=await setup('urso'); await sleep(200);
 await h.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.x-=3; p.fx=p.x; p.moveP=1; });
 await sleep(s2b.ms+150);
 const m3b=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); return V.hpOf(p); }); chk(m3b===s2b.hp,'se você sai de perto no preparo, ele erra',{antes:s2b.hp,depois:m3b});
 const s3=await h.evaluate(()=>{ const V=window.__vila; const a=V.u244.mk('morcego',1,1), b=V.u244.mk('javali',1,2); const r=[V.u246.wuMs246(a),V.u246.wuMs246(b)]; V.S.animals=V.S.animals.filter(x=>x!==a&&x!==b); return r; }); chk(s3[0]===350&&s3[1]===500,'morcego rápido 0,35 s, javali 0,5 s',s3);
 // pisca ao levar golpe
 const fl=await h.evaluate(id=>{ const S=window.__vila.S,a=S.animals.find(o=>o.id===id)||S.animals.find(o=>window.__vila.u241.M()[o.kind]); if(!a) return null; a.hp-=1; return a.id; },s2.id); await sleep(60);
 const f2=await h.evaluate(id=>{ const a=window.__vila.S.animals.find(o=>o.id===id); return a&&a.fl246?performance.now()-a.fl246:null; },fl); chk(f2!=null&&f2<400,'bicho pisca logo após o golpe',f2);
 await h.screenshot({path:'/home/claude/work/t246.png'});
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
