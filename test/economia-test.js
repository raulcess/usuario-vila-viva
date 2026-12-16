// Parte 126: economia viva — preço cai ao vender muito no dia, sobe quando falta na vila.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1'));
 await pg.goto(process.env.URL||'file:///home/claude/vila/vila-viva.html'); await sleep(1500); await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(800);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,E=V.e126, p=S.ents.find(e=>e.id===S.ctrl);
  const k=Object.keys(S.stock).find(x=>['trigo','cenoura','milho','abobora','batata'].includes(x))||'trigo';
  p.sold={d:S.day,m:0}; S.stock[k]=0; const pFalta=E.price126(p,k); S.stock[k]=99999; const pSobra=E.price126(p,k); S.stock[k]=Math.round(.5*99999); 
  const stockCap=S.stock[k]; S.stock[k]=0; p.bag[k]=40; p.bag.moedas=0; const p0=E.price126(p,k); const est=E.est126(p,k); E.sell126(p,k,10); const p10=E.price126(p,k); const got=p.bag.moedas; E.sell126(p,k,30); const p40=E.price126(p,k), all=p.bag.moedas;
  const mBuy=V.MARKET?null:null; let tr=null; try{ const mk=(window.__vila.MARKET||[]); }catch(e){}
  S.stock.madeira=0; const tf=E.trade126({id:'x',give:{madeira:10},cost:{moedas:6}}).cost.moedas; S.stock.madeira=1e6; const ts=E.trade126({id:'x',give:{madeira:10},cost:{moedas:6}}).cost.moedas; const sv=E.trade126({id:'y',give:{moedas:3},cost:{madeira:10}}).give.moedas;
  return {est,all,k,pFalta,pSobra,p0,p10,p40,got,sold:p.sold.u&&p.sold.u[k],tf,ts,sv}; });
 console.log(JSON.stringify(r),errs);
 const ok=r.pFalta>r.pSobra&&r.p10<r.p0&&r.p40<=r.p10&&r.p40>=Math.floor(r.p0*.5*.8)&&r.got>0&&Math.abs(r.est-r.all)<=1&&r.tf>r.ts&&r.sv<3&&!errs.length;
 console.log(ok?'OK economia':'FALHOU economia'); await b.close(); })();
