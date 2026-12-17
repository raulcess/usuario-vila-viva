const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1100,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+require('path').resolve(__dirname,'../public/vila-viva.html')+''); await pg.waitForTimeout(2500);
 const r=await pg.evaluate(async()=>{ const U=window.__vila.u158b, p=U.me(), S=U.S(), out={};
  const house=U.blds().find(x=>x.type==='casa')||{id:999,type:'casa'};
  const fake={id:4242,type:'casa',own:p.id+1000,ownN:'Ana',store:{madeira:5}};
  out.lockedNoPw=/Só o dono abre/.test(U.st(fake,p,'bau'));
  fake.bpw=U.bauH158(fake,'abc'); out.lockedPw=/bauPw158/.test(U.st(fake,p,'bau'));
  U.open('st:bau',fake); await new Promise(r=>setTimeout(r,200));
  const inp=document.getElementById('bauPw158'); inp.value='xyz'; document.querySelector('[data-bau158="try"]').click(); await new Promise(r=>setTimeout(r,100));
  out.wrongStill=!!document.getElementById('bauPw158')&&!U.bauOk158(fake,p);
  document.getElementById('bauPw158').value='ABC '; document.querySelector('[data-bau158="try"]').click(); await new Promise(r=>setTimeout(r,150));
  out.opened=U.bauOk158(fake,p)&&/No baú/.test(document.body.innerText);
  fake.bpw=U.bauH158(fake,'nova'); out.reLock=!U.bauOk158(fake,p);
  const mine={id:4343,type:'casa',own:p.id,ownN:p.name,store:{}}; out.ownerPanel=/Pôr senha/.test(U.st(mine,p,'bau'));
  U.open('st:bau',mine); await new Promise(r=>setTimeout(r,200)); document.getElementById('bauPw158').value='segredo'; document.querySelector('[data-bau158="set"]').click(); await new Promise(r=>setTimeout(r,100));
  out.ownerSet=!!mine.bpw&&/Trancado com senha/.test(document.body.innerText)&&U.bauOk158(mine,p);
  // eventos: 200 dias simulados
  let n=0, gaps=[], last=0; for(let d=1;d<=200;d++){ S.day=d; S.t=d-1+0.01; S.fest=null; S.wedding=null; S.drag=null; const prevL=S.ev145&&S.ev145.l||0; S.ev145={d:d-1,k:null,l:prevL}; const e=window.__vila.u158b.roll2?null:null; }
  return out; });
 console.log(JSON.stringify(r), errs); await b.close(); })();
