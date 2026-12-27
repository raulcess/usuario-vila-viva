const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1200,height:820}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-tips144','{"dt":1}');
   window.__pad={buttons:Array.from({length:17},()=>({pressed:false,value:0})),axes:[0,0,0,0],connected:true,index:0,id:'x',mapping:'standard'}; navigator.getGamepads=()=>[window.__pad]; });
 await pg.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')+''); await sleep(1500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2500);
 await pg.evaluate(()=>{ const j=document.getElementById('jr71'); if(j) j.remove(); });
 const o={};
 // calendário
 await pg.click('#tstrip'); await sleep(300); o.cal=await pg.evaluate(()=>{ const c=document.getElementById('cal159'); return c?[c.querySelectorAll('.c159').length,c.innerText.slice(0,200)]:null; });
 await pg.screenshot({path:'/tmp/cal159.png'}); await pg.keyboard.press('Escape'); o.calClosed=await pg.evaluate(()=>!document.getElementById('cal159'));
 await pg.keyboard.press('KeyL'); await sleep(200); o.calKey=await pg.evaluate(()=>!!document.getElementById('cal159')); await pg.keyboard.press('Escape');
 // resumo
 o.away=await pg.evaluate(()=>{ const U=window.__vila.u159, S=window.__vila.S; S.log.unshift({d:S.day,txt:'Nasceu Bia, filha de Ana.',c:'nasc'},{d:S.day,txt:'Zé chegou à vila e vai trabalhar como pedreiro.',c:'gente'},{d:S.day,txt:'Lia chegou à vila e vai trabalhar.',c:'gente'}); return U.away159(S.day); });
 // teclas: trocar Doar para F? Trocar Mapa (M) para N
 o.kb=await pg.evaluate(()=>{ const U=window.__vila.u159; U.kbSwap159('KeyM','KeyN'); return [U.kbPhys159('KeyM'),U.kbLog159('KeyN'),U.kbLog159('KeyM')]; });
 await pg.keyboard.press('KeyN'); await sleep(300); o.mapByN=await pg.evaluate(()=>!document.getElementById('mapwrap').hidden); await pg.keyboard.press('Escape'); await sleep(100);
 await pg.evaluate(()=>{ document.getElementById('mapwrap').hidden=true; });
 // UI de teclas
 await pg.click('#cfgBtn'); await sleep(300); await pg.click('#cfg86 [data-kb159="KeyG"]'); await pg.keyboard.press('KeyJ'); await sleep(150);
 o.kbUI=await pg.evaluate(()=>[window.__vila.u159.kbPhys159('KeyG'),document.querySelector('#cfg86 [data-kb159="KeyG"]').textContent]);
 await pg.screenshot({path:'/tmp/kb159.png'}); await pg.click('#cfg86 [data-kb159r]'); o.kbReset=await pg.evaluate(()=>window.__vila.u159.kbPhys159('KeyM')); await pg.keyboard.press('Escape');
 // controle: direita por 1s
 await pg.evaluate(()=>window.dispatchEvent(new Event('gamepadconnected'))); const x0=await pg.evaluate(()=>window.__vila.S.ents.find(e=>e.id===window.__vila.S.ctrl).x);
 await pg.evaluate(()=>{ window.__pad.axes[0]=1; }); await sleep(1200); await pg.evaluate(()=>{ window.__pad.axes[0]=0; }); await sleep(300);
 const x1=await pg.evaluate(()=>window.__vila.S.ents.find(e=>e.id===window.__vila.S.ctrl).x); o.padMove=[x0,x1];
 await pg.evaluate(()=>{ window.__pad.buttons[3].pressed=true; }); await sleep(150); await pg.evaluate(()=>{ window.__pad.buttons[3].pressed=false; }); await sleep(300);
 o.padY=await pg.evaluate(()=>document.querySelector('.sheet')&&!!document.querySelector('.sheet.open, .sheet:not([hidden])')); 
 await pg.evaluate(()=>{ window.__pad.buttons[1].pressed=true; }); await sleep(150); await pg.evaluate(()=>{ window.__pad.buttons[1].pressed=false; }); await sleep(300);
 // guia
 await pg.keyboard.press('KeyH'); await sleep(400); await pg.fill('#gs159','ponte'); await sleep(200);
 o.guia=await pg.evaluate(()=>[document.getElementById('gs159n').textContent,[...document.querySelectorAll('#sheetBody details')].filter(d=>!d.hidden).map(d=>d.querySelector('summary').textContent)]);
 await pg.screenshot({path:'/tmp/guia159.png'}); await pg.keyboard.press('Escape');
 console.log(JSON.stringify(o,null,0),errs); await b.close(); })();
