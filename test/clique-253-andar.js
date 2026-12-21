const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(3000);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'pescador'})); await sleep(1500); await pg.keyboard.press('Shift'); await sleep(300);
 // acha um chão livre a 4 casas, devolve posição de tela
 const spot=async(dmin)=>pg.evaluate((dmin)=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); const W=V.u253; for(let r=dmin;r<dmin+6;r++) for(const [dx,dy] of [[r,0],[-r,0],[0,r],[0,-r],[r,r],[-r,-r]]){ const x=p.x+dx,y=p.y+dy; if(!V.inb||true){ try{ if(V.u250&&V.hover46&&!V.hover46(x,y)&&V.walk(x,y)){ const cv=document.getElementById('world').getBoundingClientRect(); const [sx,sy]=V.screenOf46(x,y); return {x,y,sx:cv.left+sx,sy:cv.top+sy}; } }catch(e){ return {err:e.message}; } } } return null; },dmin);
 const pos=()=>pg.evaluate(()=>{ const S=window.__vila.S,p=S.ents.find(e=>e.id===S.ctrl); return [p.x,p.y]; });
 // 1) trabalhando (pescando/coletando) e clica no chão
 let t=await spot(4); await pg.evaluate(()=>window.__vila.u253.setWork({kind:'work',t:0,dur:99})); let p0=await pos();
 await pg.mouse.move(t.sx,t.sy); await pg.mouse.down(); await pg.mouse.up(); await sleep(2500); let p1=await pos(); const w=await pg.evaluate(()=>window.__vila.u253.getWork());
 chk(!w&&(p1[0]!==p0[0]||p1[1]!==p0[1]),'clique no chão durante trabalho cancela e anda',{t,p0,p1,w});
 // 2) clique com a mão tremida (9 px)
 t=await spot(4); p0=await pos(); await pg.mouse.move(t.sx,t.sy); await pg.mouse.down(); await pg.mouse.move(t.sx+7,t.sy+5); await pg.mouse.up(); await sleep(2500); p1=await pos();
 chk(p1[0]!==p0[0]||p1[1]!==p0[1],'clique com 9 px de tremida ainda anda',{p0,p1});
 // 3) clique num chão onde não dá pra pisar (sem alvo): vai ao ponto mais perto ou avisa
 const nw=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); for(let r=3;r<14;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=p.x+dx,y=p.y+dy; if(x<0||y<0||x>=V.W||y>=V.W||!S.explored[y*V.W+x]) continue; if(!V.walk(x,y)&&!V.hover46(x,y)) return [x,y]; } return null; });
 if(nw){ p0=await pos(); const before=await pg.evaluate(()=>document.querySelectorAll('.toast, #toast').length); await pg.evaluate(([x,y])=>window.__vila.click46(x,y),nw); await sleep(300); const cw=await pg.evaluate(()=>!!window.__vila.u253.cw()); const tt=await pg.evaluate(()=>{ const e=document.getElementById('toast'); return e?e.textContent:''; });
   chk(cw||/Não dá|ponto mais perto/.test(tt),'clique em chão bloqueado: vai ao ponto mais perto ou avisa',{nw,cw,tt}); }
 else chk(true,'(sem chão bloqueado por perto para testar)');
 // 4) bicho parado no caminho: desvia
 await sleep(1500); const r4=await pg.evaluate(async()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); let x=p.x,y=p.y,path=null,gx,gy; for(let k=4;k<12&&!path;k++){ gx=p.x+k; gy=p.y; if(V.walk(gx,gy)&&!V.hover46(gx,gy)){ V.click46(gx,gy); const c=V.u253.cw(); if(c&&c.path&&c.path.length>2) path=c.path.slice(); } }
   if(!path) return {skip:1}; const [bx,by]=path[1]; const a=V.u244.mk('ovelha',bx,by); a.hx=bx; a.hy=by; a.frozen253=1; const keep=setInterval(()=>{ a.x=bx; a.y=by; a.fx=bx; a.fy=by; a.path=[]; },50);
   await new Promise(r=>setTimeout(r,6000)); clearInterval(keep); return {goal:[gx,gy],at:[p.x,p.y],sheep:[bx,by]}; });
 chk(r4.skip||(r4.at[0]===r4.goal[0]&&r4.at[1]===r4.goal[1]),'bicho parado no caminho: desvia e chega',r4);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
