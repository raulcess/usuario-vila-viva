// Parte 431. Sem navegador: npm i jsdom e depois node test/jsdom/historia-431.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u431, U3=V.u403, S=V.S, p=S.ents.find(e=>e.id===S.ctrl);
 const setDH=(d,h)=>{ S.day=d; S.t=d-1+(((h-6+24)%24)/24); };
 S.hs403=null; U3.hsTick403(); const Hs=U3.hs403(); const i7=U3.CH403.findIndex(c=>c.id==='c7'); for(let i=0;i<=i7;i++) Hs.k[i]=2; Hs.c=i7+1; Hs.st=0; Hs.f.csx=p.x+1; Hs.f.csy=p.y; Hs.f.bqby=p.id;
 await H.sleep(2300); T(Hs.f.bqsn==='Lima'&&Hs.f.bqfem===1,'guarda a família de quem devolveu o barquinho');
 setDH(5,8); T(U.caeOn431(p),'de manhã, depois do capítulo 7, dá para falar com o menino'); setDH(5,15); T(!U.caeOn431(p),'à tarde ele não é mais menino');
 T(/Ana! Foi você que achou/.test(U.caeLine431(Hs.f,p)),'chama pelo nome quem devolveu');
 const neta={id:999,name:'Bia',sn:'Lima'}; T(/nariz da sua avó/.test(U.caeLine431(Hs.f,neta))&&/Ana achou/.test(U.caeLine431(Hs.f,neta)),'gerações depois: você tem o nariz da sua avó');
 T(/vila nova/.test(U.caeLine431(Hs.f,{id:5,name:'Zé',sn:'Souza'})),'outras famílias ganham uma fala de menino');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t431: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
