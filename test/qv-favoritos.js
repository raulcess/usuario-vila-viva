const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:760}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(2500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(1500);
 await pg.click('#mapBtn'); await sleep(500);
 const L=await pg.evaluate(()=>[...document.querySelectorAll('#fav218 button')].map(b=>b.textContent));
 chk(L.length>=2&&L.includes('Fogueira'),'botão Mapa mostra os lugares',L);
 await pg.screenshot({path:'/home/claude/work/t218-mapa.png'});
 // andar até armazém/fogueira
 const before=await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.x+=8; p.y+=0; return {x:p.x,y:p.y}; }).catch(()=>null);
 await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); for(const [dx,dy] of [[8,0],[-8,0],[0,8],[0,-8],[6,6]]){ const x=S.center.x+dx,y=S.center.y+dy; if(V.walkable(x,y)){ p.x=x;p.y=y;p.fx=x;p.fy=y;p.moveP=1; break; } } });
 await pg.evaluate(()=>{ const pl=window.__vila.u218.places218(window.__vila.S.ents.find(e=>e.id===window.__vila.S.ctrl)).find(x=>x.n==='Fogueira'); window.__vila.u218.favGo218(pl); });
 const hid=await pg.evaluate(()=>document.getElementById('mapwrap').hidden); chk(hid,'escolher um lugar fecha o mapa');
 await sleep(7000);
 const d=await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); const b=Object.values(S.blds).find(x=>x.type==='fogueira'); return Math.max(Math.abs(p.x-(b.x)),Math.abs(p.y-b.y)); });
 chk(d<=2,'chega andando perto da fogueira (sem teleporte)',d);
 // favorito pessoal
 await pg.evaluate(()=>window.__vila.u218.openMap()); await sleep(300);
 await pg.evaluate(()=>document.querySelector('#fav218 .add218').click()); await sleep(200);
 const F=await pg.evaluate(()=>window.__vila.u218.favRead218()); chk(F.length===1,'guardar onde estou cria favorito',F);
 const still=await pg.evaluate(()=>!document.getElementById('mapwrap').hidden); chk(still,'clicar nos botões não fecha o mapa');
 await pg.evaluate(()=>document.querySelector('#fav218 .x218').click()); await sleep(200);
 chk((await pg.evaluate(()=>window.__vila.u218.favRead218())).length===0,'× esquece o favorito');
 // save não muda
 chk(!(await pg.evaluate(()=>JSON.stringify(window.__vila.S).includes('fav218'))),'favorito não entra no save');
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
