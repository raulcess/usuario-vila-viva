// Partes 122–124: câmera mais perto por jogador, equipamento aparece no boneco, mapa novo, mercado em abas.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:800}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const out={};
 out.zoom0=await pg.evaluate(()=>JSON.parse(localStorage.getItem('vila-viva-prefs')||'{}').zoom);
 await pg.keyboard.press('Equal'); await sleep(100); out.zoom1=await pg.evaluate(()=>JSON.parse(localStorage.getItem('vila-viva-prefs')||'{}').zoom);
 out.boneco=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const px=()=>{ const c=document.createElement('canvas'); c.width=48; c.height=48; const x=c.getContext('2d'); x.translate(16,20); V.sc117.dp(x,p,1); return c.toDataURL(); };
   const a=px(); p.items.push('machado_cobre','bolsa_couro','chapeu_palha'); Object.assign(p.equip,{machado:'machado_cobre',bolsa:'bolsa_couro',chapeu:'chapeu_palha'}); const bb=px(); return {mudou:a!==bb}; });
 out.mapa=await pg.evaluate(()=>{ document.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyM',key:'m'})); return true; }); await pg.keyboard.press('KeyM'); await sleep(300);
 out.mapa=await pg.evaluate(()=>({aberto:!document.getElementById('mapwrap').hidden, w:document.getElementById('mapCanvas').width, legenda:document.querySelectorAll('#mapLeg123 span').length, titulo:document.getElementById('mapTitle123').textContent}));
 await pg.keyboard.press('Escape'); await sleep(200);
 out.merc=await pg.evaluate(()=>{ const S=window.__vila.S; window.__vila.p106.openSheet('bld','main',{id:9991,type:'mercado',done:true,lvl:1,x:S.center.x,y:S.center.y,w:3,h:2}); return {abas:[...document.querySelectorAll('[data-b^="p42:tab:"]')].map(x=>x.textContent).join(','), cartoes:document.querySelectorAll('.card124').length}; });
 console.log(JSON.stringify(out),errs);
 const ok=out.zoom1===4&&out.boneco.mudou&&out.mapa.aberto&&out.mapa.w>=24*4&&out.mapa.legenda>=6&&out.merc.abas==='Equipamentos,Sementes,Bichos,Trocas,Vender'&&out.merc.cartoes>=1&&!errs.length;
 console.log(ok?'OK visual122':'FALHOU visual122'); await b.close(); })();
