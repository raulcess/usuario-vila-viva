const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1200,height:820}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-tips144','{"dt":1}'); });
 await pg.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')); await sleep(1500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2500);
 await pg.evaluate(()=>{ const j=document.getElementById('jr71'); if(j) j.remove(); });
 const o={};
 // barra rápida
 o.hb=await pg.evaluate(()=>{ const V=window.__vila, S=V.S, p=S.ents.find(e=>e.id===S.ctrl); p.bag.pao=(p.bag.pao||0)+3; p.bag.agua=(p.bag.agua||0)+2; const fk=Object.keys(window.__vila.u160?{}:{});
   PREF_set=null; return Object.keys(p.bag).filter(k=>p.bag[k]>0).slice(0,8); });
 await pg.keyboard.press('KeyI'); await sleep(400); const has=await pg.evaluate(()=>!!document.querySelector('[data-hb160="0"]')); o.hbSel=has;
 if(has){ const val=await pg.evaluate(()=>{ const s=document.querySelector('[data-hb160="0"]'); const op=[...s.options].find(x=>x.value.startsWith('f:')); return op&&op.value; }); o.val=val; await pg.selectOption('[data-hb160="0"]',val); }
 await pg.keyboard.press('Escape'); await sleep(500);
 o.bar=await pg.evaluate(()=>{ const e=document.getElementById('hb160'); return e&&!e.hidden?e.innerText.replace(/\s+/g,' '):null; });
 const before=await pg.evaluate(()=>{ const S=window.__vila.S, p=S.ents.find(e=>e.id===S.ctrl); return JSON.stringify(p.bag); });
 await pg.keyboard.press('Digit1'); await sleep(300); o.toastAfter1=await pg.evaluate(()=>document.getElementById('toast').textContent);
 // avisos agrupados
 await pg.evaluate(()=>{ for(let i=1;i<=4;i++) window.__vila.u160.toast(`+${i} madeira`); }).catch(e=>o.terr=e.message);
 await sleep(200); o.grp=await pg.evaluate(()=>document.getElementById('toast').textContent); await sleep(3200); o.grp2=await pg.evaluate(()=>document.getElementById('toast').textContent);
 await pg.keyboard.press('KeyN'); await sleep(200); o.hist=await pg.evaluate(()=>{ const e=document.getElementById('th160'); return e?e.querySelectorAll('.row').length:null; }); await pg.keyboard.press('Escape'); await sleep(100);
 // Esc abre configurações
 await pg.keyboard.press('Escape'); await sleep(200); o.escCfg=await pg.evaluate(()=>!!document.getElementById('cfg86')); await pg.keyboard.press('Escape'); await sleep(150); o.escClose=await pg.evaluate(()=>!document.getElementById('cfg86'));
 // minimapa
 o.mm=await pg.evaluate(()=>{ const e=document.getElementById('mm160'); return e?[!e.hidden,e.getBoundingClientRect().top|0]:null; });
 await pg.screenshot({path:'/tmp/s160a.png'});
 // anotação no mapa
 await pg.keyboard.press('KeyM'); await sleep(400); await pg.click('[data-mm="nota"]'); const cb=await pg.$('#mapCanvas'); const bb=await cb.boundingBox(); await pg.mouse.click(bb.x+bb.width/2+30,bb.y+bb.height/2); await sleep(200);
 o.form=await pg.evaluate(()=>!!document.getElementById('nt160')); if(o.form){ await pg.fill('#nt160n','Mina boa'); await pg.click('#nt160 [data-ic="⛏️"]'); await pg.click('#nt160 [data-nt="ok"]'); await sleep(300); }
 o.notes=await pg.evaluate(()=>window.__vila.u160.notes()); await pg.screenshot({path:'/tmp/s160map.png'}); await pg.keyboard.press('Escape'); await sleep(200);
 // corrida
 o.run=await pg.evaluate(async()=>{ const S=window.__vila.S, p=S.ents.find(e=>e.id===S.ctrl); return p.x; });
 await pg.keyboard.down('Shift'); await pg.keyboard.down('ArrowLeft'); await sleep(1500); await pg.keyboard.up('ArrowLeft'); await pg.keyboard.up('Shift'); await sleep(100);
 o.run2=await pg.evaluate(()=>{ const S=window.__vila.S, p=S.ents.find(e=>e.id===S.ctrl); return [p.x,window.__vila.u160.spr().v]; });
 await pg.screenshot({path:'/tmp/s160run.png'});
 // posturas
 for(const [k,key] of [['sentar','Digit7'],['dancar','Digit8'],['deitar','Digit9']]){ await pg.keyboard.down('Shift'); await pg.keyboard.press(key); await pg.keyboard.up('Shift'); await sleep(250); o['po_'+k]=await pg.evaluate(()=>{ const S=window.__vila.S; return S.ents.find(e=>e.id===S.ctrl).po160; }); await pg.screenshot({path:`/tmp/s160_${k}.png`,clip:{x:450,y:300,width:300,height:220}}); }
 await pg.keyboard.press('ArrowRight'); await sleep(400); o.poCleared=await pg.evaluate(()=>{ const S=window.__vila.S; return S.ents.find(e=>e.id===S.ctrl).po160; });
 console.log(JSON.stringify(o),errs); await b.close(); })();
