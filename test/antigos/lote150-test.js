const {chromium,devices}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const B='http://localhost:'+(process.env.PORT||3160);
(async()=>{const b=await chromium.launch();const errs=[];const o={};
const reg=async n=>{ const r=await fetch(B+'/api/registrar',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nick:n,senha:'senha123x'})}); return (await r.json()).tok; };
const mk=async(nick,sala,opt,home)=>{ const tok=await reg(nick); const p=await (await b.newContext(opt||{viewport:{width:1100,height:760}})).newPage(); p.on('pageerror',e=>errs.push(nick+': '+e.message));
  await p.addInitScript(([t,n,h])=>{localStorage.setItem('vila-tok',t);localStorage.setItem('vila-nick',n);if(h)localStorage.setItem('vila-home150',h);localStorage.setItem('vila-viva-prefs',JSON.stringify({snd:0}));localStorage.setItem('vila-viva-tut','1');localStorage.setItem('vila-tips144','{"dt":1,"obra":1,"oficina":1,"troca":1,"cais":1,"noite":1}');},[tok,nick,home]);
  await p.goto(B+'/?sala='+sala); await sleep(5000); await p.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'}),nick); await sleep(2000); return p; };
const A=await mk('anaT','alfa'); await A.evaluate(()=>{ const v=window.__vila,S=v.S,me=S.ents.find(e=>e.id===S.ctrl); me.bag.madeira=12; me.bag.pedra=9; me.bag.tabuas=4; me.bag.peixe=6; me.bag.agua=5; });
await A.evaluate(()=>window.__vila.openSheet('mochila','itens')); await sleep(500); o.chips=await A.evaluate(()=>[...document.querySelectorAll('[data-bf150]')].map(b=>b.textContent.trim()));
await A.click('[data-bf150="materiais"]'); await sleep(300); o.mat=await A.evaluate(()=>[...document.querySelectorAll('.tile111 small')].map(s=>s.textContent));
await A.selectOption('[data-bs150]','qtd'); await sleep(300); o.qtd=await A.evaluate(()=>[...document.querySelectorAll('.tile111 small')].map(s=>s.textContent));
await A.screenshot({path:'/tmp/s150bag.png'});
// longe do armazém
const far=await A.evaluate(()=>{ const v=window.__vila,S=v.S,me=S.ents.find(e=>e.id===S.ctrl); me.x=Math.min(S.center.x+14,100); me.y=S.center.y+10; me.fx=me.x; me.fy=me.y; return 1; }); await sleep(200);
await A.evaluate(()=>window.__vila.openSheet('mochila','itens')); await sleep(300); await A.click('[data-gd150]'); await sleep(300); o.guia=await A.evaluate(()=>!!window.__vila.u145.PING145.get('guia150'));
// perto do armazém
await A.evaluate(()=>{ const v=window.__vila,S=v.S,me=S.ents.find(e=>e.id===S.ctrl); const f=Object.values(S.blds).find(b=>b.type==='fogueira'); me.x=f.x; me.y=f.y+f.h; me.fx=me.x; me.fy=me.y; }); await sleep(1500); o.guiaGone=await A.evaluate(()=>!window.__vila.u145.PING145.get('guia150'));
const s0=await A.evaluate(()=>window.__vila.S.stock.madeira|0); await A.evaluate(()=>window.__vila.openSheet('mochila','itens')); await sleep(300); await A.click('[data-gd150]'); await sleep(400); o.guardou=await A.evaluate(([s0])=>[(window.__vila.S.stock.madeira|0)-s0, window.__vila.S.ents.find(e=>e.id===window.__vila.S.ctrl).bag.madeira|0],[s0]);
await A.keyboard.press('Escape');
// Praça
const P=await mk('pedroT','praca',null,'Rio Dourado'); const Q=await mk('quiT','praca',{...devices['iPhone 13']},'Monte Azul'); await sleep(5000);
o.praca=await P.evaluate(()=>[window.__vila.S.praca, Object.values(window.__vila.S.dec136||{}).filter(r=>(r.f&&r.f[2]===-1)||r.s.some(x=>x[2]===-1)).length]);
o.de=await P.evaluate(()=>window.__vila.S.ents.filter(e=>e.de150).map(e=>e.name+':'+e.de150)); o.deQ=await Q.evaluate(()=>window.__vila.S.ents.filter(e=>e.de150).map(e=>e.name+':'+e.de150));
await Q.screenshot({path:'/tmp/s150praca.png'});
// cartão do mapa
const L=await (await b.newContext({...devices['iPhone 13']})).newPage(); const tk=await reg('lobT'); await L.addInitScript(([t])=>{localStorage.setItem('vila-tok',t);localStorage.setItem('vila-nick','lobT');localStorage.setItem('vila-lobbyview','mapa');},[tk]);
await sleep(20000); await L.goto(B+'/'); await sleep(4000); const vp=L.locator('.wmap .vp'); const n=await vp.count(); for(let i=0;i<n;i++){ const t=await vp.nth(i).getAttribute('aria-label'); if(!/Praça/.test(t)){ await vp.nth(i).click(); break; } } await sleep(500);
o.card=await L.evaluate(()=>{ const d=document.querySelector('.vdet'); return d&&d.innerText; }); await L.evaluate(()=>{ const d=document.querySelector('.vdet'); if(d) d.scrollIntoView(); }); await L.screenshot({path:'/tmp/s150card.png'});
console.log(JSON.stringify(o,null,1),'ERROS',JSON.stringify(errs));await b.close();})();
