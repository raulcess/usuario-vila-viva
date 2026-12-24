// Parte 402. Sem navegador: npm i jsdom e depois node test/jsdom/capitulos-402.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000); const U=V.u390, L4=V.u402, p=U.me(), S=V.S;
 T(L4.lgOf402(p)===null,'Legado fechado antes dos nove capítulos');
 T(L4.LEG402.length===5&&L4.LEG402.every(C=>C.g.length===3&&C.g.filter(g=>g[4]).length===1),'cinco capítulos, três metas, um caminho duplo cada');
 const c=U.cap390(p); c.n=U.CAP390.length; const L=L4.lgOf402(p); T(L&&L.n===0&&L.c===1,'abre depois dos nove');
 T(/Legado: Raízes fundas/.test(L4.goal(p).t),'objetivo de capítulo vira o Legado',L4.goal(p));
 const h=L4.jr(p); T(/Legado da família Lima · 0\/5/.test(h)&&/Agora a família abre o Legado/.test(h),'Jornada mostra o Legado');
 // contadores contam só no capítulo atual
 U.cnt('obra',10); T(!(L.d.l_obra),'martelada não conta antes de Pilar da vila',L.d);
 for(let i=0;i<40;i++) U.cnt('doar',1); for(let i=0;i<20;i++) U.cnt('peixes',1); const m0=p.bag.moedas; let h0={type:'casa',done:true,decor:[],lvl:20,own:p.id,id:991,x:p.x,y:p.y}; S.blds[991]=h0; await H.sleep(4500);
 T(L4.lgOf402(p).n===1&&L4.lgOf402(p).p[0]===1&&p.bag.moedas-m0>=120&&U.cap390(p).r.includes('galho'),'Raízes fundas fecha pelo caminho da pesca, paga e dá o galho',{L:L4.lgOf402(p),m:p.bag.moedas-m0});
 // rodada 2 é mais difícil
 T(L4.lgN402(40,2,'l_doar')===60&&L4.lgN402(15,9,'l_nivel')===50,'rodada 2 pede 1,5x; nível até 50');
 // herdeiro de Legado completo começa rodada nova
 L4.lgOf402(p).n=5; const k=S.ents.find(e=>e.id!==p.id&&e.prof!=='crianca'&&!e.partner); k.par=[p.id]; k.sn=p.sn; k.age=20; U.inh(p); T(k.cap390&&k.cap390.lg&&k.cap390.lg.c===2&&k.cap390.lg.n===0,'herdeiro começa a rodada 2',k.cap390&&k.cap390.lg);
 let cl=U.capClean390({n:9,lg:{n:9,c:'x',d:{l_doar:1e9,zz:3}},w:3}); T(cl.lg.n===5&&cl.lg.c===1&&cl.lg.d.l_doar===40&&!('zz' in cl.lg.d),'limpa o Legado',cl.lg);
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t402: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
