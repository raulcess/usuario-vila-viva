// Parte 426. Sem navegador: npm i jsdom e depois node test/jsdom/historia-426.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u426, U3=V.u403, S=V.S;
 const setDH=(d,h)=>{ S.day=d; S.t=d-1+(((h-6+24)%24)/24); };
 T(U.fullIn426(14,3)&&!U.fullIn426(17,3),'conta as luas cheias nas três noites');
 S.hs403=null; S.era=6; U3.hsTick403(); const Hs=U3.hs403(); const i16=U3.CH403.findIndex(c=>c.id==='c16'); for(let i=0;i<i16;i++) Hs.k[i]=1; Hs.c=i16; Hs.st=1; S.omen=null;
 setDH(14,12); T(U.omen()===false&&!S.omen,'no capítulo 16, a história não chama o dragão perto da lua cheia');
 setDH(17,12); const r=U.omen(); T(r!==false&&!!S.omen,'fora da lua cheia, o dragão pode vir',r); S.omen=null;
 // noite da mula
 const i14=U3.CH403.findIndex(c=>c.id==='c14'); Hs.c=i14; Hs.st=1; delete Hs.f.fr; setDH(24,22); T(U.mulaNight426(),'noite da mula: capítulo 14, lua cheia, de noite');
 const n0=S.animals.filter(a=>a.kind==='lobo').length; U.wolves(true); T(S.animals.filter(a=>a.kind==='lobo').length===n0,'na noite da mula, a matilha não aparece');
 setDH(25,22); T(!U.mulaNight426(),'fora da lua cheia, é noite comum'); U.wolves(true); const n1=S.animals.filter(a=>a.kind==='lobo').length; T(n1>n0,'e os lobos voltam a aparecer',n1);
 setDH(32,22); await H.sleep(2300); T(!S.animals.some(a=>a.kind==='lobo'&&Math.hypot(a.x-S.center.x,a.y-S.center.y)<40),'na lua cheia seguinte, os lobos perto da vila vão embora'); T(Hs.f.lb426===32,'com uma linha no registro');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r2=T.res(); console.log(`t426: ${r2.ok}/${r2.n}`); close(); process.exit(r2.ok===r2.n?0:1); })();
