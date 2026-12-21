const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(3000);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(1500); await pg.keyboard.press('Shift');
 await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.madeira=8; p.bag.pedra=2; });
 await pg.click('button:has-text("Construir")'); await sleep(600);
 const row=await pg.evaluate(()=>{ const b=document.querySelector('[data-own]'); return b?{dis:b.disabled,txt:b.closest('.row').textContent}:null; });
 chk(row&&!row.dis&&/levar o que faltar em viagens/.test(row.txt),'Casa própria pode ser escolhida sem ter tudo na mochila',row);
 await pg.click('[data-own]'); await sleep(400);
 // acha lugar livre
 const placed=await pg.evaluate(async()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),c=S.center; for(let r=4;r<22;r++) for(let a=0;a<24;a++){ const x=Math.round(c.x+Math.cos(a/24*6.28)*r), y=Math.round(c.y+Math.sin(a/24*6.28)*r); p.x=x; p.y=y; p.fx=x; p.fy=y; p.moveP=1; for(const f of [[0,1],[1,0],[0,-1],[-1,0]]){ p.face=f; const i=V.u250.pinfo(); if(i&&i.ok) return {x,y,f}; } } return null; });
 chk(!!placed,'achou lugar para a casa',placed);
 const n0=await pg.evaluate(()=>Object.keys(window.__vila.S.blds).length); await pg.evaluate(()=>window.__vila.u250.act()); await sleep(500);
 const st=await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); const b=Object.values(S.blds).find(b=>b.type==='casa'&&b.own===p.id); return b?{dv:b.dv250,done:b.done,prog:b.prog,mad:p.bag.madeira|0,ped:p.bag.pedra|0,work:window.__vila.u250.workable(b)}:null; });
 chk(st&&st.dv&&st.dv.madeira===12&&st.dv.pedra===8&&st.mad===0&&st.ped===0,'obra marcada: pagou o que tinha e anotou o que falta',st);
 chk(st&&st.work===false,'construtor não trabalha enquanto falta material',st&&st.work);
 // tentar outra obra pessoal sem ter tudo: bloqueado
 await pg.click('button:has-text("Construir")').catch(()=>{}); await sleep(500); const blk=await pg.evaluate(()=>{ const b=document.querySelector('[data-place="fazenda"]'); return b?b.disabled:null; }); chk(blk===true,'só uma obra por entregas de cada vez',blk); await pg.keyboard.press('Escape'); await sleep(200);
 // entrega em viagens: 10 madeira, depois o resto
 const d1=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const b=Object.values(S.blds).find(b=>b.type==='casa'&&b.own===p.id); p.bag.madeira=10; V.u250.dvHit250(p,b,{x:b.x,y:b.y}); return {dv:Object.assign({},b.dv250),mad:p.bag.madeira}; });
 chk(d1.dv.madeira===2&&d1.dv.pedra===8&&d1.mad===0,'primeira viagem entrega 10 madeiras',d1);
 const d2=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const b=Object.values(S.blds).find(b=>b.type==='casa'&&b.own===p.id); p.bag.madeira=5; p.bag.pedra=8; V.u250.dvHit250(p,b,{x:b.x,y:b.y}); return {dv:b.dv250||null,mad:p.bag.madeira,ped:p.bag.pedra,work:V.u250.workable(b)}; });
 chk(!d2.dv&&d2.mad===3&&d2.ped===0&&d2.work===true,'última viagem completa o material (sobra o excedente) e a obra pode subir',d2);
 // save e recarga mantém a entrega pendente
 await pg.screenshot({path:'/home/claude/work/t250.png'});
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
