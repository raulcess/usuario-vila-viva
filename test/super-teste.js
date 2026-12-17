// Super teste geral com 5 robôs (1 anfitrião + 4 convidados) num servidor local.
// Cobre: entrada, mecânicas (coleta, ação), itens (troca, presente, raridades, peças), construção (grande obra, decoração),
// progresso (dias, estações, tarefas do dia, obra pronta), relacionamento (conversa, presente a morador),
// família (casal, nascimento, livro da família, herança de convidado), recarga, troca de anfitrião, divergência e erros.
// Uso: node test/super-teste.js [minutos de jogo livre] [porta]
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const fs=require('fs'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const MIN=+(process.argv[2]||4), PORT=+(process.argv[3]||3795), SALA='super'+Date.now();
const NAMES=[['Ana','Reis',true,'lenhador'],['Beto','Lima',false,'pescador'],['Caio','Prado',false,'pedreiro'],['Duda','Sales',true,'coletor'],['Eva','Costa',true,'lenhador']];
const R={}; const log=[]; const T0=Date.now(); const L=m=>{ const s=`[${((Date.now()-T0)/60000).toFixed(1)}m] ${m}`; log.push(s); console.log(s); };
const check=(area,nome,ok,det)=>{ (R[area]=R[area]||[]).push({nome,ok:!!ok,det}); L(`${ok?'OK ':'FALHOU'} ${area} · ${nome}${det?' · '+(typeof det==='string'?det:JSON.stringify(det)).slice(0,220):''}`); };
(async()=>{
 const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/sup'+Date.now()}),stdio:'ignore'}); await sleep(1500);
 const b=await chromium.launch(); const bots=[];
 async function mk(i){ const ctx=await b.newContext({viewport:{width:900,height:620}}); const pg=await ctx.newPage(); const bot={i,pg,ctx,nm:NAMES[i][0],errs:[]};
  pg.on('pageerror',e=>bot.errs.push('pageerror: '+e.message)); pg.on('console',m=>{ if(m.type()==='error'&&!/favicon|ERR_|404|WebSocket|net::/.test(m.text())) bot.errs.push('console: '+m.text().slice(0,200)); });
  await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs',JSON.stringify({ask134:0,snd:0})); window.__fr=0; window.__long=0; let last=performance.now(); const f=t=>{ window.__fr++; if(t-last>1500) window.__long++; last=t; requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(i?5000:3500);
  const n=NAMES[i]; await pg.evaluate(n=>window.__vila.born({name:n[0],sn:n[1],fem:n[2],hair:'#222',skin:'#c68642',prof:n[3]}),n); await sleep(2500);
  await pg.keyboard.press('Escape'); bot.id=await pg.evaluate(()=>window.__vila.S.ctrl); bots.push(bot); return bot; }
 const ev=(bot,fn,arg)=>bot.pg.evaluate(fn,arg).catch(e=>({__err:String(e).slice(0,200)}));
 const host=()=>bots.find(x=>x.role==='host')||bots[0];
 const roles=async()=>{ for(const x of bots){ x.role=await ev(x,()=>String(window.__vila.role)); } return bots.map(x=>x.nm+':'+x.role).join(' '); };
 const me=`const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl);`;
 // ---------- 1. entrada ----------
 for(let i=0;i<5;i++){ await mk(i); L(`${NAMES[i][0]} entrou`); }
 await sleep(4000); const rr=await roles(); const nh=rr.split(' ').filter(x=>/host/.test(x)).length, ng=rr.split(' ').filter(x=>/guest/.test(x)).length;
 check('entrada','1 anfitrião e 4 convidados',nh===1&&ng===4,rr);
 const H=host();
 const seen=await ev(H,ids=>{ const S=window.__vila.S; return ids.filter(id=>S.ents.some(e=>e.id===id)).length; },bots.map(x=>x.id)); check('entrada','anfitrião vê os 5 personagens',seen===5,seen);
 // ---------- 2. mecânicas: coleta com ação ----------
 const bag0={}; for(const x of bots) bag0[x.nm]=await ev(x,()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return Object.values(p.bag).reduce((a,v)=>a+(+v||0),0); });
 await Promise.all(bots.map(async x=>{ for(let k=0;k<3;k++){ await ev(x,()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); let best=null,bd=1e9; for(let dy=-12;dy<=12;dy++) for(let dx=-12;dx<=12;dx++){ const x=p.x+dx,y=p.y+dy; if(x<1||y<1||x>110||y>110) continue; const o=S.obj[y*112+x]; if(o!==1&&o!==2&&o!==4&&o!==15) continue; for(const [ax,ay] of [[0,1],[0,-1],[1,0],[-1,0]]){ const sx=x+ax,sy=y+ay; if(!V.walkable(sx,sy)) continue; const d=Math.abs(dx)+Math.abs(dy); if(d<bd){ bd=d; best=[sx,sy,-ax,-ay]; } } } if(best){ p.x=best[0]; p.y=best[1]; p.fx=p.x; p.fy=p.y; p.moveP=1; p.face=[best[2],best[3]]; } }); await x.pg.keyboard.down('Space'); await sleep(4500); await x.pg.keyboard.up('Space'); await sleep(300); } }));
 let gath=0; for(const x of bots){ const v=await ev(x,()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return Object.values(p.bag).reduce((a,v)=>a+(+v||0),0); }); if(v>bag0[x.nm]) gath++; }
 check('mecânicas','robôs coletaram andando e apertando ação',gath>=2,`${gath}/5 com mochila maior`);
 // ---------- 3. itens: peças, raridades, presente, troca ----------
 for(const x of bots) await ev(x,()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); Object.assign(p.bag,{madeira:40,pedra:40,tabuas:30,frutas:20,moedas:2000}); p.dc137={bloco:6,piso_pedra:4,lampiao:1}; });
 const mk137=await ev(bots[1],()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); V.p106.openSheet('bld','main',{id:99901,type:'serraria',done:true,lvl:1,x:S.center.x,y:S.center.y,w:2,h:2}); const bt=document.querySelector('#sheetBody [data-b="dc137:caixote"]'); bt&&bt.click(); const n=p.dc137.caixote|0; document.getElementById('sheet')&&V.p106&&0; return n; });
 await bots[1].pg.keyboard.press('Escape'); check('itens','fabricar peça na serraria (convidado)',mk137===2,mk137);
 const rare=await ev(bots[2],()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const L=V.g138.rarToday138(); const m0=p.bag.moedas; V.g138.rar138Buy(p,L[0]); return {k:L[0],have:p.dc137[L[0]]|0,paid:m0-p.bag.moedas}; });
 check('itens','comprar raridade no mercado',rare.have===1&&rare.paid>0,rare);
 await ev(bots[2],a=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); V.g138.gift138Give(p,S.ents.find(e=>e.id===a.to),a.k); },{to:bots[3].id,k:rare.k}); await sleep(6000);
 const gotGift=await ev(bots[3],k=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return p.dc137[k]|0; },rare.k); check('itens','presente de peça entre convidados',gotGift===1,gotGift);
 // troca entre convidado 1 e convidado 4: 10 madeira+100 moedas por 1 caixote
 await ev(bots[1],to=>window.__vila.t139.trOp139('tn9',to),bots[4].id); await sleep(4000);
 await ev(bots[1],()=>{ const V=window.__vila,U=V.t139.TRUI(); if(U.draft){ U.draft.d={caixote:1}; V.t139.trSend139(); } }); await ev(bots[4],()=>{ const V=window.__vila,U=V.t139.TRUI(); if(U.draft){ U.draft.r={madeira:10}; U.draft.m=100; V.t139.trSend139(); } }); await sleep(4000);
 await ev(bots[1],()=>{ const V=window.__vila,S=V.S; V.t139.trConfirm139(S.ents.find(e=>e.id===S.ctrl)); }); await sleep(2500); await ev(bots[4],()=>{ const V=window.__vila,S=V.S; V.t139.trConfirm139(S.ents.find(e=>e.id===S.ctrl)); }); await sleep(7000);
 const t1=await ev(bots[1],()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {mad:p.bag.madeira,m:p.bag.moedas,cx:p.dc137.caixote|0}; }), t4=await ev(bots[4],()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {mad:p.bag.madeira,m:p.bag.moedas,cx:(p.dc137||{}).caixote|0}; });
 check('itens','troca confirmada pelos dois (convidado ↔ convidado)',t1.cx===1&&t4.cx===1&&t1.m-t4.m===200&&t1.mad-t4.mad===20,{t1,t4});
 // ---------- 4. construção: decoração e grande obra ----------
 let placed=0; const per={}; for(const x of bots){ const r=await ev(x,()=>{ const V=window.__vila,S=V.S,D=V.d136,p=S.ents.find(e=>e.id===S.ctrl); let n=0; for(let t=0;t<60;t++){ const nx=S.center.x+Math.round((Math.random()-.5)*30), ny=S.center.y+Math.round((Math.random()-.5)*30); if(V.walkable(nx,ny)){ p.x=nx; p.y=ny; p.fx=nx; p.fy=ny; p.moveP=1; break; } } D.dec136Start('bloco'); for(let dy=-4;dy<=4&&n<3;dy++) for(let dx=-4;dx<=4&&n<3;dx++){ const x=p.x+dx,y=p.y+dy; if(!D.dec136Can(p,x,y,'bloco')){ D.dec136Place(x,y); n++; } } D.dec136End(); return n; }); per[x.nm+':'+x.id+':'+x.role]=r; placed+=r|0; }
 await sleep(9000); const decH=await ev(H,()=>{ const D=window.__vila.S.dec136||{}; let n=0; for(const k in D) n+=D[k].s.length+(D[k].f?1:0); return n; });
 const own=await ev(H,()=>{ const D=window.__vila.S.dec136||{}; const by={}; for(const k in D) D[k].s.forEach(x=>by[x[2]]=(by[x[2]]||0)+1); return by; }); check('construção','5 robôs colocaram blocos e o anfitrião vê todos',placed>=10&&decH===placed,{placed,decH,per,own});
 await ev(H,()=>window.__vila.g131.go131Start()); for(let w=0;w<20;w++){ let all=true; for(const x of bots) if(!(await ev(x,()=>!!window.__vila.S.go131))) all=false; if(all) break; await sleep(1000); }
 for(let i=0;i<bots.length;i++){ await ev(bots[i],last=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const G=S.go131; if(!G) return; for(const k in G.need){ const rem=G.need[k]-(G.got[k]||0); const n=last?rem:Math.max(1,Math.floor(G.need[k]/5)); p.bag[k]=n; V.g131.go131Give(p,k); } },i===bots.length-1); await sleep(3500); } await sleep(4000);
 for(let w=0;w<10;w++){ if(await ev(H,()=>!window.__vila.S.go131)) break; await sleep(1000); } const ob=await ev(H,()=>{ const S=window.__vila.S; return {by:S.go131&&S.go131.by,got:S.go131&&S.go131.got,need:S.go131&&S.go131.need,open:!!S.go131,done:(S.goH131||[]).length,ids:(S.goH131&&S.goH131[0]&&S.goH131[0].ids.length)||0}; });
 check('construção','grande obra feita com doação dos 5',ob.done===1&&!ob.open&&ob.ids>=5,ob);
 if(process.env.STOP==='4'){ await b.close(); srv.kill(); process.exit(0); } await sleep(4000); let rw=0; for(const x of bots){ const v=await ev(x,()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return Object.values(p.dc137||{}).reduce((a,b)=>a+b,0); }); rw+=v; }
 check('progresso','recompensa da obra chegou (peça rara para quem doou)',rw>0,rw);
 const blds0=await ev(H,()=>Object.keys(window.__vila.S.blds).length);
 // ---------- 5. relacionamento ----------
 await bots[0].pg.keyboard.press('ArrowUp'); const rel=await ev(bots[0],()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const hum=new Set(); const n=S.ents.filter(e=>e.id!==p.id&&e.age>=18&&!e.inHome&&e.state!=='ctrl').sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]; if(!n) return null; p.x=n.x; p.y=n.y+1; if(!V.walkable(p.x,p.y)){ p.y=n.y-1; } p.fx=p.x; p.fy=p.y; p.moveP=1; p.bag.frutas=10; const r0=(p.rel&&p.rel[n.id])|0; V.openPerson95(n.id); const bt=[...document.querySelectorAll('#sheetBody button')].filter(x=>/^(Conversar|Dar)/.test(x.textContent)&&!x.disabled); bt.slice(0,3).forEach(x=>x.click()); const r1=(p.rel&&p.rel[n.id])|0; return {n:n.name,r0,r1,b:bt.length}; });
 await bots[0].pg.keyboard.press('Escape'); check('relacionamento','conversar/dar presente aumenta afinidade',rel&&rel.r1>rel.r0,rel);
 // ---------- 6. família e progresso: casal, dias passando, nascimento ----------
 const fam0=await ev(H,()=>{ const V=window.__vila,S=V.S; const ad=S.ents.filter(e=>e.age>=18&&e.age<40&&!e.partner&&e.id!==S.ctrl); const a=ad.find(e=>e.fem), bb=ad.find(e=>!e.fem); if(!a||!bb) return null; a.partner=bb.id; bb.partner=a.id; a.wed=bb.wed=S.day; a.rel=a.rel||{}; bb.rel=bb.rel||{}; a.rel[bb.id]=90; bb.rel[a.id]=90; Object.assign(S.stock,{frutas:(S.stock.frutas||0)+300,pao:(S.stock.pao||0)+100}); return {a:a.name,b:bb.name,pop:S.ents.length,day:S.day}; });
 L('casal: '+JSON.stringify(fam0));
 const day0=await ev(H,()=>window.__vila.S.day);
 for(let d=0;d<8;d++){ await ev(H,()=>{ const S=window.__vila.S; S.t=Math.ceil(S.t+.001)-.002; S.joy=Math.max(S.joy,80); S.fed=true; }); await sleep(7000); }
 const fam1=await ev(H,()=>{ const V=window.__vila,S=V.S; const capN=(()=>{ try{ return V.cap?V.cap():null; }catch(e){ return null; } })(); const ev=(S.ev||[]).filter(e=>/^Nasceu/.test(e.x)); return {cap:capN,pop:S.ents.length,day:S.day,season:S.season,births:ev.length,last:ev.length?ev[ev.length-1].x:null,go:!!S.go131,feira:S.day%7===0}; });
 check('progresso','dias e estações avançaram',fam1.day>=day0+7,{day0,fam1});
 check('família',fam1.births>0?'nascimento na vila durante os dias':'nascimento (não houve: vila sem casa livre)',fam1.births>0||(fam1.cap!=null&&fam1.pop>=fam1.cap),fam1);
 const gday=await ev(bots[3],()=>window.__vila.S.day); check('progresso','convidado acompanha o dia do anfitrião',Math.abs(gday-fam1.day)<=1,{host:fam1.day,guest:gday});
 const book=await ev(bots[0],()=>{ const V=window.__vila; V.p106.openSheet('perso','familia'); const t=document.getElementById('sheetBody').textContent; return /Livro da família/.test(t)&&/geraç/.test(t); }); await bots[0].pg.keyboard.press('Escape');
 check('família','livro da família aparece para o jogador',book,book);
 await bots[2].pg.keyboard.press('ArrowLeft'); await sleep(300); const tasks=await ev(bots[2],()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const T=V.e127.dt127Get(); const m0=p.bag.moedas; T.ks.forEach(x=>{ if(!x.ok) V.e127.cnt(x.k,x.n); }); return {all:T.all,gain:p.bag.moedas-m0}; });
 check('progresso','tarefas do dia do convidado pagam',tasks.all===1&&tasks.gain>=20,tasks);
 // herança: personagem do convidado 3 morre de velhice
 const kid=await ev(H,gid=>{ const V=window.__vila,S=V.S; const g=S.ents.find(e=>e.id===gid); const k=S.ents.find(e=>e.id!==S.ctrl&&e.id!==gid&&e.age>=18&&e.age<40&&!(e.par&&e.par.length)); if(!g||!k) return null; k.par=[gid]; k.sn=g.sn; g.age=80; V.addGrave(g,'de velhice'); V.removeVillager(g); return {id:k.id,name:k.name}; },bots[3].id); await sleep(8000);
 const inh=await ev(bots[3],()=>{ const S=window.__vila.S; return {ctrl:S.ctrl,alive:!!S.ents.find(e=>e.id===S.ctrl),legado:!!document.getElementById('lg75')}; });
 check('família','convidado que morreu continua como herdeiro',kid&&inh.ctrl===kid.id&&inh.alive,{kid,inh}); await bots[3].pg.keyboard.press('Escape'); bots[3].id=inh.ctrl;
 // ---------- 7. jogo livre ----------
 L(`jogo livre por ${MIN} min`); const tEnd=Date.now()+MIN*60000; const FR=['oi','bora construir','alguém troca madeira?','vou pescar','kkk','que vila bonita'];
 const act=async x=>{ const pg=x.pg, r=Math.random(); try{
   if(r<.45){ const k=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'][Math.floor(Math.random()*4)]; await pg.keyboard.down(k); await sleep(200+Math.random()*700); await pg.keyboard.up(k); }
   else if(r<.65){ await pg.keyboard.down('Space'); await sleep(1300); await pg.keyboard.up('Space'); await pg.keyboard.press('Escape'); }
   else if(r<.72){ await ev(x,t=>{ const V=window.__vila; if(typeof V.chat==='function') V.chat(t); },FR[Math.floor(Math.random()*FR.length)]); }
   else if(r<.8){ await ev(x,()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); if(!p) return; const n=S.ents.filter(e=>e.id!==p.id&&Math.abs(e.x-p.x)+Math.abs(e.y-p.y)<8)[0]; if(n){ V.openPerson95(n.id); const bt=[...document.querySelectorAll('#sheetBody button')].find(b=>/^(Conversar|Dar)/.test(b.textContent)&&!b.disabled); bt&&bt.click(); } }); await sleep(500); await pg.keyboard.press('Escape'); }
   else if(r<.88){ await ev(x,()=>{ const V=window.__vila; const tabs=[['vila','moradores'],['vila','metas'],['vila','armazem'],['vila','diario'],['perso','familia'],['mochila','itens'],['build','decorar'],['caderno','pedidos']]; const t=tabs[Math.floor(Math.random()*tabs.length)]; V.p106.openSheet(t[0],t[1]); }); await sleep(700); await pg.keyboard.press('Escape'); }
   else if(r<.95){ await ev(x,()=>{ const V=window.__vila,S=V.S,D=V.d136,p=S.ents.find(e=>e.id===S.ctrl); if(!p) return; p.dc137=p.dc137||{}; p.dc137.piso_pedra=(p.dc137.piso_pedra|0)+1; D.dec136Start('piso_pedra'); const x=p.x+1,y=p.y; if(!D.dec136Can(p,x,y,'piso_pedra')) D.dec136Place(x,y); D.dec136End(); }); }
   else { await pg.mouse.click(200+Math.random()*500,150+Math.random()*350); await sleep(900); await pg.keyboard.press('Escape'); }
  }catch(e){} };
 let tick=0; while(Date.now()<tEnd){ await Promise.all(bots.map(act)); if(++tick%20===0) L(`livre: ${await roles()}`); }
 // ---------- 8. recarga e divergência ----------
 const g=bots[2]; const before=g.id; await g.pg.reload(); await sleep(8000); await ev(g,()=>{ const bt=[...document.querySelectorAll('#ecard button')].find(x=>/Continuar|Voltar como|Entrar como/i.test(x.textContent)); bt&&bt.click(); }); await sleep(3000); const after=await ev(g,()=>window.__vila.S.ctrl);
 check('estabilidade','convidado recarrega a página e volta no mesmo personagem',after===before,{before,after});
 await sleep(5000);
 const snapOf=x=>ev(x,()=>{ const S=window.__vila.S; let dec=0; for(const k in (S.dec136||{})) dec+=S.dec136[k].s.length+(S.dec136[k].f?1:0); return {day:S.day,blds:Object.keys(S.blds).length,ents:S.ents.length,stock:Object.values(S.stock).reduce((a,b)=>a+(+b||0),0)|0,dec,obras:(S.goH131||[]).length,nan:Object.values(S.stock).some(v=>!Number.isFinite(+v))||S.ents.some(e=>!Number.isFinite(e.x)||!Number.isFinite(e.y))}; });
 const HS=await snapOf(host()); const div=[]; for(const x of bots){ if(x===host()) continue; const s=await snapOf(x); if(s.blds!==HS.blds||Math.abs(s.ents-HS.ents)>1||s.dec!==HS.dec||s.obras!==HS.obras||Math.abs(s.day-HS.day)>0) div.push({nm:x.nm,s}); }
 check('estabilidade','convidados iguais ao anfitrião (prédios, moradores, decoração, obras, dia)',!div.length,{HS,div});
 check('estabilidade','sem números quebrados (NaN)',!HS.nan,HS);
 check('construção','a vila continuou crescendo sozinha',HS.blds>=blds0,{antes:blds0,depois:HS.blds});
 // ---------- 9. troca de anfitrião ----------
 const oldH=host(); const decBefore=HS.dec; await oldH.ctx.close(); bots.splice(bots.indexOf(oldH),1); await sleep(15000); const rr2=await roles(); const nh2=bots.filter(x=>x.role==='host').length;
 const NH=host(); const s2=nh2?await snapOf(NH):null;
 check('estabilidade','outro computador vira anfitrião quando o anfitrião sai',nh2===1,rr2);
 check('estabilidade','novo anfitrião mantém decoração e obras',s2&&s2.dec===decBefore&&s2.obras===HS.obras,{s2,decBefore});
 // ---------- 10. erros e travadas ----------
 const errs=[]; for(const x of bots.concat([oldH])) x.errs.forEach(e=>errs.push(x.nm+': '+e));
 const uniq=[...new Set(errs)]; check('estabilidade','sem erros de JavaScript',!uniq.length,uniq.slice(0,6));
 const longs=[]; for(const x of bots){ const v=await ev(x,()=>({fr:window.__fr,long:window.__long})); longs.push(x.nm+':'+v.long); } L('travadas >1,5s por robô: '+longs.join(' '));
 const tot=Object.values(R).flat(), ok=tot.filter(c=>c.ok).length; L(`RESUMO: ${ok}/${tot.length} verificações passaram`);
 fs.writeFileSync('/tmp/super-teste.json',JSON.stringify({R,log},null,1)); await b.close(); srv.kill(); console.log('FIM'); process.exit(0); })();
