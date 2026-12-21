const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3912, SALA='c'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/c'+Date.now()}),stdio:'ignore'});
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1280,height:800}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'}),nm); await sleep(2500); await pg.keyboard.press('Shift'); return pg; };
 const place=async(pg,mad,ped)=>{ await pg.evaluate(([m,pd])=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.madeira=m; p.bag.pedra=pd; },[mad,ped]); await pg.click('button:has-text("Construir")'); await sleep(600); await pg.click('[data-own]'); await sleep(400);
   await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),c=S.center; for(let r=6;r<22;r++) for(let a=0;a<24;a++){ const x=Math.round(c.x+Math.cos(a/24*6.28)*r), y=Math.round(c.y+Math.sin(a/24*6.28)*r); p.x=x; p.y=y; p.fx=x; p.fy=y; p.moveP=1; for(const f of [[0,1],[1,0],[0,-1],[-1,0]]){ p.face=f; const i=V.u250.pinfo(); if(i&&i.ok) return true; } } return false; }); await pg.evaluate(()=>window.__vila.u250.act()); await sleep(600); };
 const h=await mk('Dona'), g=await mk('Beto'); await sleep(1500);
 await place(h,8,2);
 await h.click('button:has-text("Construir")'); await sleep(600);
 const row=await h.evaluate(()=>{ const b=document.querySelector('[data-cx251]'); return b?b.closest('.row').textContent:null; }); chk(row&&/Falta levar: 12 madeira, 8 pedra/.test(row)&&/volta para a mochila: 8 madeira, 2 pedra/.test(row),'Construir mostra a obra em andamento e o que volta',row);
 await h.click('[data-cx251]'); await sleep(300); const conf=await h.evaluate(()=>document.querySelector('[data-cx251]').textContent); chk(/Confirmar/.test(conf),'pede confirmação',conf);
 await h.click('[data-cx251]'); await sleep(500);
 const r=await h.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {casa:Object.values(S.blds).some(b=>b.type==='casa'&&b.own===p.id),mad:p.bag.madeira,ped:p.bag.pedra}; }); chk(!r.casa&&r.mad===8&&r.ped===2,'obra removida e material devolvido',r);
 await h.keyboard.press('Escape');
 // convidado cancela
 await place(g,4,0); await sleep(2500);
 const hs=await h.evaluate(()=>Object.values(window.__vila.S.blds).some(b=>b.type==='casa'&&/Beto/.test(b.ownN||''))); chk(hs,'anfitrião vê obra do convidado');
 await g.click('button:has-text("Construir")'); await sleep(600); await g.click('[data-cx251]'); await sleep(300); await g.click('[data-cx251]'); await sleep(3000);
 const gs=await g.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {mad:p.bag.madeira,casa:Object.values(S.blds).some(b=>b.type==='casa'&&b.own===p.id)}; });
 const hs2=await h.evaluate(()=>Object.values(window.__vila.S.blds).some(b=>b.type==='casa'&&/Beto/.test(b.ownN||'')));
 chk(gs.mad===4&&!gs.casa&&!hs2,'convidado cancela: some no anfitrião também e o material volta',{gs,hs2});
 // não dá para cancelar obra dos outros
 const other=await g.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const b=Object.values(S.blds).find(b=>!b.done); return b?V.u251.cxMine251(p,b):'sem obra'; }); chk(other===false||other==='sem obra','obra alheia não aparece para cancelar',other);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
