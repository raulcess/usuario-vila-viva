const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3907, SALA='v'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/v'+Date.now()}),stdio:'ignore'});
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); return pg; };
 const h=await mk('Dona'), g=await mk('Beto'); await sleep(1500);
 await h.evaluate(()=>{ const S=window.__vila.S; Object.assign(S.stock,{tabuas:300,pedra:80,barras:20}); window.__vila.u186.lsCmd186('marcar'); }); await sleep(800);
 await h.evaluate(()=>{ ['portao','torre'].forEach(k=>window.__vila.u186.lsCmd186('struct',k)); }); await sleep(500);
 await h.evaluate(()=>{ const L=window.__vila.S.ls186; L.w=1; L.ph='respiro'; L.dec=0; L.u=Date.now()+60000; L.st.forEach(s=>s.hp=Math.max(1,Math.floor(s.mx/2))); }); await sleep(2500);
 const vis=await g.evaluate(()=>{ const o=document.getElementById('vt243'); return o&&!o.hidden&&o.textContent; }); chk(vis&&/Ajuda do respiro · vote/.test(vis),'convidado vê a votação',vis);
 await g.screenshot({path:'/home/claude/work/t243g.png'});
 await g.click('[data-vt243="reforco"]'); await h.click('[data-vt243="reforco"]'); await sleep(2500);
 const vv=await h.evaluate(()=>{ const V=window.__vila.S.ls186.vt243; return Object.values(V.v); }); chk(vv.length===2&&vv.every(k=>k==='reforco'),'votos do anfitrião e do convidado chegam',vv);
 const hp0=await h.evaluate(()=>window.__vila.S.ls186.st.map(s=>s.hp)); await h.evaluate(()=>{ window.__vila.S.ls186.vt243.end=Date.now()-1; }); await sleep(1500);
 const r=await h.evaluate(()=>{ const L=window.__vila.S.ls186; return {aj:L.aj243,hp:L.st.map(s=>s.hp),mx:L.st.map(s=>s.mx),log:window.__vila.S.log.slice(0,5).map(l=>l.txt).find(t=>/Ajuda do respiro/.test(t))}; });
 chk(r.aj&&r.aj.k==='reforco'&&r.hp.every((v,i)=>v>hp0[i]||v===r.mx[i])&&/Reforço/.test(r.log),'vence a mais votada e estruturas recuperam',{r,hp0});
 await sleep(1200); const gw=await g.evaluate(()=>{ const o=document.getElementById('vt243'); return o&&!o.hidden&&o.textContent; }); chk(gw&&/Ajuda escolhida: .*Reforço/.test(gw),'convidado vê a ajuda escolhida',gw);
 // nova rodada: cura (convidado se cura sozinho)
 await h.evaluate(()=>{ const L=window.__vila.S.ls186; L.w=2; }); await sleep(1200); await g.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.hp=2; }); await g.click('[data-vt243="cura"]'); await sleep(2000);
 await h.evaluate(()=>{ window.__vila.S.ls186.vt243.end=Date.now()-1; }); await sleep(3000);
 const gh=await g.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); return [V.hpOf(p),V.hpMax(p)]; }); chk(gh[0]===gh[1],'cura: convidado volta com vida cheia',gh);
 // mira: torres atiram mais rápido na próxima onda
 const m=await h.evaluate(()=>{ const V=window.__vila,L=V.S.ls186; L.aj243={w:2,k:'mira'}; L.w=3; L.ph='onda'; return V.u243.mira243(L); }); chk(m===true,'mira vale só na onda seguinte');
 const m2=await h.evaluate(()=>{ const V=window.__vila,L=V.S.ls186; L.w=4; return V.u243.mira243(L); }); chk(m2===false,'mira acaba depois dessa onda');
 // ninguém votou
 await h.evaluate(()=>{ const L=window.__vila.S.ls186; L.ph='respiro'; L.w=5; }); await sleep(1200); await h.evaluate(()=>{ window.__vila.S.ls186.vt243.end=Date.now()-1; }); await sleep(1200);
 const nv=await h.evaluate(()=>{ const L=window.__vila.S.ls186; return [L.vt243.win,L.aj243.k]; }); chk(nv[0]===''&&nv[1]==='mira','sem votos: nenhuma ajuda nova',nv);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
