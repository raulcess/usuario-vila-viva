const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const B='http://localhost:'+(process.env.PORT||3148);
(async()=>{const b=await chromium.launch();const errs=[];const o={};
const reg=async n=>{ const r=await fetch(B+'/api/registrar',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nick:n,senha:'senha123x'})}); return (await r.json()).tok; };
const mk=async(nick,sala)=>{ const tok=await reg(nick); const p=await (await b.newContext({viewport:{width:1100,height:760}})).newPage(); p.on('pageerror',e=>errs.push(nick+': '+e.message));
  await p.addInitScript(([t,n])=>{localStorage.setItem('vila-tok',t);localStorage.setItem('vila-nick',n);localStorage.setItem('vila-viva-prefs',JSON.stringify({snd:0}));localStorage.setItem('vila-viva-tut','1');localStorage.setItem('vila-tips144','{"dt":1,"obra":1,"oficina":1,"troca":1,"cais":1,"noite":1}');},[tok,nick]);
  await p.goto(B+'/?sala='+sala); await sleep(4500); await p.evaluate(n=>window.__vila.born({name:n,fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'}),nick); await sleep(2000); return p; };
const A=await mk('anaT','alfa'), Bt=await mk('betoT','beta'), C=await mk('caioT','alfa');
await sleep(23000);
await C.evaluate(()=>window.__vila.ne146('lk',{k:'inv',to:'beta'})); await sleep(600); o.cNao=await C.evaluate(()=>document.getElementById('toast').textContent);
await A.evaluate(()=>window.__vila.ne146('lk',{k:'inv',to:'beta'})); await sleep(800); await Bt.evaluate(()=>window.__vila.ne146('lk',{k:'ok',de:'alfa'})); await sleep(1200);
const st=(P,ks)=>P.evaluate(ks=>Object.fromEntries(ks.map(k=>[k,window.__vila.S.stock[k]|0])),ks);
await A.evaluate(()=>{ const S=window.__vila.S; S.stock.ouro=50; S.stock.tabuas=0; }); await Bt.evaluate(()=>{ const S=window.__vila.S; S.stock.tabuas=100; S.stock.ouro=0; });
// encomenda pela interface do anfitrião A
await A.evaluate(()=>{ window.__vila.ne146('lk',{k:'encnova',want:{k:'tabuas',n:20},offer:{k:'ouro',n:10}}); }); await sleep(1200);
o.aDepoisPublicar=await st(A,['ouro','tabuas']);
await Bt.evaluate(()=>window.__vila.ne146('lk',{k:'encs'})); await sleep(800); o.bVe=await Bt.evaluate(()=>(window.__vila.u148.ENC()||[]).map(e=>e.vila+':'+e.want.n+' '+e.want.k+' por '+e.offer.n+' '+e.offer.k));
const id=await Bt.evaluate(()=>(window.__vila.u148.ENC()||[])[0].id); await Bt.evaluate(id=>window.__vila.ne146('lk',{k:'encdar',id}),id); await sleep(2500);
o.bDepois=await st(Bt,['ouro','tabuas']); o.aDepois=await st(A,['ouro','tabuas']);
o.aLog=await A.evaluate(()=>window.__vila.S.log.slice(-3).map(l=>l.t||l).join(' | ').slice(0,300));
// obra conjunta
await A.evaluate(()=>window.__vila.ne146('lk',{k:'ocnova',com:'beta'})); await sleep(1200);
const oc=await A.evaluate(()=>window.__vila.u148.OC()); o.ocNeed=oc&&oc[0]&&oc[0].need; const oid=oc[0].id;
// B doa da mochila 30 madeira
await Bt.evaluate(([oid])=>{ const v=window.__vila,S=v.S,me=S.ents.find(e=>e.id===S.ctrl); me.bag.madeira=(me.bag.madeira||0)+30; me.bag.madeira-=30; v.ne146('lk',{k:'ocdoa',id:oid,item:'madeira',n:30,de:'bag'}); },[oid]); await sleep(800);
// A e B completam do armazém
for(const P of [A,Bt]) await P.evaluate(([oid,need])=>{ const S=window.__vila.S; for(const k in need){ S.stock[k]=(S.stock[k]||0)+need[k]; } for(const k in need) window.__vila.ne146('lk',{k:'ocdoa',id:oid,item:k,n:need[k],de:'arm'}); },[oid,o.ocNeed]);
await sleep(3500);
o.ocFim=await A.evaluate(()=>(window.__vila.u148.OC()||[]).map(x=>x.done+':'+JSON.stringify(x.got)));
o.oc148A=await A.evaluate(()=>window.__vila.u148.oc148()); o.oc148B=await Bt.evaluate(()=>window.__vila.u148.oc148());
o.oc148C=await C.evaluate(()=>window.__vila.u148.oc148());
// tela do comércio
await A.evaluate(()=>window.__vila.ne146('lk',{k:'encs'})); await A.keyboard.press('v'); await sleep(400); await A.evaluate(()=>{ const t=document.querySelector('[data-tab="comercio"]'); if(t) t.click(); }); await sleep(700); await A.screenshot({path:'/tmp/s148com.png'});
console.log(JSON.stringify(o,null,1),'ERROS',JSON.stringify(errs));await b.close();})();
