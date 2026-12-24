// Parte 398. Sem navegador: npm i jsdom e depois node test/jsdom/capitulos-398.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000); const U=V.u390, p=U.me(), S=V.S;
 T(U.RELC398.length===U.CAP390.length&&U.RELC398.every(k=>U.REL398[k]),'uma relíquia por capítulo');
 const c0=U.cap390(p); const b0=U.bonus(p,'carry'); c0.d={doar:10,pedidos:1}; U.capAdd390('comer',1); T(U.cap390(p).n===1&&U.cap390(p).r.includes('cesto'),'fechar Chegada dá o cesto',U.cap390(p)); T(Math.abs(U.bonus(p,'carry')-b0-5)<1e-9,'cesto dá +5 de carga',[b0,U.bonus(p,'carry')]);
 const ban=w.document.getElementById('cap390b'); T(ban&&/Relíquia: Cesto de vime/.test(ban.textContent),'faixa mostra a relíquia',ban&&ban.textContent);
 let c=U.capClean390({n:4,w:2}); T(c.r.join()==='cesto,ferramenta,chave,lenco','save antigo recebe as relíquias dos capítulos vividos',c.r);
 c=U.capClean390({n:4,w:3,r:['cesto','<x>','cesto','lanterna']}); T(c.r.join()==='cesto,lanterna','limpa relíquia estranha e repetida',c.r);
 c=U.capClean390({n:0}); T(c.r.length===0,'novato sem relíquia');
 const h=U.capHTML390(p); T(/Relíquias da família · 1/.test(h)&&/a relíquia Ferramenta gasta/.test(h),'cartão mostra relíquias e a próxima');
 // herdeiro fica com as relíquias
 const k=S.ents.find(e=>e.id!==p.id&&e.prof!=='crianca'&&!e.partner); k.par=[p.id]; k.sn=p.sn; k.age=20; U.inh(p); T(k.cap390&&k.cap390.r&&k.cap390.r.includes('cesto'),'herdeiro herda as relíquias',k.cap390);
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t398: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
