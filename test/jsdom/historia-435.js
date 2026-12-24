// Parte 435. Sem navegador: npm i jsdom e depois node test/jsdom/historia-435.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u435, U3=V.u403, S=V.S, p=S.ents.find(e=>e.id===S.ctrl);
 S.hs403=null; U3.hsTick403(); const Hs=U3.hs403(); await H.sleep(1200);
 p.bag.pena_fenix=(p.bag.pena_fenix|0)+1; await H.sleep(1200); T(!Hs.f.fx435,'antes do capítulo 19, a pena vem sem a linha');
 const i19=U3.CH403.findIndex(c=>c.id==='c19'); for(let i=0;i<=i19;i++) Hs.k[i]=3; Hs.c=i19+1; T(U.c19Done435(),'capítulo 19 fechado');
 p.bag.pena_fenix++; await H.sleep(1200); T(Hs.f.fx435&&p.fx435===1,'a primeira pena depois do Boitatá vem com a linha da fênix');
 const d=Hs.f.fx435; p.bag.pena_fenix++; await H.sleep(1200); T(Hs.f.fx435===d,'só uma vez');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t435: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
