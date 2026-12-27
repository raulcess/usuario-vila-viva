const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:760}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-tips144','{"dt":1}'); });
 await pg.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')+''); await sleep(1500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2500);
 const r=await pg.evaluate(async()=>{ const V=window.__vila, S=V.S, U=V.u159; const j=document.getElementById('jr71'); if(j) j.remove();
  const p=S.ents.find(e=>e.id===S.ctrl), W=S.W||Math.sqrt(S.ground.length)|0; const G={WATER:1,PATH:4};
  // acha água rasa vizinha de terra andável perto do centro
  let spot=null; for(let rr=3;rr<60&&!spot;rr++) for(let dy=-rr;dy<=rr&&!spot;dy++) for(let dx=-rr;dx<=rr&&!spot;dx++){ const x=S.center.x+dx,y=S.center.y+dy; if(x<1||y<1||x>=W-1||y>=W-1) continue; const i=y*W+x; if(S.ground[i]!==1||S.obj[i]) continue;
    for(const [ax,ay] of [[1,0],[-1,0],[0,1],[0,-1]]){ const lx=x+ax, ly=y+ay, li=ly*W+lx; if(S.ground[li]===3&&!S.obj[li]&&!(S.bmap&&S.bmap[li]>=0&&S.blds[S.bmap[li]])){ spot={x,y,lx,ly,fx:-ax,fy:-ay}; break; } } }
  if(!spot) return 'sem água';
  p.x=spot.lx; p.y=spot.ly; p.fx=p.x; p.fy=p.y; p.face=[spot.fx,spot.fy]; p.moveP=1; p.bag.tabuas=10;
  return {spot,W}; });
 console.log('spot',JSON.stringify(r));
 await pg.evaluate(()=>{ const t=[...document.querySelectorAll('button')].find(b=>b.dataset.small==='ponte'); }); 
 const out=await pg.evaluate(async()=>{ const V=window.__vila,S=V.S; openSheet&&0; return null; }).catch(()=>null);
 // abrir construir e escolher ponte
 await pg.keyboard.press('KeyB'); await sleep(400); const has=await pg.evaluate(()=>!!document.querySelector('[data-small="ponte"]'));
 if(!has){ const tabs=await pg.evaluate(()=>[...document.querySelectorAll('#tabs button,.tabs button')].map(b=>b.textContent).join('|')); console.log('tabs',tabs); }
 let ok=has; if(!has){ const btn=await pg.$('text=Cercas e caminhos'); if(btn){ await btn.click(); await sleep(300); ok=await pg.evaluate(()=>!!document.querySelector('[data-small="ponte"]')); } }
 console.log('botaoPonte',ok);
 if(ok){ await pg.click('[data-small="ponte"]'); await sleep(300); await pg.keyboard.press('Space'); await sleep(700); }
 const res=await pg.evaluate(()=>{ const S=window.__vila.S, U=window.__vila.u159, p=S.ents.find(e=>e.id===S.ctrl); const i=(p.y+p.face[1])*(S.W||Math.sqrt(S.ground.length)|0)+(p.x+p.face[0]); return {g:S.ground[i],amt:S.amt[i],br:U.br159i(i),tab:p.bag.tabuas,road:U.road159(p.x+p.face[0],p.y+p.face[1]),grass:U.road159(p.x,p.y)}; });
 await pg.evaluate(()=>{ const S=window.__vila.S; }); await pg.keyboard.press('Escape'); await sleep(300); await pg.keyboard.down('ArrowRight'); await sleep(10); await pg.keyboard.up('ArrowRight');
 await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); window.__vila.u122&&0; }); await sleep(500);
 await pg.screenshot({path:'/tmp/ponte159.png'});
 console.log(JSON.stringify(res),errs); await b.close(); })();
