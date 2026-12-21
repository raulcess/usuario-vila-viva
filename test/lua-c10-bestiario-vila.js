const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3908, SALA='b'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/b'+Date.now()}),stdio:'ignore'});
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm)=>{ const c=await b.newContext({viewport:{width:1000,height:700}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'cacador'}),nm); await sleep(2500); return pg; };
 const h=await mk('Dona'), g=await mk('Beto'); await sleep(1500);
 // limpa o que já foi descoberto no início, e cria um bicho perto só do convidado
 const k=await h.evaluate(()=>{ const V=window.__vila,S=V.S; S.bv244={}; S.animals=S.animals.filter(a=>!V.u241.M()[a.kind]); return 'javali'; });
 const gp=await g.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {x:p.x,y:p.y,id:p.id}; });
 await h.evaluate(([gp])=>{ const V=window.__vila,S=V.S,me=S.ents.find(e=>e.id===S.ctrl), gx=S.ents.find(e=>e.id===gp.id); // afasta o anfitrião
   me.x=gx.x+30>V.S.W?gx.x-30:gx.x+30; me.fx=me.x; const a=V.u244.mk('javali',gx.x+3,gx.y); a.hx=a.x; a.hy=a.y; },[gp]); await sleep(4000);
 const r=await h.evaluate(()=>{ const S=window.__vila.S; return {bv:S.bv244, log:S.log.slice(0,8).map(l=>l.txt).find(t=>/bestiário da vila/.test(t))}; });
 chk(r.bv.javali&&r.bv.javali[0]==='Beto Barros'||(r.bv.javali&&/Beto/.test(r.bv.javali[0])),'quem viu primeiro (convidado) fica registrado',r);
 await sleep(1500); const gb=await g.evaluate(()=>window.__vila.S.bv244); chk(gb&&gb.javali&&/Beto/.test(gb.javali[0]),'convidado recebe o bestiário da vila',gb);
 const html=await h.evaluate(()=>window.__vila.u244.best()); chk(/Bestiário desta vila: 1\//.test(html)&&/a vila já conhece: Beto/.test(html),'Caderno do anfitrião mostra o registro da vila',html.match(/Bestiário desta vila[^<]*|a vila já conhece[^<]*/g));
 const sv=await h.evaluate(()=>{ const V=window.__vila; const s=V.u244.snap(); return JSON.stringify(s.bv244); }); chk(/javali/.test(sv),'entra no save da vila',sv);
 const cl=await h.evaluate(()=>{ const V=window.__vila; const big={}; for(let i=0;i<120;i++) big['k'+i]=['x'.repeat(50),i]; const c=V.u244.cleanBv244(big); return [Object.keys(c).length,c.k0[0].length, Object.keys(V.u244.cleanBv244(null)).length]; }); chk(cl[0]===80&&cl[1]===24&&cl[2]===0,'limite: 80 entradas, nome até 24 letras; save antigo sem o campo vira vazio',cl);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
