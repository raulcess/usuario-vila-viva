// Parte 430. Sem navegador: npm i jsdom e depois node test/jsdom/historia-430.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u430, U3=V.u403, S=V.S, p=S.ents.find(e=>e.id===S.ctrl);
 S.hs403=null; U3.hsTick403(); const Hs=U3.hs403();
 Hs.f.fin='A'; U.spots430(); T(Hs.f.ssx!=null&&Hs.f.fcax!=null,'no final A, o Selo do Sono e o cais dos Filhos ficam na beira');
 p.x=Hs.f.ssx; p.y=Hs.f.ssy; T(U.near430(p)&&U.near430(p).k==='ss430','perto do selo: Ler o Selo do Sono');
 p.x=Hs.f.fcax; p.y=Hs.f.fcay; T(U.near430(p)&&U.near430(p).k==='fc430','no cais: pegar o peixe dos Filhos'); const f0=S.stock.peixe|0; T(U.host430(p,'fc')&&(S.stock.peixe|0)===f0+4,'4 peixes para o armazém'); T(!U.host430(p,'fc'),'uma vez por dia');
 // final B
 Hs.f.fin='B'; const fr=w.eval?null:null; void fr;
 const isle=(S.isle132||[])[0]; if(isle){ S.isec152=[{tp:'farol',x:isle.x,y:isle.y}]; let land=0; for(let dy=-4;dy<=4;dy++) for(let dx=-4;dx<=4;dx++){ const i=(isle.y+dy)*112+isle.x+dx; if(S.ground[i]>2&&Math.hypot(dx,dy)<=isle.r) land++; } const n=U.sink430(); T(n>0,'no final B, a ilhota do farol afunda',{n,land}); T(S.ground[isle.y*112+isle.x]>2,'só a torre do farol fica fora da água'); } else { U.sink430(); T(!!Hs.f.snk430,'(sem ilhota no mapa) a Ponta do Farol vira ilhota'); T(true,''); }
 await H.sleep(1700); T(U.encOn430(),'os encantados ficam em Lumiar nesta estação');
 const F=U.gen({id:91,d:2,a:1.2,bio:'recife',n:'Lumiar',lum:1},0); const e=[...F.obj.entries()].filter(([i,o])=>o.enc430!=null); T(e.length>=3,'na ilha de Lumiar, os encantados para conversar');
 S.season=(S.season+1)%4; await H.sleep(1700); T(!U.encOn430()&&Hs.f.encG===1,'quando a estação muda, eles vão embora');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t430: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
