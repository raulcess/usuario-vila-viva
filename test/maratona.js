// Maratona: 5 robôs com perfis diferentes jogando por muito tempo num servidor LOCAL (nunca no Render/Upstash).
// Mede travadas, memória, erros, avisos, ritmo de conquistas, repetição de falas, divergência entre computadores,
// troca de anfitrião, recarga de página e reinício do servidor (proteção do progresso).
// Uso: node test/maratona.js [minutos] [porta] [pasta de saída]
const {chromium}=require('playwright'); const {spawn,execSync}=require('child_process'); const fs=require('fs'); const path=require('path');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const MIN=+(process.argv[2]||60), PORT=+(process.argv[3]||3797), OUT=process.argv[4]||'/tmp/maratona', SALA='mara'+Date.now(), DATA='/tmp/mara-data-'+Date.now();
fs.mkdirSync(OUT,{recursive:true});
const NAMES=[['Ana','Reis',true,'lenhador','coletor'],['Beto','Lima',false,'explorador','explorador'],['Caio','Prado',false,'cacador','cacador'],['Duda','Sales',true,'coletor','social'],['Eva','Costa',true,'fazendeiro','fazenda']];
const T0=Date.now(), mins=()=>(Date.now()-T0)/60000; const LOG=[], EV=[], SAMPLES=[], DIV=[], CHECKS=[];
const L=m=>{ const s=`[${mins().toFixed(1)}m] ${m}`; LOG.push(s); console.log(s); };
const evn=(kind,bot,det)=>{ EV.push({t:+mins().toFixed(2),kind,bot,det}); };
const check=(nome,ok,det)=>{ CHECKS.push({nome,ok:!!ok,det}); L(`${ok?'OK ':'FALHOU'} ${nome}${det?' · '+JSON.stringify(det).slice(0,240):''}`); };
let srv=null; const startSrv=()=>{ srv=spawn('node',['server.js'],{cwd:path.resolve(__dirname,'..'),env:Object.assign({},process.env,{PORT,DATA_DIR:DATA,ADMIN_KEY:'local-maratona'}),stdio:'ignore'}); };
const INIT=()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs',JSON.stringify({ask134:0,snd:0})); localStorage.setItem('vila-tips144','{"dt":1,"obra":1,"oficina":1,"troca":1,"cais":1,"noite":1}');
  window.__fr=0; window.__long=0; window.__worst=0; let last=performance.now(); const f=t=>{ window.__fr++; const d=t-last; if(d>1000) window.__long++; if(d>window.__worst) window.__worst=d; last=t; requestAnimationFrame(f); }; requestAnimationFrame(f);
  window.__toasts=[]; let lastT=''; setInterval(()=>{ const el=document.getElementById('toast'); if(!el) return; const tx=el.hasAttribute('data-off')?'':el.textContent; if(tx&&tx!==lastT) window.__toasts.push({t:Date.now(),tx}); lastT=tx; if(window.__toasts.length>4000) window.__toasts.splice(0,1000); },250);
  window.__lines=[]; const seen=new Map(); setInterval(()=>{ try{ const S=window.__vila&&window.__vila.S; if(!S||!S.ents) return; const now=Date.now(); for(const e of S.ents){ if(e.id===S.ctrl||!e.say||!e.say.txt) continue; const k=e.id+'|'+e.say.txt; if(seen.has(k)&&now-seen.get(k)<9000) continue; seen.set(k,now); window.__lines.push({t:now,id:e.id,tx:e.say.txt}); } if(window.__lines.length>6000) window.__lines.splice(0,2000); }catch(e){} },1500); };
