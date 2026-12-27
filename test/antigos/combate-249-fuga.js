const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1000,height:700}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(3000);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'guarda'})); await sleep(1500); await pg.keyboard.press('Shift');
 const id=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); S.animals=S.animals.filter(a=>!V.u241.M()[a.kind]); const c=S.center; p.x=c.x+12; p.y=c.y; p.fx=p.x; p.fy=p.y; p.moveP=1; p.hp=99; const a=V.u244.mk('urso',p.x+3,p.y); a.hx=a.x; a.hy=a.y; a.angry=6; window.__a=a; return a.id; });
 // foge: a cada 250 ms mantém o jogador 3 casas à frente do urso (simula correr sem ser pego)
 let calm=false, t0=Date.now(), log=[];
 for(let i=0;i<120;i++){ await sleep(100); const r=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),a=window.__a; p.hp=V.hpMax(p); const d0=Math.abs(p.x-a.x)+Math.abs(p.y-a.y);
   if(d0<2){ const dirs=[[Math.sign(p.x-a.x)||1,0],[0,Math.sign(p.y-a.y)||1],[-(Math.sign(p.x-a.x)||1),0],[0,-(Math.sign(p.y-a.y)||1)]]; for(const [dx,dy] of dirs){ const nx=a.x+dx*2, ny=a.y+dy*2; if(V.u249.walk(nx,ny)&&Math.hypot(nx-S.center.x,ny-S.center.y)>9){ p.x=nx; p.y=ny; p.fx=nx; p.fy=ny; p.moveP=1; break; } } }
   return {calm:!!(a.calm249&&a.calm249>performance.now()),ch:a.ch249||0,tgt:a.tgt,d:Math.abs(p.x-a.x)+Math.abs(p.y-a.y)}; }); log.push(r); if(r.calm){ calm=true; break; } }
 const secs=(Date.now()-t0)/1000; chk(calm&&secs>=3.5&&secs<=9,'urso cansa depois de uns 4 s perseguindo sem morder',{secs,last:log.slice(-2)});
 const c2=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),a=window.__a; p.x=a.x-1; p.fx=p.x; p.y=a.y; p.fy=p.y; p.moveP=1; return V.hpOf(p); }); await sleep(1800);
 const c3=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),a=window.__a; return {hp:V.hpOf(p),tgt:a.tgt,wu:!!a.wu246}; }); chk(c3.hp===c2&&!c3.wu,'cansado, não ataca nem quem está perto',{c2,c3});
 const hpA=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); p.hp=V.hpMax(p); window.__a.angry=6; window.__a.bite=0; return V.hpOf(p); }); let woke=null;
 for(let i=0;i<20&&!woke;i++){ await sleep(150); woke=await pg.evaluate(h=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl),a=window.__a; return (a.wu246||V.hpOf(p)<h||a.tgt!=null)?{wu:!!a.wu246,hp:V.hpOf(p),tgt:a.tgt}:null; },hpA); }
 chk(!!woke,'bater nele acorda na hora',woke);
 const boss=await pg.evaluate(()=>{ const V=window.__vila; return V.u246.common246({kind:'urso',boss:true})&&true; }); 
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
