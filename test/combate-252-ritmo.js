const {chromium}=require('playwright'); const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0; const chk=(c,m,x)=>{ console.log(c?'ok':'FALHA',m,x===undefined?'':JSON.stringify(x)); c?ok++:bad++; };
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ localStorage.setItem('vila-viva-tut','1'); }); await pg.goto('file:///home/claude/vila/vila-viva.html'); await sleep(3000);
 await pg.evaluate(()=>window.__vila.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'pescador'})); await sleep(1500); await pg.keyboard.press('Shift');
 const run=async(arma)=>pg.evaluate(async(arma)=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); S.animals=S.animals.filter(a=>!V.u241.M()[a.kind]); p.equip=p.equip||{}; if(arma){ p.items.includes('clava')||p.items.push('clava'); p.equip.arma='clava'; } else delete p.equip.arma; p.hp=V.hpMax(p)+50;
   const c=S.center; p.x=c.x+3; p.y=c.y+3; p.fx=p.x; p.fy=p.y; p.moveP=1; const a=V.u244.mk('urso',p.x+1,p.y); a.hp=500; a.hx=a.x; a.hy=a.y; a.bite=99; const hp0=a.hp; const t0=performance.now(); let n=0;
   while(performance.now()-t0<2000){ V.click46(a.x,a.y); n++; await new Promise(r=>setTimeout(r,40)); a.bite=99; a.x=p.x+1; a.y=p.y; }
   await new Promise(r=>setTimeout(r,1000)); const lost=hp0-a.hp; S.animals=S.animals.filter(x=>x!==a); return {cliques:n,dano:lost}; },arma);
 const s=await run(false); chk(s.cliques>=30&&s.dano>=1&&s.dano<=2.5*1.6,'sem arma: clicar rápido dá no máximo ~1 soco por 0,9 s (meio dano)',s);
 await sleep(1200); const w=await run(true); chk(w.dano>=4&&w.dano<=2*5*1.6+.1,'com clava: golpe a cada 0,6 s, dano cheio',w);
 const d=await pg.evaluate(()=>{ const V=window.__vila,S=V.S,p=S.ents.find(e=>e.id===S.ctrl); return V.u252.dmg(p); }); chk(d>=1,'dano normal fora do corpo a corpo não muda',d);
 const tip=await pg.evaluate(()=>window.__vila.u252.MEL252.tip); chk(tip===true,'dica da clava aparece uma vez');
 chk(!errs.length,'sem erros de JavaScript',errs.slice(0,3));
 console.log('RESUMO',ok,'ok',bad,'falhas'); await b.close(); })();
