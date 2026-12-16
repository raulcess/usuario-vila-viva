// Parte 107 sozinho: o prefeito NPC vota conforme a amizade; recusa sem amizade, aprova com afinidade 15+.
const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>localStorage.setItem('vila-viva-tut','1')); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(1500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',sn:'Reis',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador'})); await sleep(1500);
 const r=await pg.evaluate(async()=>{ const V=window.__vila,S=V.S,C=V.c107,p=S.ents.find(e=>e.id===S.ctrl),sl=ms=>new Promise(r=>setTimeout(r,ms)); const out={};
  let m=S.ents.find(e=>e.id===S.mayor); if(!m||m.id===p.id){ m=S.ents.find(e=>e.id!==p.id&&e.age>=20); S.mayor=m.id; } (m.rel||(m.rel={}))[p.id]=0;
  const pol=Object.keys({expansao:1,fartura:1,defesa:1,festa:1,comercio:1}).find(k=>k!==S.policy); const before=S.policy;
  out.a=C.consAsk107(p,'pol',pol); await sl(1600); out.rec=(S.consH107||[]).slice(-1)[0]; out.polIgual=S.policy===before;
  out.cd=C.consAsk107(p,'pol',pol); S.consCd107={}; m.rel[p.id]=20; C.consAsk107(p,'pol',pol); await sl(1600); out.apr=(S.consH107||[]).slice(-1)[0]; out.polNova=S.policy===pol;
  V.p106.openSheet('vila','conselho'); out.html=/Decisões recentes/.test(document.getElementById('sheetBody').innerText)&&/também vota/.test(document.getElementById('sheetBody').innerText);
  V.p106.openSheet('vila','sala'); out.sala=/Só você por enquanto/.test(document.getElementById('sheetBody').innerText)&&/Ponto de volta/.test(document.getElementById('sheetBody').innerText);
  return out; });
 console.log(JSON.stringify(r)); console.log('erros',errs);
 const ok=r.a&&r.rec&&!r.rec.ok&&r.rec.mv===0&&r.polIgual&&r.cd===false&&r.apr&&r.apr.ok&&r.apr.mv===1&&r.polNova&&r.html&&r.sala&&!errs.length;
 console.log(ok?'OK conselho solo':'FALHOU conselho solo'); await b.close(); })();
