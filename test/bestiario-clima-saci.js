const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3930, SALA='f9'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/f9'+Date.now()}),stdio:'ignore'});
const F=[]; const chk=(c,t,d)=>{ console.log(c?'ok':'FALHA',t,d!==undefined?JSON.stringify(d).slice(0,300):''); if(!c) F.push(t); };
const LG="S.log.slice(0,6).map(l=>l.txt||'')";
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4500); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); return pg; };
 const h=await mk('Ana'), g=await mk('Beto'); await sleep(1500);
 // clima chama bicho
 const r={}; for(const [w,extra] of [['chuva',{}],['nevasca',{season:3}],['ventania',{}]]){ r[w]=await h.evaluate(([w,ex])=>{ const V=window.__vila,S=V.S; S.day=Math.max(S.day,8); Object.assign(S,ex); S.t=Math.floor(S.t)+.5; S.weather=w; const k0=S.animals.length; V.u209.WXB209.last=null; V.u209.wxBeasts209(); return {novos:S.animals.length-k0,log:S.log.slice(0,3).map(l=>l.txt||'')[0]}; },[w,extra]); }
 console.log(JSON.stringify(r,null,0)); chk(r.chuva.novos>0&&r.nevasca.novos>0,'chuva traz sapos e nevasca traz lobos das neves',r);
 // ventania até aparecer o Saci
 let sid=null; for(let i=0;i<8&&!sid;i++){ sid=await h.evaluate(()=>{ const V=window.__vila,S=V.S; V.u209.WXB209.last=null; V.u209.wxBeasts209(); const a=S.animals.find(o=>o.kind==='saci'); return a?a.id:null; }); }
 chk(!!sid,'ventania pode trazer o Saci-redemoinho');
 if(sid){ await sleep(2500); const gs=await g.evaluate(id=>{ const a=window.__vila.S.animals.find(o=>o.id===id); return a&&a.kind; },sid); chk(gs==='saci','convidado vê o Saci',gs);
  // derruba carga de morador
  const dr=await h.evaluate(async id=>{ const V=window.__vila,S=V.S,a=S.animals.find(o=>o.id===id); const e=S.ents.find(o=>o.id!==S.ctrl&&!V.remote.includes(o.id)&&o.age>=16); V.u209.SACI.ch=-1; for(let i=0;i<30&&!(S.log[0]&&/Saci-redemoinho passou/.test(S.log[0].txt));i++){ e.carry={type:'madeira',n:3}; e.x=a.x+1; e.y=a.y; e.fx=e.x; e.fy=e.y; e.moveP=1; e.inHome=false; e.path=[]; e.job=null; await new Promise(r=>setTimeout(r,100)); } return {carry:e.carry,log:S.log.slice(0,3).map(l=>l.txt||'').filter(t=>/Saci/.test(t))}; },sid);
  chk(!dr.carry.type,'Saci derruba a carga do morador e vira conversa',dr);
  // pegar o Saci: semente rara, sem moedas
  const pk=await h.evaluate(id=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),a=S.animals.find(o=>o.id===id); const s0=JSON.stringify(p.seeds||{}), m0=p.bag.moedas|0; a.hp=.1; V.u197.hit(a.id); return {gone:!S.animals.includes(a),seedsBefore:s0,seeds:JSON.stringify(p.seeds||{}),coins:(p.bag.moedas|0)-m0}; },sid);
  chk(pk.gone&&pk.seeds!==pk.seedsBefore&&pk.coins===0,'pegar o Saci dá semente rara e nenhuma moeda',pk); }
 chk(errs.length===0,'sem erros',errs); console.log('FALHAS',F.length); await b.close(); srv.kill(); })();
