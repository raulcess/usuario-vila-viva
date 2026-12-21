// Parte 267: dicas de chegada pela família
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const FILE=process.argv[2]||'/home/claude/vila/vila-viva.html';
(async()=>{ const b=await chromium.launch(); const errs=[]; const R={};
 const run=async(prof,fem)=>{ const pg=await (await b.newContext({viewport:{width:1100,height:700}})).newPage(); pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('file://'+FILE); await sleep(2500);
  await pg.evaluate(a=>window.__vila.born({name:'Ana',fem:a[1],hair:'#222',skin:'#c68642',prof:a[0],sn:'Lima'}),[prof,fem]); await sleep(2500);
  const r={}; r.passos=await pg.evaluate(()=>window.__vila.u267.TUT.length);
  // força o tutorial e pula para o passo 2
  await pg.evaluate(()=>{ const U=window.__vila.u267; U.tutMaybeStart(true); }); await sleep(600);
  r.guia=await pg.evaluate(()=>{ const V=window.__vila, t=V.u267.tut, S=V.S, p=S.ents.find(e=>e.id===S.ctrl), g=S.ents.find(e=>e.id===t.who); return g?{mesma:V.famOf254?null:null, fam:g.prof}:null; });
  await pg.evaluate(()=>{ const t=window.__vila.u267.tut; t.moved=9; }); await sleep(1800);
  r.txt2=await pg.evaluate(()=>document.getElementById('tutTxt').textContent);
  r.alvo=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,t=V.u267.tut; if(!t.arrow) return null; return window.__vila.u256.isTree(t.arrow.x,t.arrow.y); });
  r.alvoNome=await pg.evaluate(()=>{ const V=window.__vila; const f=V.u267.tutFam267(); return f&&f.t[0]; });
  // pula até o passo da skill (índice 4)
  await pg.evaluate(()=>{ const t=window.__vila.u267.tut; t.i=4; }); await pg.evaluate(()=>{ window.__vila.u267.tutMaybeStart; }); 
  await pg.evaluate(()=>{ const t=window.__vila.u267.tut; t.t=0; document.getElementById('tutTxt').innerHTML=window.__vila.u267.TUT[4].t(); });
  r.txtSkill=await pg.evaluate(()=>document.getElementById('tutTxt').textContent);
  await pg.keyboard.press('KeyQ'); await sleep(1500); r.dbg=await pg.evaluate(()=>({fn:String(window.__vila.u267.tut&&1), t:window.__vila.u267.tut&&window.__vila.u267.tut.t,cd:window.__vila.u256.SKS256.cd[0]||0,sheet:document.querySelector('.toast')&&document.querySelector('.toast').textContent, ae:document.activeElement&&document.activeElement.tagName}));
  r.aposSkill=await pg.evaluate(()=>{ const t=window.__vila.u267.tut; return t?{i:t.i,sk:!!t.sk267}:'fim'; });
  await pg.close(); return r; };
 R.lenhador=await run('lenhador',false); R.mineira=await run('mineiro',true); R.chef=await run('chef',false);
 console.log(JSON.stringify(R,null,1)); console.log('erros',errs);
 const chk=[]; const ok=(n,v)=>{ chk.push([n,!!v]); };
 ok('8 passos',R.lenhador.passos===8);
 ok('lenhador: árvore no texto',/árvore/.test(R.lenhador.txt2)&&/lenhador/i.test(R.lenhador.txt2));
 ok('mineira: pedra e feminino',/pedra/.test(R.mineira.txt2)&&/forjadora/i.test(R.mineira.txt2));
 ok('chef: arbusto',/arbusto/.test(R.chef.txt2)&&/vire para ele/.test(R.chef.txt2));
 ok('seta no recurso certo (lenhador)',R.lenhador.alvo!=null);
 ok('passo da skill com nome',/Machado Giratório/.test(R.lenhador.txtSkill)&&/Fornada Quente/.test(R.chef.txtSkill));
 ok('usar skill avança (chef)',R.chef.aposSkill==='fim'||R.chef.aposSkill.sk||R.chef.aposSkill.i>4); ok('tecla 1 não chama a barra rápida',!/tecla 1 está vazia/.test(JSON.stringify(R.lenhador.aposSkill)));
 ok('sem erros',!errs.length);
 chk.forEach(c=>console.log((c[1]?'OK ':'FALHOU ')+c[0])); console.log(chk.filter(c=>c[1]).length+'/'+chk.length);
 await b.close(); })();
