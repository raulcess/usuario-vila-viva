// Parte 397. Sem navegador: npm i jsdom e depois node test/jsdom/capitulos-397.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000); const U=V.u390, p=U.me();
 T(U.CAP390.every(C=>C.g.length===3),'todo capítulo tem 3 metas',U.CAP390.map(C=>C.g.length));
 const keys=U.CAP390.flatMap(C=>C.g.map(g=>g[0])); T(new Set(keys).size===keys.length,'nenhuma meta repetida entre capítulos',keys);
 // contadores novos chegam
 const c=U.cap390(p); c.n=1; c.d={nivel:5,peca:1}; for(let i=0;i<4;i++) U.cnt('vendas',1); T(U.cap390(p).n===1&&U.cap390(p).d.vendas===4,'4 vendas ainda não fecham',U.cap390(p)); U.cnt('vendas',1); T(U.cap390(p).n===2,'a 5ª venda fecha Um ofício',U.cap390(p));
 const c2=U.cap390(p); c2.n=8; c2.d={noite:10,herd:1}; U.cnt('ajuda',.5); U.cnt('ajuda',.5); T(U.cap390(p).n===8&&U.cap390(p).d.ajuda===1,'ajuda soma meio a meio',U.cap390(p).d); for(let i=0;i<4;i++) U.cnt('ajuda',.5); T(U.cap390(p).n===9,'ajuda 3 fecha a última com herdeiro',U.cap390(p));
 const h=U.capHTML390(p); T(!/\{n\}/.test(h),'nenhum {n} sobrando');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t397: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
