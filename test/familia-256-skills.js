const {chromium,devices}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3913, SALA='k'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/k'+Date.now()}),stdio:'ignore'});
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm,prof,ctx)=>{ const c=ctx||await b.newContext({viewport:{width:1280,height:800}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(([n,p])=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:p,sn:'Lima'}),[nm,prof]); await sleep(2500); await pg.keyboard.press('Shift'); return pg; };
 const h=await mk('Dona','lenhador');
 const bar=await h.evaluate(()=>{ const o=document.getElementById('sk256'); return o&&!o.hidden?[...o.querySelectorAll('[data-sk256]')].map(b=>({t:b.title.slice(0,40),txt:b.textContent})):null; });
 chk(bar&&bar.length===3&&/Machado Giratório/.test(bar[0].t)&&/Nv\. 20/.test(bar[1].txt)&&/Nv\. 40/.test(bar[2].txt),'barra com 3 botões: Skill 1 ativa, 2 e 3 com cadeado e nível',bar);
 // Machado giratório: coloca ao lado de 2 árvores
 const g=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); for(let y=5;y<S.W-5;y++) for(let x=5;x<S.W-5;x++){ const i=y*V.W+x; if(!V.walk(x,y)) continue; let n=0; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const o=S.obj[(y+dy)*V.W+x+dx]; if(o===1||o===2||o===3||(window.__vila.u256&&0)) n++; } } return null; });
 const tr=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const isTree=(x,y)=>{ const o=S.obj[y*V.W+x]; return V.WOODN?V.WOODN.has(o):null; }; return typeof V.WOODN; });
 const spin=await h.evaluate(async()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const W=V.W; const woods=V.u256w; let spot=null;
   for(let r=2;r<40&&!spot;r++) for(let a=0;a<48&&!spot;a++){ const x=S.center.x+Math.round(Math.cos(a/48*6.28)*r), y=S.center.y+Math.round(Math.sin(a/48*6.28)*r); if(!V.walk(x,y)) continue; let n=0; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) if(V.u256.isTree(x+dx,y+dy)) n++; if(n>=2) spot=[x,y,n]; }
   if(!spot) return {err:'sem lugar'}; p.x=spot[0]; p.y=spot[1]; p.fx=p.x; p.fy=p.y; p.moveP=1; p.bag.madeira=0; const mad0=p.bag.madeira; const ok=V.u256.skUse256(0); await new Promise(r=>setTimeout(r,300)); const ok2=V.u256.skUse256(0); return {spot,ok,ok2,mad:p.bag.madeira-mad0,cd:Math.round((V.u256.SKS256.cd[0]-performance.now())/1000)}; });
 chk(spin.ok&&spin.mad>=2&&spin.ok2===false&&spin.cd>=15,'Machado Giratório: derruba as árvores em volta, dá madeira e entra em recarga de 18 s',spin);
 await h.screenshot({path:'/home/claude/work/t256.png'});
 const locked=await h.evaluate(()=>window.__vila.u256.skUse256(1)); chk(locked===false,'Skill 2 bloqueada até o nível 20');
 // Guardião: olho da margem
 const g2=await mk('Beto','coletor');
 const om=await g2.evaluate(async()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),O=V.O; let exp=0; for(let dy=-10;dy<=10;dy++) for(let dx=-10;dx<=10;dx++){ const x=p.x+dx,y=p.y+dy,i=y*V.W+x; if(S.explored[i]&&[O.BUSH,O.HERB,O.HIVE,O.WILDP].includes(S.obj[i])) exp++; } const ok=V.u256.skUse256(0); await new Promise(r=>setTimeout(r,1500)); return {ok,exp,n:V.u256.psv().L.length}; }); chk(om.ok&&(om.exp===0?om.n===0:om.n>0),'Olho da Margem destaca lugares para colher (quando há)',om);
 // Sentinela convidada: grito chama monstro do anfitrião e protege vizinho
 const s3=await mk('Caio','guarda');
 const sid=await s3.evaluate(()=>{ const S=window.__vila.S; return S.ctrl; });
 const aid=await h.evaluate((sid)=>{ const V=window.__vila,S=V.S,g=S.ents.find(e=>e.id===sid); S.animals=S.animals.filter(a=>!V.u241.M()[a.kind]); const a=V.u244.mk('urso',g.x+4,g.y); a.hx=a.x; a.hy=a.y; a.hp=50; return a.id; },sid); await sleep(1500);
 await s3.evaluate(()=>window.__vila.u256.skUse256(0)); await sleep(2500);
 const tg=await h.evaluate(([aid,sid])=>{ const a=window.__vila.S.animals.find(o=>o.id===aid); return a?{tgt:a.tgt,ang:a.angry,sid}:null; },[aid,sid]);
 chk(tg&&(tg.tgt===sid||tg.ang>0),'Grito de Defesa do convidado chega ao anfitrião: o urso vai para a sentinela',tg);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 // celular: barra ao lado do botão de ação
 const m=await b.newContext({...devices['Pixel 7']}); const q=await mk('Duda','lenhador',m); const mpos=await q.evaluate(()=>{ const o=document.getElementById('sk256').getBoundingClientRect(), a=document.getElementById('actBtn').getBoundingClientRect(); return {o:[o.left,o.top,o.right,o.bottom],a:[a.left,a.top,a.right,a.bottom]}; }); await q.screenshot({path:'/home/claude/work/t256m.png'});
 chk(mpos.o[3]<=mpos.a[1]-40&&mpos.o[0]>=mpos.a[0]-10,'celular: barra em coluna acima do botão de ação e da corrida, sem cobrir',mpos);
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
