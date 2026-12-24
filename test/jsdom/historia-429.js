// Parte 429. Sem navegador: npm i jsdom e depois node test/jsdom/historia-429.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u429, U3=V.u403, U4=V.u404, S=V.S, D=w.document;
 S.hs403=null; S.hs404q=[]; U3.hsTick403(); const Hs=U3.hs403();
 for(const k in Hs.f) if(k.startsWith('sc_')) delete Hs.f[k]; U3.open('vila','cronica'); T(!D.querySelector('.rv429'),'sem nada vivido, não aparece Rever');
 const i6=U3.CH403.findIndex(c=>c.id==='c6'); for(let i=0;i<=i6;i++) Hs.k[i]=2; Hs.c=i6+1; Hs.st=0; Hs.f[U.seenKey429('c6b')]=3; Hs.f[U.seenKey429('c6c')]=4; Hs.f.cnt=2;
 T(U.seen429().map(x=>x[0]).filter(x=>/^c6/.test(x)).join()==='c6b,c6c','as cenas vistas, em ordem de dia');
 U3.open('vila','cronica'); const h=D.getElementById('sheetBody').innerHTML; T(/Rever a história/.test(h)&&/O acampamento de Olavo/.test(h)&&/O mural de Lumiar/.test(h),'a Crônica lista as cenas para rever');
 T(/Cordéis do Bardo/.test(h)&&/mural pra decifrar/.test(h),'e os cordéis dos capítulos fechados'); T(!!D.querySelector('[data-rv429="cant"]')&&/2 de 4 frases/.test(h),'e a Cantiga com as frases que a vila sabe');
 D.querySelector('[data-rv429="sc:c6b"]').click(); T(U4.DLG()&&U4.DLG().id==='c6b','Rever abre a cena de novo');
 D.querySelector('[data-rv429="cant"]').click();
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t429: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
