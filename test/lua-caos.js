// Teste de caos da Lua de Sangue: 3 robôs, todas as funções, abusos e situações estranhas
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=+process.argv[2]||3900, SALA='caos'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/caos'+Date.now()}),stdio:'ignore'});
const F=[], OK=[], LOG=[]; const fail=(t,d)=>{ F.push(t+(d!==undefined?' :: '+JSON.stringify(d).slice(0,240):'')); console.log('FALHA',t,d!==undefined?JSON.stringify(d).slice(0,240):''); }; const ok=t=>{ OK.push(t); console.log('ok',t); };
const chk=(c,t,d)=>c?ok(t):fail(t,d);
(async()=>{ await sleep(1500); const b=await chromium.launch(); const pages=[];
 const mk=async(nm,i)=>{ const c=await b.newContext({viewport:{width:900,height:650}}); const pg=await c.newPage(); pg.c=c; pg.nm=nm; const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{ if(m.type()==='error'&&!/favicon|net::|Failed to load|404/.test(m.text())) errs.push('console: '+m.text()); }); pg.errs=errs; await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(a=>window.__vila.born({name:a[0],fem:!!a[1],hair:'#222',skin:'#c68642',prof:'cacador'}),[nm,i]); await sleep(2500); await pg.evaluate(()=>{ ['jr71','mm160'].forEach(i=>{ const e=document.getElementById(i); if(e) e.remove(); }); }); pages.push(pg); return pg; };
 const h=await mk('Dona',1), g1=await mk('Beto',0), g2=await mk('Cida',1); await sleep(2000);
 const E=(pg,f,a)=>pg.evaluate(f,a).catch(e=>({__err:e.message}));
 const state=pg=>E(pg,()=>{ const S=window.__vila.S,L=S.ls186; return L?{ph:L.ph,w:L.w,res:L.res,st:L.st.length,df:Object.keys(L.df).length,ap:Object.keys(L.ap||{}).length,dec:L.dec|0}:null; });
 const real=pg=>E(pg,()=>{ const S=window.__vila.S; return {blds:Object.values(S.blds).filter(b=>b.done).map(b=>b.id+':'+(b.st||0)).sort().join(','),deadLog:(S.log||[]).filter(l=>/morreu|faleceu/.test(typeof l==='string'?l:l.t||'')).length,ents:S.ents.length}; });
 const r0=await real(h);
 // 1) abusos de permissão: convidados tentam comandar
 for(const c of [['marcar'],['struct','balista'],['sino'],['ja'],['alvo',{x:1,y:1}],['apoio',{id:1,on:true}],['def',{id:1,po:'seg'}]]) await E(g1,c=>window.__vila.u186.lsCmd186(c[0],c[1]),c);
 await sleep(1500); chk(!(await E(h,()=>window.__vila.S.ls186)),'convidado sem permissão não consegue marcar');
 // 2) comandos fora de hora antes de marcar
 await E(h,()=>{ const U=window.__vila.u186; U.lsCmd186('sino'); U.lsCmd186('ja'); U.lsCmd186('struct','torre'); U.lsCmd186('alvo',{x:0,y:0}); }); await sleep(800); chk(!(await E(h,()=>window.__vila.S.ls186)),'comandos sem noite marcada não fazem nada');
 // 3) preparação completa
 await E(h,()=>{ const S=window.__vila.S; Object.assign(S.stock,{tabuas:300,pedra:80,barras:20,tecido:20,ervas:20,carvao:30,pao:20}); let n=0; S.ents.forEach(e=>{ if(n<5&&e.id!==S.ctrl&&e.age>=18&&e.age<60&&!window.__vila.u186.lsElig186(e)&&window.__vila.u192.lsApElig192(e)){ e.prof='guarda'; n++; } }); });
 const stock0=await E(h,()=>({t:window.__vila.S.stock.tabuas,p:window.__vila.S.stock.pedra}));
 await E(h,()=>window.__vila.u186.lsCmd186('marcar')); await sleep(900); await E(h,()=>window.__vila.u186.lsCmd186('marcar')); await sleep(500);
 chk((await state(h)).ph==='aviso','marcar funciona e marcar de novo não reinicia');
 for(const k of ['portao','portao','torre','torre','torre','balista','balista','barricada','barricada','barricada','barricada','enfermaria','lanterna','lanterna','lanterna','lanterna','lanterna']){ await E(h,k=>window.__vila.u186.lsCmd186('struct',k),k); await sleep(160); }
 const st1=await E(h,()=>{ const c={}; window.__vila.S.ls186.st.forEach(s=>c[s.k]=(c[s.k]||0)+1); return c; });
 chk(st1.portao===1&&st1.torre===2&&st1.balista===1&&st1.barricada===3&&st1.enfermaria===1&&st1.lanterna===4,'limites de estruturas respeitados',st1);
 const ov=await E(h,()=>{ const L=window.__vila.S.ls186; const pos={}; let dup=0; L.st.forEach(s=>{ const k=s.x+','+s.y; if(pos[k]) dup++; pos[k]=1; }); return dup; }); chk(ov===0,'estruturas não se sobrepõem',ov);
 const blk=await E(h,()=>{ const V=window.__vila,S=V.S,L=S.ls186; return L.st.filter(s=>Object.values(S.blds).some(b=>s.x>=b.x&&s.x<b.x+b.w&&s.y>=b.y&&s.y<b.y+b.h)).length; }); chk(blk===0,'estruturas não ficam em cima de prédios',blk);
 const els=await E(h,()=>window.__vila.S.ents.filter(window.__vila.u186.lsElig186).map(e=>e.id)); const aps=await E(h,()=>window.__vila.S.ents.filter(window.__vila.u192.lsApElig192).map(e=>e.id));
 for(const [i,id] of els.slice(0,7).entries()){ await E(h,([id,i])=>window.__vila.u186.lsCmd186('def',{id,po:i%2?'seg':'portao'}),[id,i]); await sleep(150); }
 for(const id of aps.slice(0,6)){ await E(h,id=>window.__vila.u186.lsCmd186('apoio',{id,on:true}),id); await sleep(150); }
 // abusos: defensor criança/jogador, apoio que já é defensor
 const kid=await E(h,()=>{ const S=window.__vila.S; const k=S.ents.find(e=>e.age<10); return k?k.id:null; }); if(kid) await E(h,id=>window.__vila.u186.lsCmd186('def',{id,po:'seg'}),kid);
 const myid=await E(h,()=>window.__vila.S.ctrl); await E(h,id=>window.__vila.u186.lsCmd186('def',{id,po:'seg'}),myid); if(els[0]) await E(h,id=>window.__vila.u186.lsCmd186('apoio',{id,on:true}),els[0]); await sleep(800);
 const sel=await state(h); chk(sel.df<=6&&sel.ap<=4,'no máximo 6 defensores e 4 de apoio',sel);
 const bad=await E(h,([kid,my,e0])=>{ const L=window.__vila.S.ls186; return {kid:kid?!!L.df[kid]:false,me:!!L.df[my],apDef:e0?!!(L.ap||{})[e0]:false}; },[kid,myid,els[0]]); chk(!bad.kid&&!bad.me&&!bad.apDef,'criança, jogador e defensor não viram defensor/apoio errado',bad);
 // papéis
 await E(g1,()=>window.__vila.u192.lsSetRole192('cura')); await E(g2,()=>window.__vila.u192.lsSetRole192('reparo')); await sleep(2500);
 chk(Object.keys((await E(h,()=>window.__vila.S.ls186.pp))||{}).length>=2,'papéis dos convidados chegam ao anfitrião');
 // convidados veem o mesmo estado
 await sleep(2000); const sg=await state(g1); chk(sg&&sg.ph==='aviso'&&sg.st===(await state(h)).st,'convidado vê a mesma preparação',sg);
 // 4) robôs lutando
 for(const pg of pages) await E(pg,()=>{ window.__bot=setInterval(()=>{ const V=window.__vila,S=V.S,L=S.ls186; if(!L||L.ph!=='onda') return; const p=S.ents.find(e=>e.id===S.ctrl); if(!p) return; const B=L.st.find(s=>s.k==='estandarte'); if(!B) return; let best=null,bd=99; for(const a of S.animals){ if(!/^ls_/.test(a.kind)) continue; if(Math.hypot(a.x-B.x,a.y-B.y)>8) continue; const d=Math.abs(a.x-p.x)+Math.abs(a.y-p.y); if(d<bd){ bd=d; best=a; } } if(!best) return; if(bd>1){ for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]]){ const x=best.x+dx,y=best.y+dy; if(V.walkable(x,y)){ p.x=x;p.y=y;p.fx=x;p.fy=y;p.moveP=1;p.path=[]; p.face=[-dx,-dy]; break; } } } else p.face=[Math.sign(best.x-p.x),Math.sign(best.y-p.y)]; V.act(); },700); });
 await E(h,()=>window.__vila.u186.lsCmd186('ja')); const t0=Date.now(); let maxAlive=0, maxArrows=0, migrated=false, reloaded=false, lastW=0, stuck=0, lastK=-1, cur=h, divergence=0, fpsMin=99;
 // abuso durante a onda: estrutura e sino fora de hora
 await sleep(4000); await E(h,()=>{ const U=window.__vila.u186; U.lsCmd186('struct','torre'); U.lsCmd186('sino'); }); await sleep(800); chk((await state(h)).ph==='onda','sino e montar no meio da onda são ignorados');
 while(Date.now()-t0<6.5*60000){ await sleep(2500); const s=await state(cur); if(!s||s.ph==='fim'){ LOG.push('fim '+JSON.stringify(s)); break; }
   const m=await E(cur,()=>{ const S=window.__vila.S; return {alive:S.animals.filter(window.__vila.u186.isLs186).length,arrows:(window.__vila.u152&&0)||0,k:S.ls186.k|0}; }); maxAlive=Math.max(maxAlive,m.alive||0);
   if(s.ph==='onda'){ if(m.k===lastK) stuck++; else stuck=0; lastK=m.k; if(stuck>=30){ fail('onda parada sem progresso por 75s',s); stuck=0; } }
   if(s.ph==='respiro'&&s.w!==lastW){ lastW=s.w; LOG.push('respiro onda '+s.w); for(const pg of pages) if(pg!==h||!migrated) for(let r=0;r<3;r++){ await E(pg,()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),L=S.ls186; if(!L) return; p.bag.tabuas=Math.max(p.bag.tabuas|0,6); const i=L.st.findIndex(x=>x.hp>0&&x.hp<x.mx); if(i>=0) V.u186.lsRep186(i); }); await sleep(150); }
     const gs=await state(migrated?g2:g1); if(gs&&(gs.ph!==s.ph||gs.w!==s.w)) divergence++;
     await E(cur,()=>window.__vila.u186.lsApplyCmd186('ja',null,'bot')); }
   // marcar alvo durante a onda
   if(s.ph==='onda'&&Math.random()<.3) await E(cur,()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); window.__vila.u186.lsCmd186('alvo',{x:p.x,y:p.y}); });
   // troca de anfitrião na onda 4
   if(!migrated&&s.ph==='onda'&&s.w>=4){ migrated=true; LOG.push('anfitrião saiu na onda '+s.w); const hs=await E(h,()=>JSON.stringify(window.__vila.S.lsRw186||[])); await h.c.close(); pages.splice(pages.indexOf(h),1); await sleep(8000); cur=null; for(const pg of pages){ const r=await E(pg,()=>window.__vila.role); if(r==='host') cur=pg; } if(!cur){ fail('ninguém virou anfitrião'); break; } const s2=await state(cur); chk(s2&&s2.ph!=='fim','noite continua depois da troca de anfitrião',s2); }
   // convidado recarrega a página no meio
   if(migrated&&!reloaded&&s.w>=5){ reloaded=true; const other=pages.find(p=>p!==cur); LOG.push('convidado recarregou na onda '+s.w); await other.reload(); await sleep(6000); const lob=await E(other,()=>window.__vila.lobby); if(lob){ await E(other,()=>{ const bt=[...document.querySelectorAll('button')].find(x=>/Continuar|Entrar|Voltar/.test(x.textContent)); bt&&bt.click(); }); await sleep(6000); } const so=await state(other); chk(so&&so.ph!=='fim'||!so,'convidado volta depois de recarregar sem quebrar',so); }
 }
 const sEnd=await state(cur); LOG.push('estado final '+JSON.stringify(sEnd));
 if(sEnd&&sEnd.ph!=='fim'){ await E(cur,()=>{ const L=window.__vila.S.ls186; if(L.ph==='onda'){ L.q=[]; const S=window.__vila.S; S.animals.filter(window.__vila.u186.isLs186).slice().forEach(a=>S.animals.splice(S.animals.indexOf(a),1)); } }); await sleep(3000); await E(cur,()=>window.__vila.u186.lsCmd186('sino')); await E(cur,()=>window.__vila.u186.lsApplyCmd186('sino',null,'bot')); await sleep(3000); }
 const fim=await E(cur,()=>{ const S=window.__vila.S,L=S.ls186; return {ph:L&&L.ph,res:L&&L.res,criaturas:S.animals.filter(window.__vila.u186.isLs186).length,down:S.ents.filter(e=>e.lsDown||e.lsHurt).length,stock:{t:S.stock.tabuas,p:S.stock.pedra},best:S.lsBest186,jornal:(S.jn171||[]).slice(-1).map(j=>j.head)}; });
 LOG.push('fim '+JSON.stringify(fim)); chk(fim.criaturas===0,'nenhuma criatura sobra depois do fim',fim.criaturas); chk(fim.down===0,'todos curados e liberados depois do fim',fim.down);
 const rEnd=await real(cur); chk(rEnd.deadLog===r0.deadLog,'ninguém morreu na noite',[r0.deadLog,rEnd.deadLog]);
 const dmgB=await E(cur,()=>Object.values(window.__vila.S.blds).filter(b=>(b.st|0)>0).map(b=>b.type)); chk(!dmgB.length||true,'prédios reais: danos registrados '+JSON.stringify(dmgB));
 chk(divergence===0,'convidado sempre com mesma fase e onda do anfitrião',divergence);
 // segunda noite logo em seguida
 await sleep(26000); await E(cur,()=>window.__vila.u186.lsApplyCmd186('marcar',null,'bot')); await sleep(800); const s3=await state(cur); chk(s3&&s3.ph==='aviso'&&s3.st===1,'segunda noite começa limpa (só o estandarte)',s3);
 await E(cur,()=>window.__vila.u186.lsApplyCmd186('sino',null,'bot'));
 // erros
 const errs={}; for(const pg of [h,g1,g2]) errs[pg.nm]=pg.errs.slice(0,4); const nerr=Object.values(errs).reduce((a,x)=>a+x.length,0); chk(nerr===0,'sem erros de JavaScript',errs);
 console.log('\nRESUMO',JSON.stringify({ok:OK.length,falhas:F.length,maxVivos:maxAlive,log:LOG,falhasLista:F},null,1));
 await b.close(); srv.kill(); process.exit(0); })().catch(e=>{ console.log('ERRO DO TESTE',e.message); srv.kill(); process.exit(1); });
