const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1000,height:700}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')); await sleep(1500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2500);
 const o={};
 // 1) fome com arbusto perto
 o.prep=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),O=V.u160.OG.O,W=Math.round(Math.sqrt(S.ground.length)); let bush=null; for(let i=0;i<S.obj.length&&!bush;i++) if(S.obj[i]===O.BUSH){ const x=i%W,y=(i/W)|0; if(V.walkable(x+1,y)) bush=[x,y]; } if(!bush) return 'sem arbusto'; for(let dy=-6;dy<=6;dy++) for(let dx=-6;dx<=6;dx++){ const k=(bush[1]+dy)*W+bush[0]+dx; if(k>=0&&k<S.explored.length) S.explored[k]=1; } p.x=bush[0]+4; p.y=bush[1]; p.fx=p.x; p.fy=p.y; p.moveP=1; for(const k in p.bag) if(k!=='moedas') p.bag[k]=0; p.dish={}; p.hun=15; p.thi=90; return bush; });
 await sleep(400); await pg.keyboard.press('KeyO'); await sleep(300); o.toast=await pg.evaluate(()=>document.getElementById('toast').textContent); o.ping=await pg.evaluate(()=>window.__vila.u169.ping('guia150'));
 // 2) criança acompanha pai/mãe
 o.kid=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,U=V.u169; const SK=['lenhador','pedreiro','mineiro','cacador','pescador','coletor','fazendeiro','construtor']; const ad=S.ents.filter(e=>e.id!==S.ctrl&&e.age>=20&&e.prof!=='crianca'); const par=ad.find(e=>SK.includes(e.prof)&&e.state!=='sleep'), kid=ad.find(e=>e!==par); if(!par||!kid) return 'sem moradores'; kid.prof='crianca'; kid.age=9; kid.par=[par.id]; kid.mt=null; kid.x=par.x+10; kid.y=par.y; kid.fx=kid.x; kid.fy=kid.y; kid.path=[]; U.setHour(10); const d0=Math.abs(kid.x-par.x)+Math.abs(kid.y-par.y); let ok=0; for(let k=0;k<20&&!ok;k++) ok=U.kid(kid)?1:0; return {dbg:U.kidDbg(kid),d0,ok,pathLen:(kid.path||[]).length,kidId:kid.id,parId:par.id}; });
 await sleep(9000); o.kid2=await pg.evaluate(k=>{ const S=window.__vila.S, kid=S.ents.find(e=>e.id===k.kidId), par=S.ents.find(e=>e.id===k.parId); return kid&&par?Math.abs(kid.x-par.x)+Math.abs(kid.y-par.y):null; },o.kid);
 // 3) cama ocupada por outro jogador (presença simulada)
 o.bed=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),U=V.u169,U8=V.u158b; const old=S.inside; const other=S.ents.find(e=>e.id!==p.id);
   S.inside={id:777,furn:[{k:'cama',x:2,y:1,occ:null}]}; U8.set('BED',[777,2,1]); const b={id:777,type:'casa',own:p.id+5};
   const free=U.bedWho(b,p); const fake={room:{peers:()=>[{kind:'viewer',sameTab:false,presence:{z:1,bd:'777:2:1',c:other.id}}]}}; const N0=U.net(); window.__NETsave=N0;
   return {free,other:other.name}; });
 o.bed2=await pg.evaluate(()=>{ return 'ver abaixo'; });
 console.log(JSON.stringify(o),errs); await b.close(); })();
