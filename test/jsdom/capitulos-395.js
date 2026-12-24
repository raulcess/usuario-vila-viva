// Parte 395. Sem navegador: npm i jsdom e depois node test/jsdom/capitulos-395.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000); const U=V.u390, p=U.me();
 // necessidade só do capítulo atual
 let need=[...U.capNeed390(U.cap390(p))]; T(need.includes('doar')&&need.includes('ilha')&&!need.includes('nivel')&&!need.includes('conforto'),'só olha metas do capítulo atual (e ilha)',need);
 let s=U.capState390(p,new Set(['voto'])); T(!('nivel' in s)&&!('casa' in s),'estado não calcula o que não foi pedido',s);
 s=U.capState390(p); T(s.nivel>=1,'sem lista calcula tudo (veterano)',s);
 // limpeza converte a noite antiga
 let c=U.capClean390({n:7,d:{noite:.55}}); T(c.d.noite===6&&c.w>=1,'noite antiga (0 a 1) vira 0 a 10',c);
 c=U.capClean390({n:7,d:{noite:7},w:1}); T(c.d.noite===7,'noite nova fica como está',c);
 // refeição não conta duas vezes e chave 'refino' sumiu
 T(!U.CAP390.some(C=>C.g.some(g=>g[0]==='refino')),'sem chave refino');
 // noite: chefe vale 10 e só no último capítulo
 const cc=U.cap390(p); cc.n=U.CAP390.length-1; cc.d={herd:1,ajuda:3}; U.cnt('chefes',1); T(U.cap390(p).n===U.CAP390.length,'chefe fecha a noite mais longa',U.cap390(p));
 const c2=U.cap390(p); c2.n=U.CAP390.length-1; c2.d={herd:1,ajuda:3}; V.S.ls186={ph:'onda'}; for(let i=0;i<9;i++) U.cnt('monstros',1); const mid=U.cap390(p).d.noite; U.cnt('monstros',1); T(mid===9&&U.cap390(p).n===U.CAP390.length,'10 inimigos da onda fecham, sem frações',{mid,c:U.cap390(p)}); V.S.ls186=null;
 // HTML mostra 'de 10' e o {n} da dica trocado
 const c3=U.cap390(p); c3.n=U.CAP390.length-1; c3.d={noite:3}; const h=U.capHTML390(p); T(/3 de 10/.test(h)&&!/\{n\}/.test(h),'cartão mostra 3 de 10 e a dica sem {n}');
 await H.sleep(2500); T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t395: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
