// Parte 134-135: aviso antes de entrar (Esc cancela, E confirma, desligável) e bônus da obra por nível.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const put=async()=>pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const b=Object.values(S.blds).find(x=>x.done&&x.type==='casa')||Object.values(S.blds).find(x=>x.done&&x.type!=='fogueira'); 
   for(let dx=0;dx<b.w;dx++){ const x=b.x+dx,y=b.y+b.h; if(V.walkable(x,y)){ p.x=x;p.y=y;p.fx=x;p.fy=y;p.moveP=1;p.face=[0,-1]; return {type:b.type,x,y}; } } return null; });
 const where=await put(); await sleep(300);
 let d1=null; for(let i=0;i<4&&!d1;i++){ await pg.keyboard.press('Space'); await sleep(600); d1=await pg.evaluate(()=>{ const o=document.getElementById('ask134'); return o?o.innerText:null; }); }
 const d1x=await pg.evaluate(()=>{ const o=document.getElementById('ask134'); return o?o.innerText:null; });
 await pg.keyboard.press('Escape'); await sleep(300);
 const c1=await pg.evaluate(()=>({open:!!document.getElementById('ask134'),inside:!!window.__vila.S.inside,sheet:!!document.querySelector('#sheet:not([hidden])')}));
 await sleep(900); let d2=null; for(let i=0;i<4&&!d2;i++){ await pg.keyboard.down('Space'); await sleep(600); await pg.keyboard.up('Space'); d2=await pg.evaluate(()=>!!document.getElementById('ask134')); } await pg.keyboard.press('Space'); await sleep(700); console.log('d2',d2);
 const c2=await pg.evaluate(()=>({open:!!document.getElementById('ask134'),inside:!!window.__vila.S.inside,shown:[...document.querySelectorAll('.sheet,#sheet')].map(x=>x.id+':'+x.hidden+':'+x.className).join('|'),sheetT:(document.getElementById('sheetTitle')||{}).textContent}));
 const off=await pg.evaluate(()=>{ const V=window.__vila; return V.a134.ask134('X','Entrar',()=>{})===true; });
 const buf=await pg.evaluate(()=>{ const V=window.__vila,S=V.S; document.getElementById('ask134')&&document.getElementById('ask134').remove(); S.goH131n=7; return {joy:V.o135.go131Joy135(),b:V.o135.go131Buff135()}; });
 console.log(JSON.stringify({where,d1,c1,c2,off,buf}),errs);
 const ok=c2.inside&&where&&d1&&/Entrar|Abrir/.test(d1)&&!c1.open&&!c1.inside&&!c2.open&&(c2.inside||/./.test(c2.sheetT||''))&&buf.joy===6*3+4&&buf.b.work>0&&buf.b.xp>0&&!errs.length;
 console.log(ok?'OK entrar134':'FALHOU entrar134'); await b.close(); })();
