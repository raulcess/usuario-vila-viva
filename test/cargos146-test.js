const {chromium,devices}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const B='http://localhost:'+(process.env.PORT||3146);
(async()=>{const b=await chromium.launch();const errs=[];const o={};
const reg=async n=>{ const r=await fetch(B+'/api/registrar',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nick:n,senha:'senha123x'})}); return (await r.json()).tok; };
const mk=async(nick,sala,opt)=>{ const tok=await reg(nick); const p=await (await b.newContext(opt||{viewport:{width:1100,height:700}})).newPage(); p.on('pageerror',e=>errs.push(nick+': '+e.message));
  await p.addInitScript(([t,n])=>{localStorage.setItem('vila-tok',t);localStorage.setItem('vila-nick',n);localStorage.setItem('vila-viva-prefs',JSON.stringify({snd:0}));localStorage.setItem('vila-viva-tut','1');localStorage.setItem('vila-tips144','{"dt":1,"obra":1,"oficina":1,"troca":1,"cais":1,"noite":1}');},[tok,nick]);
  await p.goto(B+'/?sala='+sala); await sleep(4500); await p.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'}),nick); await sleep(2000); return p; };
const A=await mk('anaT','alfa'); const Bt=await mk('betoT','beta'); const C=await mk('caioT','alfa'); const D=await mk('dudaT','alfa');
await sleep(24000);
o.cgA=await A.evaluate(()=>{window.__vila.ne146('cg',{k:'list'}); return 1;}); await sleep(800); o.cgA=await A.evaluate(()=>window.__vila.cg146());
await A.evaluate(()=>window.__vila.ne146('cg',{k:'add',nick:'caioT'})); await sleep(1200);
o.cgC=await C.evaluate(()=>window.__vila.cg146()); o.cgD=await D.evaluate(()=>window.__vila.cg146());
// D tenta convidar (não pode)
await D.evaluate(()=>window.__vila.ne146('lk',{k:'inv',to:'beta'})); await sleep(800); o.lkD=await D.evaluate(()=>document.body.innerText.includes('Só o dono ou um ajudante'));
// C (ajudante) convida, B (dono) aceita
await C.evaluate(()=>window.__vila.ne146('lk',{k:'inv',to:'beta'})); await sleep(1000);
await Bt.evaluate(()=>window.__vila.ne146('lk',{k:'ok',de:'alfa'})); await sleep(1200);
o.salas=await (await fetch(B+'/api/salas')).json().then(j=>j.salas.map(s=>[s.sala,s.am]));
// aba Sala do dono
await A.evaluate(()=>{ window.__vila.openSheet&&window.__vila.openSheet('vila','sala'); });
// lobby com mapa
const L=await (await b.newContext({...devices['iPhone 13']})).newPage(); L.on('pageerror',e=>errs.push('L: '+e.message)); const tk=await reg('lobbyT'); await L.addInitScript(([t])=>{localStorage.setItem('vila-tok',t);localStorage.setItem('vila-nick','lobbyT');localStorage.setItem('vila-lobbyview','mapa');},[tk]);
await L.goto(B+'/'); await sleep(4000); const vp=L.locator('.wmap .vp'); o.pontos=await vp.count(); if(o.pontos){ await vp.first().click(); await sleep(400); } o.card=await L.evaluate(()=>{const c=document.querySelector('.wmap+div'); return c&&c.innerText.slice(0,160);});
await L.screenshot({path:'/tmp/s146map.png',fullPage:false});
console.log(JSON.stringify(o,null,1),'ERROS',JSON.stringify(errs));await b.close();})();
