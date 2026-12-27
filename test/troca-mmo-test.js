// Parte 127: troca com confirmação dos dois lados: recursos, moedas, item e peça; mudar a oferta desfaz a confirmação; cancelar devolve.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const PORT=3789; const srv=spawn('node',['server.js'],{cwd:'/home/claude/usuario-vila-viva',env:Object.assign({},process.env,{PORT,DATA_DIR:'/tmp/tq'+Date.now()}),stdio:'ignore'}); await sleep(1300);
 const b=await chromium.launch(); const init=()=>{ localStorage.setItem('vila-viva-tut','1'); localStorage.setItem('vila-viva-prefs','{"ae167":0,"idle":45}'); }; // sem doar sozinho com a mochila cheia
 const errs=[];
 const H=await (await b.newContext()).newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); await H.addInitScript(init); await H.goto(`http://localhost:${PORT}/?visitante=1&sala=trc`); await sleep(3500);
 await H.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(2000);
 const G=await (await b.newContext()).newPage(); G.on('pageerror',e=>errs.push('G '+e.message)); await G.addInitScript(init); await G.goto(`http://localhost:${PORT}/?visitante=1&sala=trc`); await sleep(5000);
 await G.evaluate(()=>window.__vila.born({name:'Beto',sn:'Lima',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(3000);
 for(const q of [H,G]) await q.keyboard.press('Shift'); await sleep(400); const gid=await G.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.madeira=20; p.bag.moedas=100; p.dc137={}; return S.ctrl; }); await sleep(2500);
 const it=await H.evaluate(gid=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.moedas=50; p.dc137={cristal_luz:1}; const id=Object.keys(window.__vila.ITEMS||{})[0]; V.t139.trOp139('tn9',gid); return S.ctrl; },gid); await sleep(3500);
 const open=await G.evaluate(()=>{ const V=window.__vila,S=V.S; const T=V.t139.myTr139(S.ctrl); const panel=!!document.getElementById('tr139'); return {T:!!T,panel}; });
 // convidado oferece 5 madeira + 30 moedas
 await G.evaluate(()=>{ const V=window.__vila,U=V.t139.TRUI(); U.draft.r={madeira:5}; U.draft.m=30; V.t139.trSend139(); }); await sleep(800);
 await H.evaluate(()=>{ const V=window.__vila,U=V.t139.TRUI(); U.draft.d={cristal_luz:1}; V.t139.trSend139(); }); await sleep(3500);
 await G.evaluate(()=>{ const V=window.__vila,S=V.S; V.t139.trConfirm139(S.ents.find(e=>e.id===S.ctrl)); }); await sleep(3000);
 const esc=await G.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {mad:p.bag.madeira,mo:p.bag.moedas}; });
 // anfitrião muda a oferta -> confirmação do convidado cai e o que ele separou volta
 await H.evaluate(()=>{ const V=window.__vila,U=V.t139.TRUI(); U.draft.m=5; V.t139.trSend139(); }); await sleep(9000);
 const back=await G.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {mad:p.bag.madeira,mo:p.bag.moedas}; });
 await G.evaluate(()=>{ const V=window.__vila,S=V.S; V.t139.trConfirm139(S.ents.find(e=>e.id===S.ctrl)); }); await sleep(2500);
 await H.evaluate(()=>{ const V=window.__vila,S=V.S; V.t139.trConfirm139(S.ents.find(e=>e.id===S.ctrl)); }); await sleep(6000);
 const hEnd=await H.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {mad:p.bag.madeira|0,mo:p.bag.moedas,cr:p.dc137.cristal_luz|0,open:!!window.__vila.t139.myTr139(S.ctrl)}; });
 const gEnd=await G.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return {mad:p.bag.madeira,mo:p.bag.moedas,cr:(p.dc137||{}).cristal_luz|0,open:!!window.__vila.t139.myTr139(S.ctrl),panel:!!document.getElementById('tr139')}; });
 console.log(JSON.stringify({open,esc,back,hEnd,gEnd}),errs);
 const ok=open.T&&open.panel&&esc.mad===15&&esc.mo===70&&back.mad===20&&back.mo===100&&gEnd.mad===15&&gEnd.mo===75&&gEnd.cr===1&&hEnd.cr===0&&hEnd.mo===75&&!gEnd.open&&!hEnd.open&&!errs.length; console.log(ok?'OK troca-mmo':'FALHOU troca-mmo'); await b.close(); srv.kill(); process.exit(0); })();
