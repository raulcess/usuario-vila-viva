// Parte 400. Sem navegador: npm i jsdom e depois node test/jsdom/capitulos-400.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000); const U=V.u390, p=U.me(), S=V.S;
 T(U.CAP390.slice(1).every(C=>C.g.filter(g=>g[4]).length===1),'do capítulo 2 em diante, cada um tem um caminho duplo');
 // caminho alternativo fecha e troca a relíquia
 const c=U.cap390(p); c.n=1; c.d={nivel:5,peca:1}; U.cnt('encomendas',1); T(U.cap390(p).n===2&&U.cap390(p).p[1]===1&&U.cap390(p).r.includes('carimbo')&&!U.cap390(p).r.includes('ferramenta'),'encomenda fecha Um ofício pelo outro caminho e dá o carimbo',U.cap390(p));
 const c2=U.cap390(p); c2.d={casa:1,conforto:15}; for(let i=0;i<10;i++) U.cnt('colheitas',1); T(U.cap390(p).n===3&&U.cap390(p).p[2]===0&&U.cap390(p).r.includes('chave'),'caminho principal guarda 0 e a relíquia de sempre',U.cap390(p));
 // necessidade inclui as duas chaves
 const nd=[...U.capNeed390(U.cap390(p))]; T(nd.includes('presentes')&&nd.includes('par'),'olha os dois caminhos do capítulo',nd);
 // namoro (estado) fecha Laços pelo laço de 2 s
 const c3=U.cap390(p); c3.d={amigo:1,promessa:1}; const q=S.ents.find(e=>e.id!==p.id&&e.age>=18&&!e.partner&&e.prof!=='crianca'); p.partner=q.id; q.partner=p.id; await H.sleep(4500); T(U.cap390(p).n===4&&U.cap390(p).p[3]===1&&U.cap390(p).r.includes('carta'),'namoro fecha Laços pelo outro caminho',U.cap390(p));
 const g=U.goal(); T(/ou /.test(g.sub)||g.g144!=='cap390','objetivo do topo cita o outro caminho',g);
 const h=U.capHTML390(p); T(/Escolha um caminho/.test(h)&&/Relíquia deste caminho: Troféu/.test(h),'cartão mostra os dois caminhos e a relíquia de cada um');
 let cl=U.capClean390({n:3,p:[0,1,'x',1],w:3}); T(cl.p.join()==='0,1,0,1','limpa o caminho',cl.p);
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t400: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
