const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:760}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(2500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(1500);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,P=V.u231.PREQ231; let total=0,of=0,okRes=0,bad=[]; for(let i=0;i<120;i++){ S.reqs=[]; if(!V.u231.reqGen()) continue; const q=S.reqs[S.reqs.length-1]; if(q.k!=='traz') continue; total++; if(q.of){ of++; const e=S.ents.find(x=>x.id===q.eid); if(P[e.prof]&&P[e.prof][0]===q.res) okRes++; else bad.push(e.prof+':'+q.res); if(!(q.n>0&&q.m>0&&typeof q.why==='string')) bad.push('formato'); } } return {total,of,okRes,bad:bad.slice(0,5),ex:S.reqs[0]}; });
 chk(r.of>=Math.round(r.total*.3),'boa parte dos pedidos vem do ofício da pessoa',r); chk(r.okRes===r.of&&!r.bad.length,'recurso combina com a profissão e formato igual ao de sempre',r);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
