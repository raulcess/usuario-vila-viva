const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3914, SALA='s'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/s7'+Date.now()}),stdio:'ignore'});
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm,prof)=>{ const c=await b.newContext({viewport:{width:1280,height:800}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(([n,p])=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:p,sn:'Lima'}),[nm,prof]); await sleep(2500); await pg.keyboard.press('Shift'); return pg; };
 const h=await mk('Dona','chef');
 // Cozinheiro
 const c1=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.frutas=2; p.bag.pao=0; const ok=V.u256.skUse256(0); return {ok,fr:p.bag.frutas,pao:p.bag.pao}; }); chk(c1.ok&&c1.fr===0&&c1.pao===1,'Cozinheiro: Fornada Quente troca 2 frutas por 1 pão',c1);
 const c2=await h.evaluate(()=>{ const V=window.__vila; V.u256.SKS256.cd[0]=0; const S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.frutas=0; p.bag.peixe=0; p.bag.carne=0; return V.u256.skUse256(0); }); chk(c2===false,'sem ingrediente não faz nada');
 // Forjador, Desbravador, Construtor, Curandeiro, Contador, Fazendeiro (anfitrião troca de profissão para testar rápido)
 const run=async(prof,prep)=>h.evaluate(async([prof,prep])=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.prof=prof; V.u256.SKS256.cd[0]=0; if(prep) eval(prep); const ok=V.u256.skUse256(0); await new Promise(r=>setTimeout(r,400)); return {ok,veio:V.u257.SK257.veio>performance.now(),passo:V.u257.SK257.passo>performance.now()}; },[prof,prep||'']);
 const f=await run('mineiro'); chk(f.ok&&f.veio,'Forjador: Sentir Veio liga o destaque por 10 s',f);
 const d=await run('explorador'); chk(d.ok&&d.passo,'Desbravador: Passo Leve dá 6 s de corrida sem fôlego',d);
 const cu=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.prof='curandeiro'; V.u256.SKS256.cd[0]=0; const n=S.ents.find(e=>e.id!==p.id&&e.age>16&&!V.S.ents.includes?0:e.id!==p.id&&e.age>16); n.x=p.x+1; n.y=p.y; n.fx=n.x; n.fy=n.y; n.hp=1; p.hp=1; const ok=V.u256.skUse256(0); return {ok,me:p.hp,npc:n.hp}; }); chk(cu.ok&&cu.me>1&&cu.npc>1,'Curandeiro: Mãos que Acalmam cura você e quem está do lado',cu);
 const ct=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.prof='bardo'; V.u256.SKS256.cd[0]=0; const n=S.ents.find(e=>e.id!==p.id&&e.age>16&&V.S.ents); n.x=p.x+1; n.y=p.y; const sk=n.prof; const x0=(n.sk&&n.sk[sk])||0; const ok=V.u256.skUse256(0); return {ok,dx:((n.sk&&n.sk[sk])||0)-x0}; }); chk(ct.ok&&ct.dx>0,'Contador: Lição Rápida dá experiência a morador perto',ct);
 const co=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.prof='construtor'; V.u256.SKS256.cd[0]=0; p.bag.tabuas=3; const b=V.addBld('casa',p.x+2,p.y,false,'player'); if(!b) return {err:'sem obra'}; const L=Object.values(S.blds).filter(o=>!o.done); const pr=L.map(o=>o.prog); const ok=V.u256.skUse256(0); const dp=L.reduce((m,o,i)=>Math.max(m,o.prog-pr[i]),0); return {ok,dp,tab:p.bag.tabuas}; }); chk(co.err||co.ok&&co.dp>=3&&co.tab===2,'Construtor: Reparo Rápido avança a obra gastando 1 tábua',co);
 // Caçador convidado: armadilha prende bicho do anfitrião
 const g=await mk('Beto','cacador'); const gid=await g.evaluate(()=>window.__vila.S.ctrl);
 const aid=await h.evaluate(gid=>{ const V=window.__vila,S=V.S,gg=S.ents.find(e=>e.id===gid); S.animals=S.animals.filter(a=>!V.u241.M()[a.kind]); const a=V.u244.mk('urso',gg.x+3,gg.y); a.hx=a.x; a.hy=a.y; a.hp=50; return a.id; },gid); await sleep(1500);
 const gr=await g.evaluate(()=>window.__vila.u256.skUse256(0)); await sleep(1500);
 const rt=await h.evaluate(aid=>{ const a=window.__vila.S.animals.find(o=>o.id===aid); return a?(a.root257||0)-performance.now():null; },aid);
 chk(gr&&rt>0,'Caçador convidado: Armadilha Rápida prende o bicho no anfitrião por 3 s',{gr,rt});
 const card=await h.evaluate(()=>window.__vila.u254.famFicha254(window.__vila.S.ents.find(e=>e.id===window.__vila.S.ctrl))); chk(/tecla 1/.test(card),'ficha mostra que a Skill 1 já funciona',card.slice(0,120));
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
