// Partes 273–276: skills em cavernas e ilhas, 22 caminhos, save e textos de tecla
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const FILE=process.argv[2]||'/home/claude/vila/vila-viva.html';
const FAMS=[['lenhador','lenhador'],['construtor','construtor'],['forjador','mineiro'],['cacador','cacador'],['guardiao','coletor'],['curandeiro','curandeiro'],['cozinheiro','chef'],['contador','professor'],['fazendeiro','fazendeiro'],['desbravador','explorador'],['sentinela','guarda']];
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1000,height:680}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{ if(m.type()==='error') errs.push('c:'+m.text().slice(0,120)); });
 await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1')); await pg.goto('file://'+FILE); await sleep(2500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'})); await sleep(2000);
 const chk=[]; const ok=(n,v,x)=>{ chk.push(!!v); console.log((v?'OK ':'FALHOU ')+n+(x&&!v?' '+JSON.stringify(x):'')); };
 const R=await pg.evaluate(async FAMS=>{ const V=window.__vila,S=V.S,U=V.u274,p=S.ents.find(e=>e.id===S.ctrl),out={}; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  FAMS.forEach(f=>{}); const all=['lenhador','carpinteiro','construtor','pedreiro','oleiro','mineiro','ferreiro','cacador','curtidor','coletor','pescador','curandeiro','chef','padeiro','professor','bardo','fazendeiro','explorador','guarda']; 
  // nível baixo: sem caminho
  out.lvlBaixo=U.camSet274(p,1); all.forEach(s=>p.sk[s]=4*50*50);
  let cave=null; for(let i=0;i<S.obj.length;i++) if(S.obj[i]===23){ cave=[i%112,(i/112)|0]; break; } out.cave=cave; const ox=p.x,oy=p.y;
  V.dgEnter(p,cave[0],cave[1]); out.dg=!!V.DG;
  for(const [k,prof] of FAMS){ p.prof=prof; for(const path of [1,2]){ // troca de caminho só fora
     const D0=V.DG; p.cam274={c:{[k]:path},n:0}; for(const slot of [0,1,2]){ const D=V.DG; if(!D){ V.dgEnter(p,cave[0],cave[1]); }
       const DD=V.DG; DD.mon.length=0; DD.face=[1,0]; for(let j=0;j<4;j++){ const c=[[1,0],[0,1],[-1,0],[0,-1]][j]; const x=DD.px+c[0], y=DD.py+c[1]; if(j===0){ DD.t[y*DD.w+x]=1; DD.obj.delete(y*DD.w+x); DD.t[y*DD.w+x+1]=1; DD.obj.delete(y*DD.w+x+1); } }
       const mk=(x,y,id)=>({id,kind:'esqueleto',x,y,fx:x,fy:y,moveP:1,speed:.4,face:1,hp:200,max:200,dmg:0,cd:9,bite:9,angry:0}); const wall=(slot===1&&(k==='lenhador'||k==='construtor')); DD.mon.push(mk(DD.px+(wall?2:1),DD.py,1)); DD.mon.push(mk(DD.px+2,DD.py+(wall?1:0),2));
       DD.obj.forEach((o,i)=>{ if(o.k==='bar') DD.obj.delete(i); }); if(k==='guardiao'&&slot===1){ DD.mon.length=0; DD.obj.set(DD.py*DD.w+DD.px+1,{k:'mush'}); }
       p.hp=2; p.bag={madeira:20,pedra:20,tabuas:5,pao:12,frutas:10,moedas:500}; p.ench={}; if(k==='guardiao') p.bag={}; V.u273.SKS.cd={}; V.u273.SKS.prot={}; V.u273.BF273.until=0; V.u273.BF273.m=1;
       const hp0=DD.mon.map(m=>m.hp); let r; try{ r=V.u268.skUse(slot); }catch(e){ r='ERR '+e.message; }
       out[k+path+slot]={r,xy:p.x===ox&&p.y===oy,hp:+(p.hp==null?99:p.hp).toFixed(2),dm:DD.mon.reduce((a,m,i)=>a+(hp0[i]-m.hp),0),st:DD.mon.filter(m=>m.st273).length,pr:!!V.u273.SKS.prot[p.id],bf:V.u273.BF273.m,cd:Math.round((V.u273.SKS.cd[slot]-performance.now())/1000),bar:[...DD.obj.values()].filter(o=>o.k==='bar').length}; await wait(20); } } }
  await wait(500); V.dgExit(); return out; },FAMS);
 ok('nível baixo não escolhe caminho',R.lvlBaixo===false); ok('entrou na caverna',R.dg);
 const bad=[]; let n=0; for(const [k] of FAMS) for(const pa of [1,2]) for(const s of [0,1,2]){ const r=R[k+pa+s]; n++; if(r.r!==true||!r.xy) bad.push([k,pa,s,r]); } ok(`66 usos na caverna (11 famílias × 2 caminhos × 3 skills)`,!bad.length&&n===66,bad.slice(0,6));
 const dif=FAMS.filter(([k])=>[0,1,2].every(s=>JSON.stringify(R[k+1+s])===JSON.stringify(R[k+2+s]))).map(x=>x[0]); ok('os 2 caminhos dão resultado diferente nas 11 famílias',!dif.length,dif);
 ok('Derrubador fere em área',R.lenhador10.dm>R.lenhador20.dm,[R.lenhador10,R.lenhador20]); ok('Protetor: barricada larga',R.lenhador21.bar>R.lenhador11.bar,[R.lenhador11,R.lenhador21]); ok('Protetor protege',R.lenhador20.pr&&!R.lenhador10.pr); ok('Médico cura mais que Herbalista',R.curandeiro10.hp>=R.curandeiro20.hp,[R.curandeiro10,R.curandeiro20]);
 // escolha, custo e save no mapa
 const W=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,U=V.u274,p=S.ents.find(e=>e.id===S.ctrl); p.prof='lenhador'; p.cam274=null; p.bag={moedas:100}; const a=U.camSet274(p,1), m1=p.bag.moedas, b=U.camSet274(p,2), m2=p.bag.moedas, c=U.camSet274(p,1), m3=p.bag.moedas, d=U.camSet274(p,2); const sn=V.u265.snap().ents.find(e=>e.id===p.id).cam274; return {a,b,c,d,m1,m2,m3,sn,html:U.camHTML274(p).includes('Derrubador'),cd:U.skCd(p,0,18000)}; });
 ok('escolhe, 1ª troca grátis, depois 80 moedas, sem dinheiro não troca',W.a&&W.b&&W.c&&!W.d&&W.m1===100&&W.m2===100&&W.m3===20,W); ok('caminho entra no save',W.sn&&W.sn.c.lenhador===1,W.sn); ok('caminho muda a recarga',W.cd<18000);
 await pg.evaluate(()=>{ const V=window.__vila; V.openSheet?V.openSheet('perso','prof'):0; }); await sleep(500); await pg.screenshot({path:'/home/claude/work/big/cam.png'});
 const w2=await pg.evaluate(async FAMS=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),U=V.u274; const o=[]; if(V.closeSheet) V.closeSheet(); for(const [k,prof] of FAMS) for(const v of [1,2]){ p.prof=prof; p.cam274={c:{[k]:v},n:0}; for(const s of [0,1,2]) try{ U.camAfter274(p,s); }catch(e){ o.push([k,v,s,e.message]); } } return o; },FAMS); ok('caminhos rodam no mapa sem erro',!w2.length,w2);
 await sleep(1500); ok('sem erros na página',!errs.length,errs.slice(0,4)); console.log(chk.filter(Boolean).length+'/'+chk.length); await b.close(); })();
