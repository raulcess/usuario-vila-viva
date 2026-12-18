const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:760}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-tips144','{"dt":1}'); });
 await pg.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')); await sleep(1500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const r=await pg.evaluate(()=>{ const V=window.__vila, S=V.S, U=V.u160, {O,G}=U.OG, W2=Math.round(Math.sqrt(S.ground.length)), out={};
  const free=(x,y)=>S.ground[y*W2+x]===G.GRASS&&S.obj[y*W2+x]===O.NONE;
  let planted=0; for(let y=5;y<W2-5&&planted<8;y+=4) for(let x=5;x<W2-5&&planted<8;x+=4){ let ok=true; for(let yy=-1;yy<=1;yy++) for(let xx=-1;xx<=2;xx++) if(!free(x+xx,y+yy)) ok=false; if(!ok) continue; S.obj[y*W2+x]=O.FLOWER; S.amt[y*W2+x]=201; S.obj[y*W2+x+1]=O.FLOWER; S.amt[y*W2+x+1]=202; planted++; }
  out.planted=planted; let before=0; for(let i=0;i<S.obj.length;i++) if(S.obj[i]===O.FLOWER&&S.amt[i]>200) before++;
  for(let d=0;d<10;d++) U.fl160Day(); let after=0; const cols={}; for(let i=0;i<S.obj.length;i++) if(S.obj[i]===O.FLOWER&&S.amt[i]>200){ after++; cols[S.amt[i]-200]=(cols[S.amt[i]-200]||0)+1; }
  out.flowers=[before,after,cols]; out.discovered=S.fl160; out.log=S.log.slice(0,3).map(x=>x.txt);
  // bichos
  const kinds={}; const save=S.season; for(const se of [1,2]){ S.season=se; for(let k=0;k<400;k++) U.spawnGame(); } S.season=save; S.animals.forEach(a=>{ if(['esquilo','garca','javali'].includes(a.kind)) kinds[a.kind]=(kinds[a.kind]||0)+1; }); out.kinds=kinds;
  // criança
  const kid=S.ents.find(e=>e.par&&e.par.length&&e.age>=5&&e.age<14); out.kid=kid?kid.name:null;
  if(kid){ const t0=S.t; S.t=Math.floor(S.t)+((10-6)/24); let n=0; for(let k=0;k<30;k++){ if(U.kidFollow160(kid)) n++; } out.kidFollow=n; S.t=t0; }
  return out; });
 await pg.evaluate(()=>{ const S=window.__vila.S; const a=S.animals.find(a=>a.kind==='javali')||S.animals.find(a=>a.kind==='garca'); const p=S.ents.find(e=>e.id===S.ctrl); if(a){ p.x=a.x-2; p.y=a.y; p.fx=p.x; p.fy=p.y; p.moveP=1; } });
 await sleep(700); await pg.screenshot({path:'/tmp/s162.png'});
 console.log(JSON.stringify(r),errs); await b.close(); })();
