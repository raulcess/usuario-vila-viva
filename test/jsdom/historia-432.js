// Parte 432. Sem navegador: npm i jsdom e depois node test/jsdom/historia-432.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u432, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl);
 const setDH=(d,h)=>{ S.day=d; S.t=d-1+(((h-6+24)%24)/24); };
 S.hs403=null; U3.hsTick403(); const Hs=U3.hs403();
 T(U.nm432('Lua de Sangue marcada')==='Lua de Sangue marcada','antes do final C, o nome fica');
 Hs.f.fin='C'; T(U.nm432('Lua de Sangue marcada')==='Noite dos Pesadelos marcada','no final C, vira Noite dos Pesadelos');
 const div=D.createElement('div'); div.innerHTML='<b>Marcar a Lua de Sangue</b><p>Tesouros da Lua de Sangue</p>'; U.renameTree432(div); T(!/Sangue/.test(div.textContent)&&/Noite dos Pesadelos/.test(div.textContent),'o painel troca o nome');
 // Caetano velho
 Hs.f.cae15=1; Hs.f.cf_dia=1; Hs.f.find=10; setDH(11,15); await H.sleep(2300); T(Hs.f.caeT===1&&U.caeOld432(),'Caetano acorda velho e fica na taverna');
 const fr=V.u405.fire405(); p.x=fr.x; p.y=fr.y; T(U.near432(p)&&U.near432(p).k==='cae432','perto da taverna: ouvir Caetano');
 S.graves=S.graves||[]; S.graves.push({n:'Tainá',f:1,a:90,d:5,c:'x',x:S.center.x+3,y:S.center.y+3,ti:'Cartógrafa da Ilha'});
 setDH(17,12); await H.sleep(2300); const g=S.graves.find(x=>x.n==='Caetano'); T(Hs.f.caeD===17&&!!g,'sete dias depois, Caetano morre de velhice'); T(g&&Math.abs(g.x-(S.center.x+3))+Math.abs(g.y-(S.center.y+3))<=2,'enterrado ao lado de Tainá'); T(!U.caeOld432(),'e some da taverna');
 // Corina professora
 Hs.f.e2='mao'; let es=Object.values(S.blds).find(b=>b&&b.type==='escola'); if(!es){ const id=Math.max(0,...Object.keys(S.blds).map(Number))+1; es=S.blds[id]={id,type:'escola',x:S.center.x-8,y:S.center.y+2,w:2,h:2,done:true}; }
 p.x=es.x; p.y=es.y; setDH(18,10); T(U.near432(p)&&U.near432(p).k==='cor432','de dia, na escola: a aula de Corina'); setDH(18,20); T(!U.near432(p),'de noite não tem aula');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t432: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
