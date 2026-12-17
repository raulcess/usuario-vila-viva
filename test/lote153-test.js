const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const errs=[];const o={};
const p=await (await b.newContext({viewport:{width:1100,height:800}})).newPage(); p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('vila-viva-tut','1');localStorage.setItem('vila-tips144','{"dt":1,"obra":1,"oficina":1,"troca":1,"cais":1,"noite":1}');});
await p.goto('file://'+(process.env.HTML||require('path').resolve(__dirname,'../public/vila-viva.html'))); await sleep(1500); await p.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(1200);
o.cat=await p.evaluate(()=>{ const C=window.__vila.u153.cat(), W=window.__vila.u153.wk(); return [!!C.boneco_neve,!!C.pinheiro_enfeitado,W.olaria.some(x=>x[0]==='boneco_neve'),W.serraria.some(x=>x[0]==='pinheiro_enfeitado')]; });
o.rec=await p.evaluate(()=>{ const v=window.__vila; return ['kit_reparo','torta_frutas','sopa_forte'].map(k=>[k,!!(v.LABEL||{})[k]]); });
// conjunto jardim montado perto do jogador
o.set=await p.evaluate(()=>{ const v=window.__vila,S=v.S,me=S.ents.find(e=>e.id===S.ctrl); const W=Math.round(Math.sqrt(S.obj.length)); const P=v.u153.SETS153.jardim.p; const D=S.dec136||(S.dec136={}); let k=0; for(let dy=-2;dy<=2&&k<P.length;dy++) for(let dx=-2;dx<=2&&k<P.length;dx++){ const x=me.x+dx+4,y=me.y+dy; const i=y*W+x; if(S.obj[i]!==0||D[i]) continue; D[i]={f:null,s:[[P[k],2,me.id]]}; k++; } S.decV=(S.decV|0)+1; const r=v.u153.sets153(); return [k,r.jardim,r.festa.have]; });
await sleep(2600); o.toast=await p.evaluate(()=>document.getElementById('toast').textContent);
o.joy=await p.evaluate(()=>{ const v=window.__vila; v.computeJoy&&v.computeJoy(); return (window.__vila.S.joyWhy||window.__vila.S.joyParts||[]).filter?JSON.stringify(window.__vila.S.joyWhy||'').slice(0,200):null; });
await p.evaluate(()=>window.__vila.openSheet('build','decorar')); await sleep(500); await p.screenshot({path:'/tmp/s153sets.png'}); await p.keyboard.press('Escape');
// kit de reparo
o.kit=await p.evaluate(()=>{ const v=window.__vila,S=v.S,me=S.ents.find(e=>e.id===S.ctrl); me.items=me.items||[]; if(!me.items.includes('machado_pedra')) me.items.push('machado_pedra'); me.equip=me.equip||{}; me.equip.machado='machado_pedra'; const id='machado_pedra'; me.dur=me.dur||{}; me.dur[id]=2; me.bag.kit_reparo=1; return id; });
await p.evaluate(()=>window.__vila.openSheet('mochila','equip')); await sleep(500); o.kitBtn=await p.evaluate(()=>{ const b=document.querySelector('[data-kit153]'); return b?!b.disabled:null; }); await p.evaluate(()=>{ const b=document.querySelector('[data-kit153]'); b&&b.scrollIntoView(); }); await p.screenshot({path:'/tmp/s153kit.png'}); await p.click('[data-kit153]'); await sleep(300);
o.kitDepois=await p.evaluate(([id])=>{ const S=window.__vila.S,me=S.ents.find(e=>e.id===S.ctrl); return [me.dur[id],me.bag.kit_reparo]; },[o.kit]);
// comida nova
o.food=await p.evaluate(()=>{ const v=window.__vila,S=v.S,me=S.ents.find(e=>e.id===S.ctrl); me.bag.torta_frutas=1; return typeof v.eatFx; });
console.log(JSON.stringify(o,null,1),'ERROS',JSON.stringify(errs)); await b.close(); })();
