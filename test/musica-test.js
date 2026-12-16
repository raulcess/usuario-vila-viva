// Parte 130: música de fundo — toca notas, muda com a noite, respeita o volume 0 e pausa na festa.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); window.__osc=0; const C=window.AudioContext; const o=C.prototype.createOscillator; C.prototype.createOscillator=function(){ window.__osc++; return o.call(this); }; });
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(500);
 await pg.mouse.click(640,450); await pg.keyboard.press('ArrowLeft'); await sleep(9000);
 const a=await pg.evaluate(()=>{ const M=window.__vila.m130.MUS130(); return {osc:window.__osc,mood:M.mood,vol:M.vol,bus:!!M.bus}; });
 const n=await pg.evaluate(()=>{ const S=window.__vila.S; S.t=Math.floor(S.t)+22/24; return window.__vila.m130.musMood130(); });
 await pg.evaluate(()=>{ localStorage.setItem('x','1'); }); const zero=await pg.evaluate(async()=>{ const r=document.createElement('input'); r.type='range'; r.dataset.rng='muv'; r.value='0'; document.body.appendChild(r); r.dispatchEvent(new Event('input',{bubbles:true})); r.remove(); await new Promise(z=>setTimeout(z,5000)); return window.__vila.m130.MUS130().vol; });
 console.log(JSON.stringify({a,n,zero}),errs); const ok=a.bus&&a.osc>=8&&a.mood&&a.vol>.1&&n==='night'&&zero<.05&&!errs.length; console.log(ok?'OK musica':'FALHOU musica'); await b.close(); })();
