const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3917, SALA='m'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/m6'+Date.now()}),stdio:'ignore'});
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ await sleep(1500); const b=await chromium.launch(); const errs=[];
 const mk=async(nm,prof)=>{ const c=await b.newContext({viewport:{width:1280,height:800}}); const pg=await c.newPage(); pg.on('pageerror',e=>errs.push(nm+': '+e.message)); await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4000); await pg.evaluate(([n,p])=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:p,sn:'Lima'}),[nm,prof]); await sleep(2500); await pg.keyboard.press('Shift'); return pg; };
 const h=await mk('Dona','lenhador');
 const lk=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.sk.lenhador=4*38*38; return V.u256.skUse256(2); }); chk(lk===false,'skill maior bloqueada antes do nível 40');
 const lj=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.sk.lenhador=4*39*39+2; const m0=S.stock.madeira_negra|0; const ok=V.u256.skUse256(2); return {ok,dn:(S.stock.madeira_negra|0)-m0,cd:Math.round((V.u256.SKS256.cd[2]-performance.now())/1000)}; });
 chk(lj.ok&&lj.dn===3&&lj.cd>=590,'Lenhador nv 40: Queda do Carvalho Velho dá madeira negra ao armazém; recarga 10 min',lj);
 const again=await h.evaluate(()=>window.__vila.u256.skUse256(2)); chk(again===false,'não repete antes da recarga');
 // convidado curandeiro: cura a vila pelo anfitrião; host recusa repetição
 const g=await mk('Beto','curandeiro'); await g.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.sk.curandeiro=4*39*39+2; });
 const sick=await h.evaluate(()=>{ const S=window.__vila.S; const L=S.ents.filter(e=>e.id!==S.ctrl&&e.age>10).slice(0,3); L.forEach(e=>e.sick=3); return L.map(e=>e.id); }); await sleep(1500);
 const gu=await g.evaluate(()=>window.__vila.u256.skUse256(2)); await sleep(2500);
 const cured=await h.evaluate(ids=>ids.map(id=>window.__vila.S.ents.find(e=>e.id===id).sick|0),sick); chk(gu&&cured.every(x=>x===0),'Curandeiro convidado: Remédio da Vila Inteira cura os doentes (via anfitrião)',{gu,cured});
 await h.evaluate(ids=>ids.forEach(id=>window.__vila.S.ents.find(e=>e.id===id).sick=3),sick);
 await g.evaluate(()=>{ window.__vila.u256.SKS256.cd[2]=0; }); await g.evaluate(()=>window.__vila.u256.skUse256(2)); await sleep(2500);
 const c2=await h.evaluate(ids=>ids.map(id=>window.__vila.S.ents.find(e=>e.id===id).sick|0),sick); chk(c2.every(x=>x>0),'anfitrião recusa repetir a skill maior antes de 9 min (mesmo se o convidado zerar a recarga)',c2);
 // Lua: 1 uso por noite
 const lu=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.prof='guarda'; p.sk.guarda=4*39*39+2; S.stock.tabuas=300; S.ls186=S.ls186||{ph:'onda',id:'teste',st:[],df:{},ap:{},tg:[],q:[]}; const L=S.ls186; L.ph='onda'; V.u261.HCD261[p.id]=0; V.u256.SKS256.cd[2]=0; const a=V.u256.skUse256(2); V.u261.HCD261[p.id]=0; V.u256.SKS256.cd[2]=0; const b2=V.u256.skUse256(2); return {a,b2}; });
 chk(lu.a===true&&lu.b2===false,'na Lua de Sangue: só 1 uso por noite',lu);
 const fj=await h.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); S.ls186=null; p.prof='mineiro'; p.sk.mineiro=4*39*39+2; V.giveItem(p,'clava'); p.equip.arma='clava'; p.ench={}; V.u256.SKS256.cd[2]=0; const ok=V.u256.skUse256(2); return {ok,e:p.ench.clava}; });
 chk(fj.ok&&fj.e===1,'Forjador: Coração da Forja deixa a arma +1 para sempre',fj);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); srv.kill(); })();
