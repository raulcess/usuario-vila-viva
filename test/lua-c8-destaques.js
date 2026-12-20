const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:760}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(3000);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'guarda'})); await sleep(1500);
 await pg.evaluate(()=>{ const S=window.__vila.S; Object.assign(S.stock,{tabuas:300,pedra:80,barras:20}); window.__vila.u186.lsCmd186('marcar'); }); await sleep(600);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,L=S.ls186,U=V.u242,p=S.ents.find(e=>e.id===S.ctrl);
   U.cmd('struct','portao',p.name); U.cmd('struct','torre',p.name); // 2 ordens diferentes
   U.cmd('struct','torre',p.name); // repetida em menos de 4 s não conta
   const npc=S.ents.find(e=>e.id!==S.ctrl); for(let i=0;i<4;i++){ const a=V.mkAnimal?V.mkAnimal('ls_lobo',p.x+3,p.y):null; }
   // abates: simula 4 monstros da Lua mortos pelo jogador e 1 por um morador (não conta)
   const ks=Object.keys(V.u241.M()).filter(k=>V.u241.M()[k].ls); const mk=ks[0];
   for(let i=0;i<4;i++){ const a={id:900000+i,kind:mk,x:p.x+2,y:p.y,hp:0,fx:p.x+2,fy:p.y}; S.animals.push(a); U.die(a,p); }
   const a2={id:900100,kind:mk,x:p.x+2,y:p.y,hp:0}; S.animals.push(a2); U.die(a2,npc);
   L.ph='respiro'; const i=L.st.findIndex(s=>s); if(i>=0){ L.st[i].hp=1; U.rep(i); }
   return {sc:L.sc241, mk, nst:L.st.length}; });
 const mine=r.sc&&Object.values(r.sc)[0]; chk(mine&&mine.l===4&&mine.c===2&&mine.a===1,'conta abates, ordens (sem repetir) e reparos só do jogador',r);
 await pg.evaluate(()=>window.__vila.u186.lsPanel186&&window.__vila.u186.lsPanel186()); await pg.evaluate(()=>{ try{ window.__vila.u239.panel(); }catch(e){} }); await sleep(300);
 const ph=await pg.evaluate(()=>{ const e=document.getElementById('sc242'); return e&&e.textContent; }); chk(ph&&/⚔ Ana .*4/.test(ph)&&/Você: ⚔ 4 abates · 📣 2 ordens · 🛠 1 reparos/.test(ph),'painel mostra destaques e sua contagem',ph);
 await pg.screenshot({path:'/home/claude/work/t242.png'});
 const e=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const c0=p.coins|0, f0=p.fame||0; V.u242.end('sino'); const log=S.log.slice(0,4).map(l=>l.txt).find(t=>/Destaques da Lua/.test(t)); return {log,tt:(p.tt||[]).map(t=>t.t),fame:(p.fame||0)-f0}; });
 chk(e.log&&/luta — .+\(4\)/.test(e.log)&&/comando — /.test(e.log)&&/apoio — /.test(e.log),'no fim o diário lista os destaques',e.log);
 chk(e.tt.includes('Lâmina da Lua')&&e.tt.includes('Voz do Estandarte')&&e.tt.includes('Mão Amiga da Lua'),'títulos sociais entregues',e.tt);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
