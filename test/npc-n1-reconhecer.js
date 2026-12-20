const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:760}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(2500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(1500);
 const strip=h=>h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const e=S.ents.find(o=>o.id!==p.id&&o.age>=18); e.ap='Mão-Aberta'; const a=V.u227.pTip227(e);
   e.sick=1; const sick=V.u227.mood227(e)[0]; e.sick=0; S.graves=S.graves||[]; S.graves.push({n:'Vovó Teste',d:S.day,id:999,p:[],pt:e.id}); const luto=V.u227.mood227(e)[0]; S.graves.pop(); S.fed=false; const fome=V.u227.mood227(e)[0]; return {a,sick,luto,fome}; });
 chk(/“Mão-Aberta”/.test(strip(r.a))&&/família/.test(r.a)&&/anos/.test(r.a)&&/agora:/.test(r.a),'dica mostra apelido, família, idade e o que está fazendo',strip(r.a));
 chk(r.sick==='doente'&&/de luto por Vovó Teste/.test(r.luto)&&/faltou comida/.test(r.fome),'humor tem causa',[r.sick,r.luto,r.fome]);
 // passar o mouse de verdade numa pessoa
 let got='';
 for(let y=140;y<620&&!got;y+=20){ for(let x=100;x<1000;x+=20){ await pg.mouse.move(x,y); await sleep(15); const t=await pg.evaluate(()=>{ const e=document.getElementById('tip46'); return e&&e.style.display!=='none'?e.textContent:''; }); if(/agora:/.test(t)){ got=t; await sleep(150); await pg.screenshot({path:'/home/claude/work/t227-dica.png',clip:{x:Math.max(0,x-220),y:Math.max(0,y-110),width:640,height:240}}); break; } } }
 chk(!!got,'dica aparece ao passar o mouse num morador',got);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
