// Parte 396. Sem navegador: npm i jsdom e depois node test/jsdom/capitulos-396.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000); const U=V.u390, p=U.me(), S=V.S;
 T(U.CAP390.length===9&&U.CAP390[5].t==='Uma família','nove capítulos, com Uma família no sexto',U.CAP390.map(c=>c.t));
 // migração
 let c=U.capClean390({n:6,d:{voto:1},k:[1,2,3,4,5,6],w:1}); T(c.n===7&&c.k.length===7&&c.w===2,'quem estava em Além do mapa (antigo 6) continua lá',c);
 c=U.capClean390({n:8,k:[1,2,3,4,5,6,7,8]}); T(c.n===9,'história completa continua completa',c);
 c=U.capClean390({n:5,d:{voto:1}}); T(c.n===5,'quem estava em Voz na vila entra em Uma família',c);
 c=U.capClean390({n:9,w:2}); T(c.n===9,'dado novo não anda de novo',c);
 // metas da família
 const F=U.CAPS396(); T(F.lar(p)===0&&F.retrato(p)===0,'sem par e sem retrato: nada feito');
 const q=S.ents.find(e=>e.id!==p.id&&e.age>=18&&!e.partner&&e.prof!=='crianca'); p.partner=q.id; q.partner=p.id; p.wed=q.wed=S.day; T(F.lar(p)===1&&F.par(p)===1,'casada conta',F.lar(p));
 p.partner=0; q.partner=0; p.wed=q.wed=0; const y=S.ents.find(e=>e.id!==p.id&&e.age>=8&&e.age<=19)||S.ents.find(e=>e.id!==p.id); y.mt={m:p.id,k:'lenhador',d:1}; T(F.lar(p)===1&&F.filho(p)===1,'aprendiz conta como caminho sem par'); delete y.mt;
 // capítulo 6 fecha com estado, pelo laço
 const cc=U.cap390(p); cc.n=5; cc.d={filho:1}; p.partner=q.id; q.partner=p.id; p.wed=q.wed=S.day; let h=V.S.blds?Object.values(V.S.blds).find(b=>b.type==='casa'):null; if(!h){ h={type:'casa',done:true,decor:[],lvl:1,x:p.x,y:p.y}; const id=Object.keys(S.blds).length+900; h.id=id; S.blds[id]=h; } h.own=p.id; h.done=true; h.decor=[{k:'retrato',x:1,y:1}]; await H.sleep(4500); T(U.cap390(p).n===6,'Uma família fecha com casamento e retrato',U.cap390(p));
 // abas
 const L=U.LK391(); T(L.vila.governo===6&&L.mapa.ilhas===7&&L.vila.memorial===8,'abas andam uma casa',L.vila);
 T(/Uma família/.test(U.capHTML390(p))||/Voz na vila/.test(U.capHTML390(p)),'cartão mostra o capítulo');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t396: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
