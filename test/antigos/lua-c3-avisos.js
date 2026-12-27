const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:760}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(2500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'guarda'})); await sleep(1500);
 await pg.keyboard.press('Shift'); await pg.evaluate(()=>window.__vila.u186.lsCmd186('marcar')); await sleep(800); await pg.keyboard.press('Shift');
 const prep=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,L=S.ls186; L.ph='onda'; L.w=5; L.q=[]; L.u=Date.now()+600000; const p=S.ents.find(e=>e.id===S.ctrl); const a=V.mkAnimal('ls_atirador',p.x+3,p.y); a.id=96001; a.bite=0; S.animals.push(a); window.__a=a; const hp0=p.hp==null?V.hpMax(p):p.hp; window.__hp0=hp0; V.u237.lsSpecial(a,.05); return {aim:!!a.aim237, tg:(L.tg||[]).filter(t=>t.f==='tiro').length, hp0}; });
 chk(prep.aim&&prep.tg===1,'atirador mira antes (faixa no chão)',prep);
 // fica parado: o alvo leva o tiro
 const r1=await pg.evaluate(async()=>{ const V=window.__vila,S=V.S,a=window.__a; const id=a.aim237&&a.aim237.pid; const t=S.ents.find(e=>e.id===id); const h0=t?(t.hp==null?V.hpMax(t):t.hp):null; await new Promise(r=>setTimeout(r,900)); V.u237.lsSpecial(a,.05); const h1=t?(t.hp==null?V.hpMax(t):t.hp):null; return {id,h0,h1,aim:!!a.aim237}; });
 chk(r1.id&&r1.h1<r1.h0,'quem fica na faixa leva o tiro',r1);
 const r2=await pg.evaluate(async()=>{ const V=window.__vila,S=V.S,a=window.__a; a.bite=0; a.aim237=null; V.u237.lsSpecial(a,.05); const A=a.aim237; const t=S.ents.find(e=>e.id===A.pid); t.hp=V.hpMax(t); const h0=t.hp; t.y+=2; t.fy=t.y; t.path=[]; await new Promise(r=>setTimeout(r,900)); V.u237.lsSpecial(a,.05); return {aimed:!!A,escaped:t.hp===h0}; });
 chk(r2.aimed&&r2.escaped,'quem sai da faixa escapa',r2);
 const r3=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,L=S.ls186; const g=L.st.find(s=>s.k!=='estandarte')||L.st[0]; const sp=V.mkAnimal('ls_sapador',g.x+1,g.y); sp.id=96002; sp.bite=0; S.animals.push(sp); V.u237.lsSpecial(sp,.05); const xm=V.mkAnimal('ls_xama',g.x+3,g.y); xm.id=96003; xm.sk2=.95; S.animals.push(xm); V.u237.lsSpecial(xm,.1); return {sapa:(L.tg||[]).some(t=>t.f==='sapa'),cura:(L.tg||[]).some(t=>t.f==='cura')}; });
 chk(r3.sapa,'sapador marca a estrutura antes de cavar',r3); chk(r3.cura,'xamã avisa o círculo de cura',r3);
 await sleep(200); await pg.screenshot({path:'/home/claude/work/t237.png'});
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
