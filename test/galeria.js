const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=3910, SALA='g'+Date.now(); const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/g'+Date.now()}),stdio:'ignore'});
const TAG=process.argv[2]||'a';
(async()=>{ await sleep(1500); const b=await chromium.launch(); const c=await b.newContext({viewport:{width:1500,height:1000}}); const pg=await c.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0}'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=${SALA}`); await sleep(4500); await pg.evaluate(()=>window.__vila.born({name:'Dona',fem:true,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(2000);
 const shots=await pg.evaluate(()=>{ const V=window.__vila, out={}; const mk=(w,h,bg)=>{ const cv=document.createElement('canvas'); cv.width=w; cv.height=h; const c=cv.getContext('2d'); c.imageSmoothingEnabled=false; c.fillStyle=bg||'#5a8a3a'; c.fillRect(0,0,w,h); return [cv,c]; };
  // monstros: normal e chefe
  const ks=Object.keys(V.MON).filter(k=>!/^ls_|cota/.test(k)); const ls=Object.keys(V.MON).filter(k=>/^ls_/.test(k)&&V.MON[k].hp);
  const all=[...ks.map(k=>[k,0]),...ks.filter(k=>V.u201.BOSS[k]).map(k=>[k,1]),...ls.map(k=>[k,0])]; const S_=5, cell=24*S_, cols=10; const rows=Math.ceil(all.length/cols);
  let [cv,c]=mk(cols*cell,rows*(cell+14),'#4f7a35'); c.font='11px sans-serif'; c.textAlign='center';
  all.forEach(([k,bo],i)=>{ const x=(i%cols)*cell, y=Math.floor(i/cols)*(cell+14); const a=V.mkAnimal(k,0,0); if(bo) a.boss=true; a.face=1; c.save(); c.translate(x+4*S_,y+6*S_); c.scale(S_*(V.MON[k].sc||1),S_*(V.MON[k].sc||1)); try{ V.drawMon(c,a,0,0,0,1); }catch(e){ c.restore(); c.fillStyle='red'; c.fillText('erro '+k,x+cell/2,y+cell/2); return; } c.restore(); c.fillStyle='#fff'; c.fillText((bo?'★':'')+k,x+cell/2,y+cell+10); });
  out.mon=cv.toDataURL();
  // baús: no mapa e na casa
  [cv,c]=mk(4*90,110,'#4f7a35'); c.save(); c.scale(5,5); try{ V.u201.drawObj(0,0,c,1,1,V.O.CHEST); }catch(e){} c.restore(); c.save(); c.translate(100,0); c.scale(5,5); c.fillStyle='#8a6a4a'; c.fillRect(0,0,18,18); try{ V.u201.drawFurn(c,{k:'bau'},1,1,0,false); }catch(e){ console.log(e); } c.restore(); out.bau=cv.toDataURL();
  // construções
  const bk=Object.keys(V.BD); const S2=3; let X=0,Y=0,rowH=0; const W2=1440; const pos=[]; bk.forEach(k=>{ const d=V.BD[k]; const w=(d.w||1)*16*S2+20, h=(d.h||1)*16*S2+170; if(X+w>W2){ X=0; Y+=rowH; rowH=0; } pos.push([k,X,Y]); X+=w; rowH=Math.max(rowH,h); }); Y+=rowH;
  [cv,c]=mk(W2,Y,'#4f7a35'); c.font='12px sans-serif';
  pos.forEach(([k,x,y],i)=>{ const d=V.BD[k]; const bb={id:9000+i,type:k,x:0,y:0,w:d.w||1,h:d.h||1,done:true,prog:1,need:1,lvl:1,amt:2,hist99:[]}; c.save(); c.translate(x+10,y+142); c.scale(S2,S2); try{ V.drawBld(c,bb); }catch(e){ c.restore(); c.fillStyle='red'; c.fillText('erro',x+10,y+30); return; } c.restore(); c.fillStyle='#fff'; c.fillText(k,x+10,y+12); });
  out.bld=cv.toDataURL(); return out; });
 const fs=require('fs'); for(const k in shots) fs.writeFileSync(`/home/claude/work/gal_${k}_${TAG}.png`,Buffer.from(shots[k].split(',')[1],'base64'));
 console.log('erros',errs); await b.close(); srv.kill(); })();
