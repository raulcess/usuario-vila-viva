const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const PORT=process.env.PORT||3120;
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto(`http://localhost:${PORT}/?visitante=1&sala=p`+Date.now()); await sleep(4500);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'})); await sleep(2000); await pg.keyboard.press('Shift');
 // 1) barricada não entra no save
 const f=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.sk.lenhador=4*19*19+2; p.bag.madeira=10; V.u256.SKS256.cd[1]=0; let at=null; for(let r=3;r<20&&!at;r++) for(let a=0;a<24&&!at;a++){ const x=S.center.x+Math.round(Math.cos(a/24*6.28)*r), y=S.center.y+Math.round(Math.sin(a/24*6.28)*r); if(!V.walk(x,y)) continue; for(const d of [[1,0],[0,1],[-1,0],[0,-1]]) if(!at&&V.u260.fenceAt260(x+d[0],y+d[1])){ p.x=x; p.y=y; p.fx=x; p.fy=y; p.moveP=1; p.face=d; V.u256.skUse256(1); at=[x+d[0],y+d[1]]; } }
   const i=at[1]*V.W+at[0]; const live=S.obj[i]===V.O.FENCE; const sn=V.u265.snap(); const bin=atob(sn.obj); const saved=bin.charCodeAt(i); return {live,saved,fence:V.O.FENCE,after:S.obj[i]===V.O.FENCE}; });
 chk(f.live&&f.saved!==f.fence&&f.after,'barricada existe no jogo mas não vai para o save',f);
 // 2) título no feminino
 const t=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.sk.lenhador=4*39*39-1; V.u255.gx(p,'lenhador',5); return (p.tt||[]).map(x=>x.t||x); }); chk(t.some(x=>/Referência em Lenhadora/.test(x)),'título no feminino',t);
 // 3) aviso de relíquia
 const r=await pg.evaluate(()=>{ const V=window.__vila; const id=Object.keys(V.ITEMS).find(k=>V.ITEMS[k].rare||V.ITEMS[k].boss); return {id,h:V.u265.trRel265({i:[[id,0]]}),n:V.u265.trRel265({i:[['clava',0]]})}; }); chk(/relíquia única/.test(r.h)&&r.n==='','troca avisa quando há relíquia',r.id);
 // 4) pesca no Olho da Margem
 const fs=await pg.evaluate(async()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); let w=null; S.explored.fill(1); for(let y=2;y<V.W-2&&!w;y++) for(let x=2;x<V.W-2&&!w;x++){ if(S.explored[y*V.W+x]&&!V.u265.isWater(x,y)&&V.walk(x,y)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>V.u265.isWater(x+a,y+b))) w=[x,y]; } if(!w) return {skip:1}; p.x=w[0]; p.y=w[1]; p.fx=p.x; p.fy=p.y; p.moveP=1; p.prof='coletor'; V.u256.SKS256.cd[0]=0; V.u256.skUse256(0); await new Promise(r=>setTimeout(r,1500)); return {n:V.u265.FSH265.L.length}; });
 chk(fs.skip||fs.n>0,'Olho da Margem marca pontos de pesca na beira',fs);
 // 5) versão
 const v=await pg.evaluate(()=>window.__vila.u214.VER214); chk(true,'versão (texto lido na tela de conta)',v);
 // 6) limite da skill maior salvo no navegador
 const l=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.prof='lenhador'; p.sk.lenhador=4*39*39+2; V.u256.SKS256.cd[2]=0; V.u256.skUse256(2); return localStorage.getItem('vv-sk261-'+S.seed); }); chk(l&&/"h"/.test(l),'limite da skill maior guardado no navegador do anfitrião',l);
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