(async()=>{
 startSrv(); await sleep(1800);
 const b=await chromium.launch({args:['--js-flags=--expose-gc']}); const bots=[];
 async function mk(i,suffix){ const ctx=await b.newContext({viewport:{width:900,height:620}}); const pg=await ctx.newPage(); const n=NAMES[i]; const bot={i,pg,ctx,nm:n[0]+(suffix||''),prof:n[4],errs:[],act:{},stuck:0,alive:true};
  pg.on('pageerror',e=>{ bot.errs.push(e.message); evn('erro',bot.nm,e.message.slice(0,300)); });
  pg.on('console',m=>{ if(m.type()==='error'&&!/favicon|ERR_|404|WebSocket|net::/.test(m.text())){ bot.errs.push('console: '+m.text().slice(0,200)); evn('console',bot.nm,m.text().slice(0,300)); } });
  await pg.addInitScript(INIT); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(i?5000:3500);
  await pg.evaluate(n=>window.__vila.born({name:n[0],sn:n[1],fem:n[2],hair:'#222',skin:'#c68642',prof:n[3]}),[bot.nm,n[1],n[2],n[3]]); await sleep(2500);
  await pg.keyboard.press('Escape').catch(()=>{}); bot.id=await pg.evaluate(()=>window.__vila.S.ctrl); return bot; }
 const ev=(bot,fn,arg)=>bot.pg.evaluate(fn,arg).catch(e=>({__err:String(e).slice(0,200)}));
 const roles=async()=>{ for(const x of bots){ x.role=await ev(x,()=>String(window.__vila.role)); } return bots.map(x=>x.nm+':'+x.role).join(' '); };
 const host=()=>bots.find(x=>x.role==='host')||bots[0];
 for(let i=0;i<5;i++){ bots.push(await mk(i)); L(`${NAMES[i][0]} entrou (${NAMES[i][4]})`); }
 await sleep(3000); L('papéis: '+await roles());
 // ---------- ações no jogo ----------
 const ST=x=>ev(x,()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); if(!p) return null; const w=V.u158?null:null; const sb=document.getElementById('sheet'); return {x:p.x,y:p.y,hun:p.hun==null?100:p.hun,thi:p.thi==null?100:p.thi,mg:!!document.querySelector('.mg,#mg,[id^="mg"]:not([hidden])')&&false,sheet:sb&&!sb.hidden,walking:V.bot.walking(),hp:p.hp,dead:!S.ents.includes(p)}; });
 const arrive=async(x,ms)=>{ const t=Date.now(); let lp=null, still=0; while(Date.now()-t<ms){ await sleep(500); const s=await ev(x,()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); return p?[p.x,p.y,V.bot.walking()]:null; }); if(!s||s.__err) return false; if(!s[2]) return true; const k=s[0]+','+s[1]; if(k===lp){ if(++still>=8){ x.stuck++; evn('parado',x.nm,{pos:k}); await ev(x,()=>window.__vila.bot.stop()); return false; } } else { still=0; lp=k; } } await ev(x,()=>window.__vila.bot.stop()); evn('demorou',x.nm,{ms}); return false; };
 const goNear=async(x,kind)=>{ const tg=await ev(x,k=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); if(!p) return null; const W=Math.round(Math.sqrt(S.ground.length)), O=V.OG?V.OG.O:V.u160.OG.O;
   const T={arvore:[O.TREE,O.PINE,O.OAK],arbusto:[O.BUSH],pedra:[O.ROCK,O.CLAY],flor:[O.FLOWER]}[k]; let best=null,bd=1e9;
   if(T){ for(let dy=-22;dy<=22;dy++) for(let dx=-22;dx<=22;dx++){ const xx=p.x+dx,yy=p.y+dy; if(xx<1||yy<1||xx>=W-1||yy>=W-1) continue; const i=yy*W+xx; if(!S.explored[i]||!T.includes(S.obj[i])) continue; const d=Math.abs(dx)+Math.abs(dy)+Math.random()*3; if(d<bd){ bd=d; best=[xx,yy]; } } }
   else if(k==='bicho'){ for(const a of S.animals){ if(a.hp<=0||a.boss||!(a.kind==='cervo'||a.kind==='lebre'||a.kind==='faisao'||a.kind==='esquilo'||a.kind==='pato'||a.kind==='tatu')) continue; const d=Math.abs(a.x-p.x)+Math.abs(a.y-p.y); if(d<bd&&d<30&&S.explored[a.y*W+a.x]){ bd=d; best=[a.x,a.y]; } } }
   else if(k==='morador'){ const L=S.ents.filter(e=>e.id!==p.id&&e.age>=12&&!e.inHome&&e.state!=='sleep'&&Math.abs(e.x-p.x)+Math.abs(e.y-p.y)<30); if(L.length){ const e=L[Math.floor(Math.random()*L.length)]; best=[e.x,e.y,e.id]; } }
   else if(k==='armazem'){ const B=Object.values(S.blds).filter(b=>b&&b.done&&(b.type==='armazem'||b.type==='fogueira')).sort((a,c)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(c.x-p.x,c.y-p.y)); if(B[0]) best=[B[0].x,B[0].y,B[0].id]; }
   else if(k==='fronteira'){ const C=[]; for(let t=0;t<4000&&C.length<40;t++){ const xx=1+Math.floor(Math.random()*(W-2)), yy=1+Math.floor(Math.random()*(W-2)), i=yy*W+xx; if(!S.explored[i]||!V.walkable(xx,yy)) continue; if(!S.explored[i-1]||!S.explored[i+1]||!S.explored[i-W]||!S.explored[i+W]) C.push([xx,yy,Math.hypot(xx-p.x,yy-p.y)]); } C.sort((a,c)=>c[2]-a[2]); const pickF=C.slice(0,12); if(pickF.length) best=pickF[Math.floor(Math.random()*pickF.length)].slice(0,2); }
   if(!best) return null; V.bot.walkTo(best[0],best[1]); return {tx:best[0],ty:best[1],id:best[2],walk:V.bot.walking()}; },kind);
   if(!tg||tg.__err){ return null; } if(!tg.walk){ return tg; } const ok=await arrive(x,kind==='fronteira'?45000:25000); tg.ok=ok; return tg; };
 const faceTo=(x,tx,ty)=>ev(x,a=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); if(!p) return; const dx=Math.sign(a[0]-p.x), dy=Math.sign(a[1]-p.y); p.face=Math.abs(a[0]-p.x)>=Math.abs(a[1]-p.y)?[dx||0,dx?0:dy]:[0,dy||1]; },[tx,ty]);
 const hold=async(x,key,ms)=>{ await x.pg.keyboard.down(key); await sleep(ms); await x.pg.keyboard.up(key); };
 const press=(x,key)=>x.pg.keyboard.press(key).catch(()=>{});
 const mgGuard=async x=>{ const m=await ev(x,()=>{ const V=window.__vila; return !!(V.MG||document.querySelector('#mg:not([hidden]),.mgwrap:not([hidden])')); }); if(m&&!m.__err){ for(let k=0;k<12;k++){ await press(x,['Space','Digit1','Digit2','Digit3'][k%4]); await sleep(400); } await press(x,'Escape'); x.act.mg=(x.act.mg||0)+1; } };
 const needs=async x=>{ const s=await ST(x); if(!s||s.__err) return; if(s.hun<45||s.thi<45){ await press(x,'KeyQ'); x.act.comer=(x.act.comer||0)+1; } if(s.sheet) await press(x,'Escape'); };
 const deliver=async x=>{ const w=await ev(x,()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); let s=0; for(const k in p.bag) if(k!=='moedas') s+=+p.bag[k]||0; return s; }); if(w>40){ const t=await goNear(x,'armazem'); if(t){ await press(x,'KeyG'); x.act.entregar=(x.act.entregar||0)+1; await sleep(600); await press(x,'Escape'); } } };
 const gather=async(x,kind)=>{ const t=await goNear(x,kind); if(!t) { x.act.semAlvo=(x.act.semAlvo||0)+1; await goNear(x,'fronteira'); return; } await faceTo(x,t.tx,t.ty); await hold(x,'Space',3200); await mgGuard(x); x.act[kind]=(x.act[kind]||0)+1; };
 const UI=[['vila','moradores'],['vila','metas'],['vila','armazem'],['vila','diario'],['vila','guia'],['vila','comercio'],['perso','ficha'],['perso','familia'],['mochila','itens'],['build','obras'],['build','decorar'],['build','enfeites'],['caderno','pedidos'],['caderno','conquistas'],['caderno','album']];
 const uiPeek=async x=>{ const t=UI[Math.floor(Math.random()*UI.length)]; const r=await ev(x,t=>{ try{ window.__vila.p106.openSheet(t[0],t[1]); const b=document.getElementById('sheetBody'); return (b&&b.textContent.trim().length)||0; }catch(e){ return 'ERR '+e.message; } },t); if(typeof r==='string'||r<20) evn('painel vazio',x.nm,{t,r}); await sleep(700); await press(x,'Escape'); x.act.ui=(x.act.ui||0)+1; };
 const FR=['oi gente','bora construir','alguém troca madeira?','vou pescar','kkk','que vila bonita','onde fica o armazém?','tô com fome'];
 const PROFILE={
  coletor:async x=>{ const r=Math.random(); if(r<.55) await gather(x,'arvore'); else if(r<.75) await gather(x,'pedra'); else if(r<.85) await deliver(x); else if(r<.93) await uiPeek(x); else { await press(x,'KeyG'); } },
  explorador:async x=>{ const r=Math.random(); if(r<.55){ await x.pg.keyboard.down('Shift'); await goNear(x,'fronteira'); await x.pg.keyboard.up('Shift'); x.act.explorar=(x.act.explorar||0)+1; }
    else if(r<.65){ await press(x,'KeyM'); await sleep(900); await press(x,'Escape'); x.act.mapa=(x.act.mapa||0)+1; }
    else if(r<.72){ await ev(x,()=>{ const U=window.__vila.u160,S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); const L=U.notes(); if(L.length<20) L.push({x:p.x,y:p.y,n:'Lugar '+(L.length+1),ic:'⭐'}); U.setNotes(L); }); x.act.nota=(x.act.nota||0)+1; }
    else if(r<.8){ for(let k=0;k<6;k++){ await x.pg.keyboard.down('Shift'); await hold(x,['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'][Math.floor(Math.random()*4)],900); await x.pg.keyboard.up('Shift'); } x.act.corrida=(x.act.corrida||0)+1; }
    else if(r<.88){ await press(x,'KeyL'); await sleep(600); await press(x,'Escape'); x.act.calendario=(x.act.calendario||0)+1; }
    else if(r<.94) await gather(x,'arbusto'); else await uiPeek(x); },
  cacador:async x=>{ const r=Math.random(); if(r<.6){ const t=await goNear(x,'bicho'); if(t){ await faceTo(x,t.tx,t.ty); await hold(x,'Space',2500); await press(x,'KeyX'); await mgGuard(x); x.act.caca=(x.act.caca||0)+1; } else x.act.semBicho=(x.act.semBicho||0)+1; }
    else if(r<.8) await gather(x,'arbusto'); else if(r<.9) await deliver(x); else await uiPeek(x); },
  social:async x=>{ const r=Math.random(); if(r<.4){ const t=await goNear(x,'morador'); if(t&&t.id!=null){ const res=await ev(x,id=>{ const V=window.__vila; V.openPerson95(id); const bs=[...document.querySelectorAll('#sheetBody button')].filter(b=>!b.disabled&&/Conversar|Elogiar|Contar|Brincar|Presente|Dar/i.test(b.textContent)); if(bs.length){ const b=bs[Math.floor(Math.random()*bs.length)]; const t=b.textContent.trim(); b.click(); return t; } return null; },t.id); await sleep(800); await press(x,'Escape'); x.act.conversa=(x.act.conversa||0)+1; if(res) x.act['b:'+res.slice(0,14)]=(x.act['b:'+res.slice(0,14)]||0)+1; } }
    else if(r<.55){ await ev(x,t=>{ const V=window.__vila; if(typeof V.chat==='function') V.chat(t); },FR[Math.floor(Math.random()*FR.length)]); x.act.chat=(x.act.chat||0)+1; }
    else if(r<.68){ await x.pg.keyboard.down('Shift'); await press(x,'Digit'+(1+Math.floor(Math.random()*9))); await x.pg.keyboard.up('Shift'); await sleep(2500); x.act.gesto=(x.act.gesto||0)+1; }
    else if(r<.8) await uiPeek(x); else if(r<.9) await gather(x,'arbusto'); else { await press(x,'KeyN'); await sleep(500); await press(x,'Escape'); x.act.avisos=(x.act.avisos||0)+1; } },
  fazenda:async x=>{ const r=Math.random(); if(r<.5) await gather(x,'arbusto'); else if(r<.62){ await ev(x,()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.frutas=Math.max(p.bag.frutas|0,4); }); await ev(x,()=>window.__vila.p106.openSheet('build','enfeites')); await sleep(400); const ok=await ev(x,()=>{ const b=document.querySelector('[data-fc160="'+(1+Math.floor(Math.random()*4))+'"]'); if(b) b.click(); const s=document.querySelector('[data-small="flores"]'); if(s&&!s.disabled){ s.click(); return true; } return false; }); await sleep(400); if(ok===true){ await hold(x,'ArrowRight',300); await press(x,'Space'); await sleep(300); await press(x,'Escape'); x.act.flores=(x.act.flores||0)+1; } else { await press(x,'Escape'); x.act.semFlor=(x.act.semFlor||0)+1; } }
    else if(r<.72){ await ev(x,()=>{ const V=window.__vila; const PREF=null; }); await press(x,'Digit1'); x.act.barra=(x.act.barra||0)+1; }
    else if(r<.85) await deliver(x); else await uiPeek(x); } };
 // barra rápida da Eva com comida
 await ev(bots[4],()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.pao=(p.bag.pao|0)+6; try{ const k='vila-viva-prefs', P=JSON.parse(localStorage.getItem(k)||'{}'); }catch(e){} });
 await ev(bots[4],()=>{ window.__vila.p106.openSheet('mochila','itens'); const s=document.querySelector('[data-hb160="0"]'); if(s){ const o=[...s.options].find(o=>o.value==='f:pao'); if(o){ s.value=o.value; s.dispatchEvent(new Event('change',{bubbles:true})); } } }); await press(bots[4],'Escape');
 let running=true; const loops=bots.map(x=>(async()=>{ while(running&&x.alive){ try{ await needs(x); await PROFILE[x.prof](x); }catch(e){ evn('robô',x.nm,String(e).slice(0,160)); await sleep(1000); } await sleep(300+Math.random()*700); } })());
 // ---------- medições ----------
 const sample=async()=>{ const row={t:+mins().toFixed(1),bots:{}}; for(const x of bots){ if(!x.alive) continue; const v=await ev(x,()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const C=V.u163?V.u163.CAD():{a:{},c:{}}; let tiers=0, sp=0; for(const k in C.a){ if(k.startsWith('sp_')) sp++; else if(!k.startsWith('col_')) tiers+=C.a[k]|0; }
     const fr=window.__fr, lg=window.__long, wo=window.__worst; window.__fr=0; window.__worst=0; const T=window.__toasts.splice(0); const Ln=window.__lines.splice(0);
     let land=0,seen=0; for(let i=0;i<S.ground.length;i+=7){ const g=S.ground[i]; if(g>=2&&g<=6){ land++; if(S.explored[i]) seen++; } }
     return {fr,long:lg,worst:Math.round(wo),heap:performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null,dom:document.getElementsByTagName('*').length,toasts:T,lines:Ln,tiers,sp,first:p?Object.keys(p.firsts||{}).length:0,moedas:p?p.bag.moedas|0:0,hun:p?Math.round(p.hun==null?100:p.hun):null,thi:p?Math.round(p.thi==null?100:p.thi):null,role:String(V.role),day:S.day,season:S.season,hour:Math.round(((S.t%1)*24+6)%24*10)/10,pop:S.ents.length,blds:Object.keys(S.blds).length,joy:Math.round(S.joy||0),expl:land?Math.round(seen/land*100):0,corrida:(C.c&&C.c.corrida165)|0,stored:JSON.stringify(localStorage).length}; });
     if(v&&!v.__err){ v.fps=Math.round(v.fr/((Date.now()-(x.lastS||T0))/1000)); x.lastS=Date.now(); row.bots[x.nm]={...v,toasts:v.toasts.length,lines:v.lines.length,stuck:x.stuck,act:Object.assign({},x.act)}; (x.allToasts=x.allToasts||[]).push(...v.toasts); (x.allLines=x.allLines||[]).push(...v.lines); } else row.bots[x.nm]={err:v&&v.__err}; }
   try{ const o=execSync(`ps -o rss=,pcpu= -p ${srv.pid}`).toString().trim().split(/\s+/); row.srv={rssMB:Math.round(+o[0]/1024),cpu:+o[1]}; }catch(e){ row.srv=null; } try{ row.dataKB=Math.round(+execSync(`du -sk ${DATA}`).toString().split(/\s+/)[0]); }catch(e){}
   SAMPLES.push(row); const h=row.bots[host().nm]||{}; L(`amostra: dia ${h.day} ${h.hour}h pop ${h.pop} prédios ${h.blds} · fps ${Object.values(row.bots).map(b=>b.fps).join('/')} · heap ${Object.values(row.bots).map(b=>b.heap).join('/')}MB · conquistas ${Object.values(row.bots).map(b=>b.tiers).join('/')} · srv ${row.srv&&row.srv.rssMB}MB`); };
 const snap=x=>ev(x,()=>{ const S=window.__vila.S; let dec=0; for(const k in (S.dec136||{})) dec+=S.dec136[k].s.length+(S.dec136[k].f?1:0); let nan=0; for(const k in S.stock) if(!Number.isFinite(+S.stock[k])) nan++; return {day:S.day,blds:Object.keys(S.blds).length,ents:S.ents.length,dec,stock:Math.round(Object.values(S.stock).reduce((a,b)=>a+(+b||0),0)),nan,flowers:(()=>{ let n=0; for(let i=0;i<S.obj.length;i++) if(S.obj[i]===8) n++; return n; })()}; });
 const divCheck=async tag=>{ await roles(); const H=host(), hs=await snap(H), d=[]; for(const x of bots){ if(x===H||!x.alive) continue; const s=await snap(x); if(s.__err){ d.push({nm:x.nm,err:s.__err}); continue; } if(s.blds!==hs.blds||Math.abs(s.ents-hs.ents)>1||s.dec!==hs.dec||s.day!==hs.day||Math.abs(s.flowers-hs.flowers)>2) d.push({nm:x.nm,s}); } DIV.push({t:+mins().toFixed(1),tag,hs,d}); L(`divergência ${tag}: ${d.length?JSON.stringify(d).slice(0,300):'nenhuma'} (anfitrião ${H.nm})`); return d; };
 const tEnd=T0+MIN*60000; let lastS=0, lastD=Date.now(), did={}; L(`jogo por ${MIN} min`);
 while(Date.now()<tEnd){ await sleep(5000); const m=mins();
  if(Date.now()-lastS>=60000){ lastS=Date.now(); await sample(); }
  if(Date.now()-lastD>=300000){ lastD=Date.now(); await divCheck('periódica'); }
  if(m>=MIN*.3&&!did.reload){ did.reload=1; const g=bots[2]; g.alive=false; const before=g.id; await g.pg.reload(); await sleep(8000); await ev(g,()=>{ const bt=[...document.querySelectorAll('#ecard button')].find(x=>/Continuar/i.test(x.textContent)); bt&&bt.click(); }); await sleep(3000); const after=await ev(g,()=>window.__vila.S.ctrl); check('recarga da página no meio do jogo volta no mesmo personagem',after===before,{before,after}); g.alive=true; loops.push((async()=>{ while(running&&g.alive){ try{ await needs(g); await PROFILE[g.prof](g); }catch(e){ await sleep(1000); } await sleep(500); } })()); }
  if(m>=MIN*.5&&!did.host){ did.host=1; await roles(); const H=host(); const d0=await snap(H); H.alive=false; await H.ctx.close(); bots.splice(bots.indexOf(H),1); L(`anfitrião ${H.nm} saiu`); await sleep(15000); const rr=await roles(); const nh=bots.filter(x=>x.role==='host').length; const s2=nh?await snap(host()):null;
    check('anfitrião sai com 4 jogando e outro assume',nh===1,rr); check('novo anfitrião mantém prédios, decoração e dia',s2&&s2.blds>=d0.blds&&s2.dec===d0.dec&&s2.day>=d0.day,{antes:d0,depois:s2});
    const nb=await mk(H.i,'2'); bots.push(nb); loops.push((async()=>{ while(running&&nb.alive){ try{ await needs(nb); await PROFILE[nb.prof](nb); }catch(e){ await sleep(1000); } await sleep(500); } })()); L(`${nb.nm} entrou de novo como jogador novo`); }
 }
 running=false; await sleep(8000); await sample(); const dFinal=await divCheck('final'); check('no fim, convidados iguais ao anfitrião',!dFinal.length,dFinal.slice(0,3));
 // ---------- reinício do servidor: o progresso sobrevive? ----------
 await roles(); const H=host(); const before=await snap(H); await ev(H,()=>{ try{ window.__vila.force&&window.__vila.force(); }catch(e){} }); await sleep(12000);
 srv.kill(); L('servidor desligado'); await sleep(4000); startSrv(); await sleep(3000); L('servidor ligado de novo');
 for(const x of bots) await x.ctx.close().catch(()=>{});
 const nb=await (async()=>{ const ctx=await b.newContext({viewport:{width:900,height:620}}); const pg=await ctx.newPage(); await pg.addInitScript(INIT); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(9000); return {pg,ctx}; })();
 const after=await nb.pg.evaluate(()=>{ const S=window.__vila.S; let dec=0; for(const k in (S.dec136||{})) dec+=S.dec136[k].s.length+(S.dec136[k].f?1:0); return {day:S.day,blds:Object.keys(S.blds).length,ents:S.ents.length,dec}; }).catch(e=>({err:String(e)}));
 check('servidor reinicia e a vila volta com o progresso',after&&!after.err&&after.day>=before.day-1&&after.blds>=before.blds-1&&after.dec>=before.dec-2,{antes:before,depois:after});
 // ---------- resumo ----------
 const allBots=[...new Set(SAMPLES.flatMap(s=>Object.keys(s.bots)))];
 const toastsAll=[], linesAll=[]; for(const x of [...bots]){ (x.allToasts||[]).forEach(t=>toastsAll.push({b:x.nm,...t})); (x.allLines||[]).forEach(l=>linesAll.push({b:x.nm,...l})); }
 fs.writeFileSync(path.join(OUT,'maratona.json'),JSON.stringify({MIN,CHECKS,EV,SAMPLES,DIV,LOG,acts:Object.fromEntries(bots.map(x=>[x.nm,x.act]))},null,1));
 fs.writeFileSync(path.join(OUT,'avisos.json'),JSON.stringify(toastsAll)); fs.writeFileSync(path.join(OUT,'falas.json'),JSON.stringify(linesAll));
 const ok=CHECKS.filter(c=>c.ok).length; L(`RESUMO: ${ok}/${CHECKS.length} verificações · ${EV.filter(e=>e.kind==='erro').length} erros de JS · ${EV.filter(e=>e.kind==='parado').length} vezes parado`);
 await b.close(); srv.kill(); console.log('FIM'); process.exit(0); })();
