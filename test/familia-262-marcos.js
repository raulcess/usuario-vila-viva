const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(3000);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'})); await sleep(2000);
 const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const L=t=>S.log.slice(0,10).map(l=>l.txt).find(x=>t.test(x))||null;
   p.sk.lenhador=4*29*29-1; V.u255.gx(p,'lenhador',5); const m30=L(/virou mestra/);
   p.sk.lenhador=4*39*39-1; V.u255.gx(p,'lenhador',5); const m40=L(/vila passa a procurar/);
   const y=S.ents.find(e=>e.id!==p.id&&e.age>=16)||null; if(y){ y.age=15; delete y.mt; delete y.mtd; y.x=p.x+1; y.y=p.y; }
   p.sk.lenhador=4*49*49-1; V.u255.gx(p,'lenhador',5); const m50=L(/topo do ofício/);
   return {m30,m40,m50,tt:(p.tt||[]).map(x=>x.t||x),ap:y?(y.mt&&y.mt.m===p.id):'sem jovem'}; });
 chk(r.m30&&r.m40&&r.m50,'marcos 30, 40 e 50 aparecem no diário',r);
 chk(r.tt.some(t=>/Referência em Lenhador/.test(t))&&r.tt.some(t=>/Lenhadora respeitada/.test(t)),'títulos de referência e respeito',r.tt);
 chk(r.ap===true||r.ap==='sem jovem','nível 50: jovem vira aprendiz',r.ap);
 const f=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.ench={machado_pedra:2}; return V.u254.famFicha254(p); });
 chk(/Ferramenta de ofício: Machado de pedra \+2/.test(f)&&/Títulos: /.test(f),'ficha mostra ferramenta de ofício e títulos',f.match(/Ferramenta[^<]*/)[0]);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
