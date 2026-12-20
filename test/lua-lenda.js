const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3905, SALA='l'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/l'+Date.now()}),stdio:'ignore'});
const F=[]; const chk=(c,t,d)=>{ console.log(c?'ok':'FALHA',t,d!==undefined?JSON.stringify(d).slice(0,300):''); if(!c) F.push(t); };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); await pg.evaluate(()=>{ ['jr71','mm160'].forEach(i=>{ const e=document.getElementById(i); if(e) e.remove(); }); }); return pg; };
 const h=await mk('Dona'), g=await mk('Beto'); await sleep(1500);
 const boss=async(w)=>{ await h.evaluate(w=>{ const L=window.__vila.S.ls186; L.w=w-1; L.ph='respiro'; L.dec=0; L.u=Date.now()+300; },w); for(let i=0;i<40;i++){ await sleep(300); if(await h.evaluate(()=>!!window.__vila.S.animals.find(window.__vila.u188.isBoss188))) break; } await sleep(500); return h.evaluate(()=>{ const S=window.__vila.S,a=S.animals.find(window.__vila.u188.isBoss188); return {id:a.id,k:a.kind,hp:a.hp,bh:S.ls186.bh}; }); };
 // noite 1: derrota o rei
 await h.evaluate(()=>window.__vila.u186.lsCmd186('marcar')); await sleep(800);
 let B=await boss(10); await h.evaluate(id=>{ const a=window.__vila.S.animals.find(o=>o.id===id); a.hp=.5; },B.id); await h.evaluate(id=>window.__vila.u197.hit(id),B.id); await sleep(1500);
 const say=await g.evaluate(()=>{ const o=document.getElementById('lsbb196'); return o&&o.textContent; }); chk(/coroa/.test(say||''),'convidado vê a fala de queda',say);
 let lo=await h.evaluate(()=>window.__vila.S.lsLore198); chk(lo.ls_rei&&lo.ls_rei.v===1&&lo.ls_rei.f===0,'lenda: rei derrotado 1 vez',lo);
 // limpa a onda e encerra com o sino
 await h.evaluate(()=>{ const V=window.__vila,S=V.S,L=S.ls186; L.q=[]; S.animals.filter(V.u186.isLs186).slice().forEach(a=>S.animals.splice(S.animals.indexOf(a),1)); }); await sleep(2500);
 await h.evaluate(()=>window.__vila.u186.lsApplyCmd186('sino',null,'bot')); await sleep(1500);
 let jn=await h.evaluate(()=>{ const J=window.__vila.S.jn171; const e=J[J.length-1]; return e.sec[0].i.join(' | '); }); chk(/derrubou Rei da Lua Rubra/.test(jn),'jornal conta a queda do rei',jn);
 // noite 2: corcel foge pelo tempo
 await sleep(26000); await h.evaluate(()=>window.__vila.u186.lsApplyCmd186('marcar',null,'bot')); await sleep(800);
 B=await boss(20); await h.evaluate(()=>{ window.__vila.S.ls186.u=Date.now()-1; }); await sleep(2000);
 lo=await h.evaluate(()=>window.__vila.S.lsLore198); chk(lo.ls_corcel&&lo.ls_corcel.f===1,'corcel fugiu e ficou marcado',lo);
 await h.evaluate(()=>window.__vila.u186.lsApplyCmd186('sino',null,'bot')); await sleep(1500);
 jn=await h.evaluate(()=>{ const J=window.__vila.S.jn171; const e=J[J.length-1]; return e.sec[0].i.join(' | '); }); chk(/escapou/.test(jn),'jornal conta a fuga',jn);
 // salvar/carregar mantém a lenda
 const sn=await h.evaluate(()=>{ const x=window.__vila.snapshot(); return x.lsLore198; }); chk(sn&&sn.ls_corcel&&sn.ls_corcel.f===1,'lenda vai no save',sn);
 // noite 3: corcel volta marcado e mais forte
 await sleep(26000); await h.evaluate(()=>window.__vila.u186.lsApplyCmd186('marcar',null,'bot')); await sleep(800);
 B=await boss(20); chk(B.bh.mk===1&&B.hp===Math.round(B.bh.mx)&&/cicatriz/.test(B.bh.say),'corcel volta marcado',B);
 const base=await h.evaluate(()=>{ const np=1; return Math.round(55*(1+.6*(2-1))); }); chk(B.hp===Math.round(base*1.15),'vida +15%',[B.hp,base]);
 await h.evaluate(id=>{ const a=window.__vila.S.animals.find(o=>o.id===id); a.hp=.5; },B.id); await h.evaluate(id=>window.__vila.u197.hit(id),B.id); await sleep(1200);
 lo=await h.evaluate(()=>window.__vila.S.lsLore198); chk(lo.ls_corcel.f===0&&lo.ls_corcel.v===1,'marca some quando vence',lo);
 const intro=await g.evaluate(()=>window.__vila.u196.LS196.seen.size); chk(intro>=3,'convidado viu as 3 entradas',intro);
 // anéis de cor dos comuns aparecem (só checa que desenha sem erro)
 await h.screenshot({path:'/home/claude/work/s198.png'});
 chk(errs.length===0,'sem erros',errs);
 console.log('FALHAS',F.length); await b.close(); srv.kill(); })();
