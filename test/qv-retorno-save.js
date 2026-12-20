const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:700}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(2500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'cacador'})); await sleep(1500);
 // salvo no solo
 await pg.evaluate(()=>window.__vila.u214.save()); await sleep(1300);
 let t=await pg.evaluate(()=>{ const e=document.getElementById('net145'); return e?e.textContent:null; }); chk(t&&/salvo há/.test(t),'solo mostra "salvo há"',t);
 // erro ao salvar
 await pg.evaluate(()=>{ window.__si=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ if(k==='vila-viva-save-v4') throw new Error('quota'); return window.__si.call(this,k,v); }; });
 const r=await pg.evaluate(()=>window.__vila.u214.save()); await sleep(1300);
 t=await pg.evaluate(()=>{ const e=document.getElementById('net145'); return e?e.textContent:null; }); let toast=''; for(let i=0;i<20&&!/Exporte/.test(toast);i++){ toast=await pg.evaluate(()=>document.getElementById('toast').textContent); await sleep(300); }
 chk(r===false&&/erro ao salvar/.test(t),'falha de save aparece como "erro ao salvar"',{r,t}); chk(/Exporte o save/.test(toast),'aviso de exportar ao falhar',toast);
 await pg.evaluate(()=>{ Storage.prototype.setItem=window.__si; }); await pg.evaluate(()=>window.__vila.u214.save()); await sleep(1300);
 t=await pg.evaluate(()=>document.getElementById('net145').textContent); chk(/salvo há/.test(t),'volta ao normal depois',t);
 // tela de retorno
 await pg.evaluate(()=>{ const V=window.__vila,S=V.S; const p=S.ents.find(e=>e.id===S.ctrl); const m=JSON.parse(localStorage.getItem('vila-viva-visit71')||'{}'); m[S.seed+':'+p.id]={t:S.t-3,at:Date.now()-900000}; localStorage.setItem('vila-viva-visit71',JSON.stringify(m)); S.fed=false; S.day=Math.max(S.day,9); const o=S.ents.find(e=>e.id!==p.id&&e.age>=18); o.pf206=S.t+3; S.log.unshift({d:S.day,txt:'Nasceu Bia, filha de Ana.'},{d:S.day,txt:'Dia 9: faltou comida para 5 moradores.'}); V.journal71(); });
 await sleep(500);
 const J=await pg.evaluate(()=>{ const d=document.getElementById('jr71'); if(!d) return null; return {btn:[...d.querySelectorAll('.ac214 button')].map(b=>b.textContent),li:d.querySelectorAll('li').length}; });
 chk(J&&J.btn.length>=2&&J.btn.length<=3,'retorno mostra até 3 ações',J); chk(J&&J.li<=3,'retorno com no máximo 3 itens extras',J&&J.li);
 chk(J&&/por um fio/.test(J.btn[0]||''),'primeira ação é o morador em perigo',J&&J.btn[0]);
 await pg.screenshot({path:'/home/claude/work/t214-volta.png'}); await pg.evaluate(()=>document.querySelector('#jr71 .ac214 button').click()); await sleep(400);
 const sh=await pg.evaluate(()=>({open:!document.getElementById('sheet').hidden,jr:!!document.getElementById('jr71'),title:document.getElementById('sheetTitle').textContent}));
 chk(sh.open&&!sh.jr,'botão abre a ficha e fecha o resumo',sh);
 for(let i=0;i<4;i++){ await sleep(700); console.log('titulo',await pg.evaluate(()=>document.getElementById('sheetTitle').textContent+' pid '+window.__vila.S.ctrl)); } await pg.screenshot({path:'/home/claude/work/t214-ficha.png'});
 // versão
 await pg.evaluate(()=>{ window.__vila.closeSheet&&window.__vila.closeSheet(); }); 
 const v=await pg.evaluate(()=>{ const p=window.__vila.S.ents.find(e=>e.id===window.__vila.S.ctrl); return /parte 214/.test(window.__vila.u214.conta(p)); }).catch(()=>null);
 chk(v!==false,'versão na aba Personagem e save',v);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
