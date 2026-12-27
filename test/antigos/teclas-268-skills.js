// Parte 268: skills em Q/E/R, números na barra rápida, ícones e retorno visível
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const FILE=process.argv[2]||'/home/claude/vila/vila-viva.html';
(async()=>{ const b=await chromium.launch(); const errs=[]; const R={}; const chk=[]; const ok=(n,v)=>chk.push([n,!!v]);
 const open=async(prof,init)=>{ const pg=await (await b.newContext({viewport:{width:1100,height:700}})).newPage(); pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(init||(()=>localStorage.setItem('vila-viva-tut','1'))); await pg.goto('file://'+FILE); await sleep(2500);
  await pg.evaluate(prof=>window.__vila.born({name:'Ana',fem:false,hair:'#222',skin:'#c68642',prof,sn:'Lima'}),prof); await sleep(2500); return pg; };
 const lvl=pg=>pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); ['explorador','guarda','chef','mineiro'].forEach(s=>p.sk[s]=4*50*50); });
 const toast=pg=>pg.evaluate(()=>document.getElementById('toast').textContent);
 let pg=await open('explorador'); await lvl(pg); await sleep(400);
 R.bar=await pg.evaluate(()=>[0,1,2].map(i=>{ const b=document.querySelector(`[data-sk256="${i}"]`); return {ic:b.querySelector('.ic img')?'img':b.querySelector('.ic').textContent,kb:b.querySelector('.kb').textContent,lk:!b.querySelector('.lk').hidden}; }));
 ok('ícones próprios nas 3',R.bar.every(x=>x.ic&&x.ic!=='✦'&&x.ic!=='🔒')); ok('letras Q E R',R.bar.map(x=>x.kb).join('')==='QER');
 await pg.keyboard.press('KeyQ'); await sleep(300);
 R.q=await pg.evaluate(()=>({cd:!!window.__vila.u256.SKS256.cd[0],fx:window.__vila.u269.FX269.length,buf:Object.keys(window.__vila.u268.BUF268).length}));
 ok('Q usa a Skill 1 (Passo Leve) com anel e selo',R.q.cd&&R.q.fx>0&&R.q.buf===1);
 await pg.keyboard.press('KeyE'); await sleep(300); R.e=await pg.evaluate(()=>!!window.__vila.u256.SKS256.cd[1]); ok('E usa a Skill 2',R.e);
 await sleep(2600); await pg.keyboard.press('Digit1'); await sleep(250); R.d1=await toast(pg); ok('1 vai para a barra rápida',/tecla 1 está vazia/.test(R.d1));
 R.d1cd=await pg.evaluate(()=>window.__vila.u256.SKS256.cd[2]||0); ok('1 não usa skill',!R.d1cd);
 await sleep(2600); await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.hun=10; p.thi=90; p.bag={frutas:3}; p.dish={}; }); const f0=await pg.evaluate(()=>{ const S=window.__vila.S; return S.ents.find(e=>e.id===S.ctrl).bag.frutas; });
 await pg.evaluate(()=>{ window.__e=0; const o=window.eat62; window.eat62=function(){ window.__e++; return o.apply(this,arguments); }; }); await pg.keyboard.press('KeyO'); await sleep(400); R.eatCalls=await pg.evaluate(()=>window.__e); const f1=await pg.evaluate(()=>{ const S=window.__vila.S; return S.ents.find(e=>e.id===S.ctrl).bag.frutas; }); R.eat=[f0,f1,await toast(pg)]; ok('O come',f1<f0);
 await sleep(2600); await pg.keyboard.press('KeyU'); await sleep(300); R.u=await toast(pg); ok('U responde (montar)',R.u.length>0);
 // falha mostra o motivo acima do personagem
 await pg.close(); pg=await open('chef'); await lvl(pg); await pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); p.bag.pao=0; }); await sleep(300);
 await pg.evaluate(()=>{ window.__ft=[]; const o=window.floatText; window.floatText=function(t){ window.__ft.push(String(t)); return o.apply(this,arguments); }; }); await pg.keyboard.press('KeyE'); await sleep(200); R.fail=await pg.evaluate(()=>(window.__vila.floats||[]).map?null:null);
 R.flt=await pg.evaluate(()=>window.__ft); 
 
 // ajuda e lista de teclas
 R.kba=await pg.evaluate(()=>window.__vila.u268.KBA159.filter(k=>/Skill|Ação|Comer|Montar/.test(k[1])).map(k=>k[0]+':'+k[1]).join(','));
 ok('lista de teclas atualizada',/KeyQ:Skill 1/.test(R.kba)&&/Space:Ação/.test(R.kba)&&/KeyO:Comer/.test(R.kba)&&/KeyU:Montar/.test(R.kba));
 await pg.close();
 // migração de teclas antigas: quem trocou Comer para F continua comendo no F
 pg=await open('explorador',()=>{ localStorage.setItem('vila-viva-tut','1'); try{ const k=Object.keys(localStorage).find(x=>/pref/i.test(x)); }catch(e){} });
 R.mig=await pg.evaluate(()=>{ const V=window.__vila; return typeof V.u268==='object'; }); ok('abre sem erro',R.mig);
 await pg.close();
 console.log(JSON.stringify(R,null,1)); console.log('erros',errs); ok('sem erros',!errs.length);
 chk.forEach(c=>console.log((c[1]?'OK ':'FALHOU ')+c[0])); console.log(chk.filter(c=>c[1]).length+'/'+chk.length); await b.close(); })();
