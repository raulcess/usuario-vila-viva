const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3909, SALA='s'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/s'+Date.now()}),stdio:'ignore'});
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm,prof)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(([n,pr])=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:pr}),[nm,prof]); await sleep(2500); await pg.keyboard.press('Shift'); return pg; };
 const h=await mk('Dona','cacador'), g=await mk('Beto','guarda'); await sleep(1500);
 // convidado guarda: bicho colado é empurrado no anfitrião também
 const gp=await g.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {id:p.id,x:p.x,y:p.y}; });
 const aid=await h.evaluate(([gp])=>{ const V=window.__vila,S=V.S; S.animals=S.animals.filter(a=>!V.u241.M()[a.kind]); const gx=S.ents.find(e=>e.id===gp.id); let spot=null; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const x=gx.x+dx,y=gx.y+dy, x2=gx.x+dx*3,y2=gx.y+dy*3; if(V.walk?1:1){ spot=[x,y]; break; } } const a=V.u244.mk('urso',spot[0],spot[1]); a.hp=99; a.hx=a.x; a.hy=a.y; return a.id; },[gp]); await sleep(2500);
 const r=await g.evaluate(id=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const a=S.animals.find(o=>o.id===id); if(!a) return {miss:1}; const x0=a.x,y0=a.y,h0=a.hp; const ok=V.u245.sig245(); return {ok,d:Math.abs(a.x-x0)+Math.abs(a.y-y0),hp:h0-a.hp,dist:Math.hypot(a.x-p.x,a.y-p.y)}; },aid);
 chk(r.ok&&r.d>=1&&r.hp>0,'guarda: empurrão afasta o bicho e dá golpe leve',r);
 await sleep(2500); const hv=await h.evaluate(([id,gp])=>{ const S=window.__vila.S,a=S.animals.find(o=>o.id===id),gx=S.ents.find(e=>e.id===gp.id); return a?Math.hypot(a.x-gx.x,a.y-gx.y):null; },[aid,gp]);
 chk(hv!=null&&hv>=1.9,'anfitrião vê o bicho empurrado (não volta)',hv);
 const r2=await g.evaluate(()=>window.__vila.u245.sig245()); chk(r2===false,'recarga impede repetir na hora');
 // anfitrião caçador: tiro duplo
 const t=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.equip=p.equip||{}; p.equip.arco=Object.keys(V.ITEMS||{}).find(k=>/arco/.test(k))||'arco'; p.bag.flecha=5; S.animals=S.animals.filter(a=>!V.u241.M()[a.kind]); const a1=V.u244.mk('javali',p.x+3,p.y), a2=V.u244.mk('javali',p.x,p.y+3); a1.hp=a2.hp=50; const ok=V.u245.sig245(); return {ok,fl:p.bag.flecha,ids:[a1.id,a2.id],arco:p.equip.arco}; });
 await sleep(1200); const t2=await h.evaluate(ids=>ids.map(id=>{ const a=window.__vila.S.animals.find(o=>o.id===id); return a?a.hp:0; }),t.ids);
 chk(t.ok&&t.fl===4&&t2.every(v=>v<50),'caçador: tiro duplo acerta 2 alvos e gasta 1 flecha',{t,t2});
 const n=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.prof='fazendeiro'; return V.u245.sig245(); }); chk(n===false,'outras profissões não têm golpe especial');
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
