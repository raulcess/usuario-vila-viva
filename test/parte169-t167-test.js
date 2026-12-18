const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1000,height:700}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')); await sleep(1500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2500);
 const o={};
 o.setup=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),U=V.u167; const st=U.store167(p); p.x=st.x+st.w+8; p.y=st.y; p.fx=p.x; p.fy=p.y; p.moveP=1; p.bag.madeira=(p.bag.madeira|0)+400; return {full:U.bagFull(p),near:U.nearStore(p),st:[st.type,st.x,st.y]}; });
 // tenta colher com mochila cheia (2 vezes)
 for(let k=0;k<2;k++){ await pg.evaluate(()=>window.__vila.u167.full167(window.__vila.S.ents.find(e=>e.id===window.__vila.S.ctrl),'Mochila cheia. Doe no armazém ou guarde num baú.')); await sleep(300); }
 o.toast=await pg.evaluate(()=>document.getElementById('toast').textContent); o.ping=await pg.evaluate(()=>{ const P=window.__vila.PING145; const g=P&&P.get&&P.get('guia150'); return g?[g.n,g.x,g.y]:null; });
 const m0=await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return p.bag.madeira; });
 await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),st=V.u167.store167(p); p.x=st.x+st.w; p.y=st.y; p.fx=p.x; p.fy=p.y; }); await sleep(1600);
 o.after=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); return [p.bag.madeira,document.getElementById('toast').textContent,V.u167.nearStore(p),V.u167.bagFull(p),S.stock.madeira,[p.x,p.y]]; }); await sleep(3000); o.after2=await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return [p.bag.madeira,S.stock.madeira,document.getElementById('toast').textContent]; }); o.m0=m0;
 console.log(JSON.stringify(o),errs); await b.close(); })();
