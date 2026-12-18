const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:780}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-tips144','{"dt":1}'); }); await pg.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')); await sleep(1500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2500); await pg.evaluate(()=>{ const j=document.getElementById('jr71'); if(j) j.remove(); });
 const o={};
 o.place=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,U=V.u170,p=S.ents.find(e=>e.id===S.ctrl); const W=Math.round(Math.sqrt(S.ground.length)); for(let r=3;r<14;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=p.x+dx,y=p.y+dy; let ok=true; for(let yy=0;yy<2;yy++) for(let xx=0;xx<2;xx++){ const i=(y+yy)*W+x+xx; if(S.ground[i]!==3||S.obj[i]!==0||!V.walkable(x+xx,y+yy)) ok=false; } if(ok&&Math.abs(dx)+Math.abs(dy)>3){ const id=U.placeBld('mon_guardiao',x,y); return {id,x,y}; } } return null; });
 o.b=await pg.evaluate(()=>{ const U=window.__vila.u170, b=U.gdB170(); return b?{done:b.done,type:b.type}:null; });
 // nível e bênção
 o.g=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,U=V.u170,b=U.gdB170(),p=S.ents.find(e=>e.id===S.ctrl); const g=U.gdS170(b); g.xp=30; p.bag.mel=3; U.gdCmd(p,'of:mel',b); const x1=g.xp; U.gdCmd(p,'bl:alegria',b); return {xp:x1,lv:U.gdLv170(g.xp),bl:g.bl&&g.bl.k,act:U.gdAct170()}; });
 await sleep(600); o.act=await pg.evaluate(()=>window.__vila.u170.gdAct170());
 // painel
 await pg.evaluate(()=>{ const U=window.__vila.u170,b=U.gdB170(); window.__vila.p106.openSheet('bld','',b); }).catch(e=>o.perr=String(e));
 await sleep(400); o.panel=await pg.evaluate(()=>document.getElementById('sheetBody')?document.getElementById('sheetBody').innerText.slice(0,300):null);
 await pg.screenshot({path:'/tmp/s170panel.png'}); await pg.keyboard.press('Escape');
 // câmera perto do santuário para ver o espírito
 await pg.evaluate(p=>{ const S=window.__vila.S,pl=S.ents.find(e=>e.id===S.ctrl); pl.x=p.x+3; pl.y=p.y+2; pl.fx=pl.x; pl.fy=pl.y; pl.moveP=1; },o.place); await sleep(1500);
 await pg.screenshot({path:'/tmp/s170spirit.png',clip:{x:350,y:220,width:400,height:300}});
 // jornal
 o.jn=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,U=V.u170; S.log.unshift({d:S.day,txt:'Nasceu Bia, filha de Ana.'},{d:S.day,txt:'Lia e Davi vão se casar!'},{d:S.day,txt:'A Serraria ficou pronta.'}); const J=U.jnMake171(1,S.day,1); return [J.head,J.sec.map(s=>s.t)]; });
 await pg.keyboard.press('KeyJ'); await sleep(400); o.jnOpen=await pg.evaluate(()=>!!document.getElementById('jn171')); await pg.screenshot({path:'/tmp/s171.png'}); await pg.keyboard.press('Escape');
 // enchente e tremor
 o.flood=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,U=V.u170; U.flood172(); return S.fl172?{n:S.fl172.i.length,mt:S.mt172}:null; });
 await sleep(800); await pg.screenshot({path:'/tmp/s172flood.png'});
 o.quake=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,U=V.u170; S.fl172=null; S.mt172=null; U.quake172(); return {mt:S.mt172,fd:S.fd172,log:S.log[0].txt}; });
 await sleep(1200); o.toastQ=await pg.evaluate(()=>document.getElementById('toast').textContent);
 o.mut=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,U=V.u170; const M=S.mt172; if(!M) return 'sem mutirão'; M.ids.forEach(id=>{ const b=S.blds[id]; if(b&&b.st) U.completeBld(b); }); return {mt:S.mt172,mtj:S.mtj172,day:S.day}; });
 await sleep(400); o.ban=await pg.evaluate(()=>{ const e=document.getElementById('mt172'); return e?[e.hidden,e.textContent]:null; });
 console.log(JSON.stringify(o,null,1),errs); await b.close(); })();
