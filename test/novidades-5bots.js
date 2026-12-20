// 5 robôs nas novidades: monstros novos, Lua de Sangue com chefe, menus novos (PC e celular)
const {chromium,devices}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=+process.argv[2]||3920, SALA='nov'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/nov'+Date.now()}),stdio:'ignore'});
const F=[], OBS=[]; const chk=(c,t,d)=>{ console.log(c?'ok':'FALHA',t,d!==undefined?JSON.stringify(d).slice(0,300):''); if(!c) F.push(t+' '+JSON.stringify(d||'').slice(0,200)); }; const obs=(t,d)=>{ OBS.push(t+(d!==undefined?' '+JSON.stringify(d).slice(0,300):'')); console.log('obs',t,d!==undefined?JSON.stringify(d).slice(0,300):''); };
const K=['sapo','enguia','mosquitos','lobisomem','coruja','arvore_viva','yeti','lobo_neve','aguia','mimico','toupeira','mineiro'];
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[]; const P=[];
 const mk=async(nm,i,cel)=>{ const opts=cel?Object.assign({},devices['iPhone 13']):{viewport:{width:1100,height:720}}; const c=await b.newContext(opts); const pg=await c.newPage(); pg.nm=nm; pg.cel=cel; pg.on('pageerror',e=>errs.push(nm+': '+e.message)); pg.on('console',m=>{ if(m.type()==='error'&&!/favicon|net::|Failed to load|404|WebSocket/.test(m.text())) errs.push(nm+' console: '+m.text().slice(0,200)); });
  await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4500); await pg.evaluate(a=>window.__vila.born({name:a[0],fem:!!a[1],hair:'#222',skin:'#c68642',prof:'cacador'}),[nm,i%2]); await sleep(2500); await pg.evaluate(()=>{ ['jr71','mm160'].forEach(i=>{ const e=document.getElementById(i); if(e) e.remove(); }); });
  // robô: ataca qualquer monstro perto e se mexe
  await pg.evaluate(()=>{ window.__fps=[]; let n=0,t0=performance.now(); (function loop(){ n++; const t=performance.now(); if(t-t0>=2000){ window.__fps.push(Math.round(n*1000/(t-t0))); n=0; t0=t; } requestAnimationFrame(loop); })();
   window.__bot=setInterval(()=>{ try{ const V=window.__vila,S=V.S; if(!S||V.lobby) return; const p=S.ents.find(e=>e.id===S.ctrl); if(!p) return; document.dispatchEvent(new KeyboardEvent('keydown',{key:'Shift'})); document.dispatchEvent(new KeyboardEvent('keyup',{key:'Shift'}));
    let best=null,bd=7; for(const a of S.animals){ if(!V.MON[a.kind]) continue; const d=Math.abs(a.x-p.x)+Math.abs(a.y-p.y); if(d<bd){ bd=d; best=a; } } if(!best) return;
    if(bd>1){ for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]]){ const x=best.x+dx,y=best.y+dy; if(V.walkable(x,y)&&!S.animals.some(o=>o.x===x&&o.y===y)){ p.x=x;p.y=y;p.fx=x;p.fy=y;p.moveP=1;p.path=[]; p.face=[-dx,-dy]; break; } } } else p.face=[Math.sign(best.x-p.x),Math.sign(best.y-p.y)];
    if((p.hp||10)<3) p.hp=10; const nb=S.animals.find(o=>o.id===best.id); if(nb&&Math.abs(nb.x-p.x)+Math.abs(nb.y-p.y)<=1) V.u197.hit(nb.id); else V.act(); }catch(e){} },650); });
  P.push(pg); return pg; };
 const h=await mk('Ana',0,false); for(const [nm,cel] of [['Beto',false],['Caio',false],['Duda',true],['Eva',true]]) await mk(nm,P.length,cel); await sleep(3000);
 const E=(pg,f,a)=>pg.evaluate(f,a).catch(e=>({__err:e.message}));
 const roles=await Promise.all(P.map(p=>E(p,()=>window.__vila.role))); chk(roles.filter(r=>r==='host').length===1,'um anfitrião e 4 convidados',roles);
 // ===== A: monstros novos, um robô por grupo de monstros
 const T0=Date.now(); const kills0=await E(h,()=>({...(window.__vila.S.stats||{})}));
 await E(h,K=>{ const V=window.__vila,S=V.S; S.day=Math.max(S.day,20); S.season=3; window.__spw={}; },K);
 const groups=[['sapo','enguia','mosquitos'],['lobisomem','coruja','arvore_viva'],['yeti','lobo_neve','aguia'],['toupeira','mineiro','mimico'],['sapo','yeti','lobisomem']];
 const res={};
 for(let r=0;r<2;r++){ for(let i=0;i<5;i++){ const pg=P[i]; const pos=await E(pg,()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return [p.x,p.y,S.ctrl]; });
   await E(h,([ks,pos])=>{ const V=window.__vila,S=V.S; ks.forEach((k,j)=>{ for(let t=0;t<30;t++){ const x=pos[0]+((Math.random()*10)|0)-5, y=pos[1]+((Math.random()*10)|0)-5; if(Math.abs(x-pos[0])+Math.abs(y-pos[1])<3) continue; if(!V.walkable(x,y)||S.animals.some(a=>a.x===x&&a.y===y)) continue; const a=V.mkAnimal(k,x,y); a.hx=x;a.hy=y;a.mode='wild'; S.animals.push(a); window.__spw[a.id]={k,t:Date.now(),hp:a.hp}; break; } }); },[groups[i],pos]); }
   await sleep(45000); }
 const st=await E(h,K=>{ const S=window.__vila.S; const alive={}; S.animals.forEach(a=>{ if(K.includes(a.kind)) alive[a.kind]=(alive[a.kind]||0)+1; }); const sp={}; Object.values(window.__spw).forEach(v=>sp[v.k]=(sp[v.k]||0)+1); const dead={}; for(const [id,v] of Object.entries(window.__spw)){ if(!S.animals.some(a=>a.id===+id)) dead[v.k]=(dead[v.k]||0)+1; } return {sp,dead,alive}; },K);
 obs('monstros novos: colocados / derrotados / vivos',st); chk(Object.values(st.dead).reduce((a,b)=>a+b,0)>=8,'robôs derrotam monstros novos',st.dead);
 const pc=await Promise.all(P.map(p=>E(p,()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {hp:p.hp,bag:Object.entries(p.bag||{}).filter(([k,v])=>['pena','pele_lobo','garra','veneno','pele_urso','moedas','gema','resina','madeira'].includes(k)&&v>0).map(([k,v])=>k+':'+v).join(' ')}; })));
 obs('o que cada robô carrega depois da caça',pc.map((x,i)=>P[i].nm+' '+x.bag));
 const div=await Promise.all(P.slice(1).map(p=>E(p,K=>window.__vila.S.animals.filter(a=>K.includes(a.kind)).length,K))); const hv=await E(h,K=>window.__vila.S.animals.filter(a=>K.includes(a.kind)).length,K); chk(div.every(n=>Math.abs(n-hv)<=2),'convidados veem os mesmos monstros novos',{hv,div});
 // ===== B: Lua de Sangue com 5 e chefe
 await E(h,()=>{ const S=window.__vila.S; S.animals.filter(a=>window.__vila.MON[a.kind]&&!a.tame).slice().forEach(a=>S.animals.splice(S.animals.indexOf(a),1)); S.season=1; Object.assign(S.stock,{tabuas:300,pedra:80,barras:20,tecido:20,ervas:20,carvao:30,pao:20}); });
 await E(h,()=>window.__vila.u186.lsCmd186('marcar')); await sleep(900);
 for(const k of ['portao','torre','torre','balista','barricada','barricada','enfermaria','lanterna','lanterna']){ await E(h,k=>window.__vila.u186.lsCmd186('struct',k),k); await sleep(160); }
 const els=await E(h,()=>window.__vila.S.ents.filter(window.__vila.u186.lsElig186).map(e=>e.id)); for(const id of els.slice(0,6)){ await E(h,id=>window.__vila.u186.lsCmd186('def',{id,po:'portao'}),id); await sleep(150); }
 await E(P[1],()=>window.__vila.u192.lsSetRole192('cura')); await E(P[2],()=>window.__vila.u192.lsSetRole192('reparo')); await E(P[3],()=>window.__vila.u192.lsSetRole192('linha'));
 await E(h,()=>{ const L=window.__vila.S.ls186; L.w=9; L.ph='respiro'; L.dec=0; L.u=Date.now()+500; }); 
 // todos vão para o estandarte
 await sleep(1500); const ban=await E(h,()=>{ const L=window.__vila.S.ls186; const s=L.st.find(x=>x.k==='estandarte'); return [s.x,s.y]; });
 for(const pg of P) await E(pg,b=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); for(let r=1;r<5;r++) for(const [dx,dy] of [[r,0],[-r,0],[0,r],[0,-r],[r,r]]){ if(V.walkable(b[0]+dx,b[1]+dy)){ p.x=b[0]+dx;p.y=b[1]+dy;p.fx=p.x;p.fy=p.y;p.moveP=1;p.path=[]; return; } } },ban);
 let boss=null; for(let i=0;i<40&&!boss;i++){ await sleep(500); boss=await E(h,()=>{ const S=window.__vila.S,a=S.animals.find(window.__vila.u188.isBoss188); return a?{id:a.id,k:a.kind,hp:a.hp}:null; }); }
 chk(!!boss,'chefe da onda 10 aparece',boss); await sleep(1500);
 const intro=await Promise.all(P.map(p=>E(p,()=>window.__vila.u196.LS196.seen.size))); chk(intro.every(n=>n>=1),'os 5 viram a entrada do chefe',intro);
 const tB=Date.now(); let done=false, ph2=false, maxTg=0; while(Date.now()-tB<150000){ await sleep(2500); const s=await E(h,()=>{ const S=window.__vila.S,L=S.ls186,a=L.bh&&S.animals.find(x=>x.id===L.bh.id); return {ph:L.ph,w:L.w,bph:L.bh&&L.bh.ph,alive:!!a,hp:a&&a.hp,tg:(L.tg||[]).length}; }); if(s.bph===2) ph2=true; maxTg=Math.max(maxTg,s.tg|0); if(!s.alive){ done=true; break; } if(s.ph==='fim') break; }
 const bt=Math.round((Date.now()-tB)/1000); obs('tempo para derrubar o chefe com 5 robôs (s)',{bt,done,ph2,maxTg});
 chk(done,'5 robôs derrubam o chefe da onda 10',bt); chk(ph2||!done,'chefe passou pela fase 2');
 await sleep(2000); const lo=await E(h,()=>window.__vila.S.lsLore198); obs('lenda dos chefes',lo);
 const gst=await Promise.all(P.map(p=>E(p,()=>{ const L=window.__vila.S.ls186; return L?L.ph+':'+L.w:'-'; }))); chk(new Set(gst).size===1,'os 5 na mesma fase e onda',gst);
 await E(h,()=>{ const V=window.__vila,S=V.S,L=S.ls186; L.q=[]; S.animals.filter(V.u186.isLs186).slice().forEach(a=>S.animals.splice(S.animals.indexOf(a),1)); }); await sleep(3000); await E(h,()=>window.__vila.u186.lsApplyCmd186('sino',null,'bot')); await sleep(3000);
 const tt=await Promise.all(P.map(p=>E(p,()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return (p.tt||[]).length; }))); obs('títulos de cada robô depois da noite',tt); chk(tt.filter(n=>n>0).length>=4,'títulos chegam para quase todos',tt);
 const rw=await E(h,()=>(window.__vila.S.lsRw186||[]).length); obs('tesouros sorteados',rw);
 // ===== C: menus (PC e celular)
 for(const pg of P){ await E(pg,()=>clearInterval(window.__bot)); }
 for(const pg of P){ await pg.keyboard.press('Escape').catch(()=>{}); await sleep(400); if(!(await E(pg,()=>!!document.getElementById('cfg86')))){ await E(pg,()=>{ const b=[...document.querySelectorAll('button')].find(b=>/⚙|Configura/.test(b.textContent)&&b.offsetParent); b&&b.click(); }); await sleep(400); if(!(await E(pg,()=>!!document.getElementById('cfg86')))){ await E(pg,()=>{ const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='☰'&&b.offsetParent); b&&b.click(); }); await sleep(300); await E(pg,()=>{ const b=[...document.querySelectorAll('button')].find(b=>/Configura/.test(b.textContent)&&b.offsetParent); b&&b.click(); }); await sleep(400); } }
  const ok=await E(pg,()=>!!document.getElementById('cfg86')); if(!ok){ chk(false,pg.nm+': abre a engrenagem'); continue; }
  for(const t of ['som','imagem','geral']){ await E(pg,t=>{ const b=document.querySelector(`#cfg86 [data-cfgt="${t}"]`); b&&b.click(); },t); await sleep(250); }
  const ov=await E(pg,()=>{ const o=document.getElementById('cfg86'); return o.scrollWidth>o.clientWidth+1||o.getBoundingClientRect().right>innerWidth+1; }); chk(!ov,pg.nm+(pg.cel?' (celular)':'')+': engrenagem sem estourar a tela');
  await E(pg,()=>{ const b=document.querySelector('#cfg86 [data-ev199]'); b&&b.click(); }); await sleep(600); const ev=await E(pg,()=>{ const b=document.getElementById('sheetBody'); return b&&/Lua de Sangue/.test(b.textContent); }); chk(ev,pg.nm+': chega na aba Eventos');
  await pg.screenshot({path:`/home/claude/work/nov_${pg.nm}.png`}); await pg.keyboard.press('Escape').catch(()=>{}); }
 // desempenho
 const fps=await Promise.all(P.map(p=>E(p,()=>window.__fps.slice(-60))));
 const fsum=fps.map((f,i)=>{ const s=f.slice().sort((a,b)=>a-b); return P[i].nm+': med '+s[Math.floor(s.length/2)]+' pior '+s[0]; }); obs('FPS por robô (mediana / pior janela de 2s)',fsum);
 const mem=await Promise.all(P.map(p=>E(p,()=>performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null))); obs('memória JS por robô (MB)',mem);
 const er={}; errs.forEach(e=>{ const k=e.slice(0,140); er[k]=(er[k]||0)+1; }); chk(errs.length===0,'sem erros de JavaScript',er);
 console.log('\nRESUMO',JSON.stringify({falhas:F,obs:OBS,min:((Date.now()-T0)/60000).toFixed(1)},null,1)); await b.close(); srv.kill(); process.exit(0); })().catch(e=>{ console.log('ERRO DO TESTE',e.stack); srv.kill(); process.exit(1); });
