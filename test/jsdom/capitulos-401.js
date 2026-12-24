// Parte 401. Sem navegador: npm i jsdom e depois node test/jsdom/capitulos-401.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000); const U=V.u390, p=U.me(), S=V.S;
 T(U.book401(p)==='','sem capítulo vivido, sem livro');
 const c=U.cap390(p); c.d={doar:10,pedidos:1}; U.capAdd390('comer',1); c.d.nivel=5; c.d.peca=1; U.cnt('encomendas',1);
 let b=U.book401(p); T(/2 páginas/.test(b)&&/1ª geração/.test(b)&&/Ana/.test(b)&&/Caminho: Entregue uma encomenda/.test(b)&&/Relíquia: Carimbo/.test(b),'livro mostra quem, geração, caminho e relíquia',b.replace(/<[^>]+>/g,' ').slice(0,300));
 T(/class="lv401"/.test(U.capHTML390(p)),'o livro aparece na Jornada');
 let cl=U.capClean390({n:3,nm:['<b>x</b>','Bia'],gn:[1,'2'],gen:'3'}); T(cl.nm[0]==='bx/b'&&cl.gn[1]===2&&cl.gen===3,'limpa o que vem de fora',cl);
 cl=U.capClean390({n:2}); T(/Antes deste livro/.test((()=>{ const o=U.me().cap390; U.me().cap390=cl; const h=U.book401(U.me()); U.me().cap390=o; return h; })()),'páginas antigas sem dia dizem que são de antes do livro');
 const k=S.ents.find(e=>e.id!==p.id&&e.prof!=='crianca'&&!e.partner); k.par=[p.id]; k.sn=p.sn; k.age=20; U.inh(p); T(k.cap390&&k.cap390.gen===2&&k.cap390.nm[0]==='Ana','herdeiro é a 2ª geração e guarda as páginas',k.cap390);
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t401: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
