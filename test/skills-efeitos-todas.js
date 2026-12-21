// Animações e sons próprios das skills: cada família listada tem os 3 efeitos, toca sem erro e desenha quadros
// uso: node tfx.js familia1,familia2,...  (padrão: todas com efeito)
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const FAMS=(process.argv[2]||'').split(',').filter(Boolean);
(async()=>{ const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:900,height:600}})).newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); });
 await pg.goto('file://'+(process.argv[3]||'/home/claude/vila/vila-viva.html')); await sleep(2500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:false,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'})); await sleep(2000);
 const R=await pg.evaluate(async FAMS=>{ const V=window.__vila,U=V.u269,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const ks=Object.keys(U.SKI269); const fams=FAMS.length?FAMS:[...new Set(ks.map(k=>k.split(':')[0]))];
   // som: finge contexto de áudio para contar notas
   const res={}; for(const f of fams) for(const s of [0,1,2]){ const k=f+':'+s; const r={fx:!!U.SKFX[k],snd:!!U.SKSND[k]};
     let n=0; try{ U.sndProbe(k,()=>n++); }catch(e){ r.sndErr=e.message; } r.notas=n;
     const before=U.FX269.length; U.skPlay269(k,p,false); r.tocou=U.FX269.length>before; await new Promise(res=>setTimeout(res,U.SKFX[k]?U.SKFX[k].dur*0.5:400)); res[k]=r; }
   return res; },FAMS);
 await sleep(2500);
 const chk=[]; const ok=(n,v)=>chk.push([n,!!v]);
 for(const k in R){ const r=R[k]; ok(`${k}: animação própria`,r.fx&&r.tocou); ok(`${k}: som próprio (${r.notas} notas)`,r.snd&&r.notas>=2&&!r.sndErr); }
 ok('sem erros na tela',!errs.length); console.log('erros',errs.slice(0,5));
 chk.forEach(c=>console.log((c[1]?'OK ':'FALHOU ')+c[0])); console.log(chk.filter(c=>c[1]).length+'/'+chk.length); await b.close(); })();
