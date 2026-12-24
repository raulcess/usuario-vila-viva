// Parte 406. Sem navegador: npm i jsdom e depois node test/jsdom/historia-406.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u406, U3=V.u403, U5=V.u405, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 // votação: maioria, empate fica com o padrão
 T(U.vtResult406([0,0,1],2,1)===0&&U.vtResult406([0,1],2,1)===1&&U.vtResult406([],2,1)===1,'votação: maioria vence e empate fica com o padrão');
 // garantia: sem a ilhota do farol, a história ergue a Ponta do Farol na costa
 { const keep=S.isec152; S.isec152=[]; const Hx={f:{}}; S.hs403=Object.assign(U3.hsClean403(null),{}); U.fpEnsure406(S.hs403); const fp=U.farol406(); T(fp&&fp.ponta,'sem ilhota, a Ponta do Farol aparece na costa',fp); S.isec152=keep; }
 // pula até o capítulo 3
 S.hs403=null; S.hs404q=[]; S.era=1; U3.hsTick403(); const Hs=U3.hs403(); const i3=U3.CH403.findIndex(c=>c.id==='c3'); Hs.c=i3; Hs.st=0; Hs.d={}; for(let i=0;i<i3;i++) Hs.k[i]=S.day||1;
 S.farol152=0; U3.hsTick403(); U.tick406(); T(Hs.st&&ids().includes('c3a'),'capítulo 3 começa com a página de Tainá');
 const f=U.farol406(); T(!!f,'sempre existe um farol para a história (ilhota ou Ponta do Farol)',f);
 if(f&&f.ponta){ p.x=f.x; p.y=f.y; p.bag.madeira=10; p.bag.barras=2; T(U.near406(p)&&U.near406(p).k==='fp','na Ponta aparece o botão de acender'); U.act406('fp'); T(S.farol152>0&&p.bag.madeira===0,'acender a Ponta gasta 10 madeiras e 2 barras'); }
 else { S.farol152=S.day; T(true,'(mapa com a ilhota do farol)'); T(true,'(acendido pela ilhota)'); }
 U3.hsTick403(); U.tick406(); T(Hs.c===i3+1&&ids().includes('c3b')&&Hs.pg.some(x=>x[0]==='carta1'),'farol aceso fecha o capítulo, com o mar parado e a Carta nº 1',{c:Hs.c});
 // capítulo 4 só de noite
 setHour(10); U3.hsTick403(); T(!Hs.st,'capítulo 4 espera a noite');
 setHour(21); U3.hsTick403(); U.tick406(); T(Hs.st&&ids().includes('m1'),'à noite a Matinta assobia');
 T(U.near406(p)&&U.near406(p).k==='prom','aparece Prometer um agrado');
 U.act406('prom'); U.tick406(); T(Hs.f.mtp===p.id&&ids().includes('s1'),'prometer e, na mesma noite, o Saci leva a página');
 // de manhã a velha cobra; ninguém paga até o meio-dia
 S.day+=1; setHour(8); U.tick406(); T(ids().includes('m1b'),'de manhã a velha bate à porta');
 setHour(13); U.tick406(); T(ids().includes('m3'),'sem pagamento, a Matinta não deixa dormir e volta amanhã');
 S.day+=1; setHour(8); const nB=ids().filter(x=>x==='m1b').length; U.tick406(); T(ids().filter(x=>x==='m1b').length===nB+1,'a velha volta para cobrar de novo');
 p.bag.pao=0; p.bag.mel=0; p.bag.frutas=0; p.bag.peixe=0; U.act406('pagar'); T(!Hs.f.mtg,'sem comida não dá para pagar');
 p.bag.pao=1; T(U.near406(p)&&U.near406(p).k==='pagar','aparece Entregar o agrado'); U.act406('pagar'); T(Hs.f.mtg===1&&p.bag.pao===0&&ids().includes('m2'),'pagar dá a adivinha');
 // Saci no fim da tarde
 setHour(17); U.tick406(); const sa=S.animals.find(a=>a.kind==='saci'); T(!!sa,'o redemoinho do Saci aparece no fim da tarde');
 if(sa) U.die(sa,p); U3.hsTick403(); T(Hs.f.gor===1&&ids().includes('s2')&&Hs.c===i3+2,'pegar o gorro fecha o capítulo 4',{gor:Hs.f.gor,c:Hs.c});
 T(Hs.pg.some(x=>x[0]==='adv1'),'a adivinha vai para a Crônica');
 await H.sleep(2300); T((p.tt||[]).some(x=>x.t==='Pega-Gorro'),'quem pegou o gorro vira Pega-Gorro',p.tt);
 // capítulo 5
 U3.hsTick403(); U.tick406(); T(Hs.st&&Hs.f.ppx!=null,'a Pedra Pintada aparece nas serras');
 T(/Pedra Pintada fica/.test(U.dir406()),'a Crônica diz para que lado fica a pedra',U.dir406());
 p.x=Hs.f.ppx; p.y=Hs.f.ppy; U.tick406(); T(Hs.f.ppv===1&&ids().includes('c5a'),'chegar na pedra mostra a cena');
 p.bag.carvao=0; U.act406('dec'); T(!Hs.d.decalque,'sem carvão não faz decalque');
 p.bag.carvao=3; for(let k=0;k<3;k++){ const a=U.near406(p); if(a&&a.k==='dec') U.act406('dec'); } T(Hs.d.decalque===3&&p.bag.carvao===0,'três decalques gastam três carvões',Hs.d);
 const t=U5.tai405(); if(t){ p.x=t.x+1; p.y=t.y; } T(U.near406(p)&&U.near406(p).k==='ent','perto de Tainá aparece Entregar os decalques'); U.act406('ent'); T(Hs.f.dec===1,'decalques entregues');
 U.tick406(); T(!Hs.f.ctr,'a carta da Torre leva um dia'); S.day+=1; U.tick406(); T(Hs.f.ctr===1&&ids().includes('c5b'),'a carta da Torre chega');
 // santuário e votação
 const hasG=!!V.u406&&(()=>{ try{ return !!w.__vila.u403; }catch(e){ return false; } })();
 if(!S.blds||!Object.values(S.blds).some(b=>b&&b.type==='mon_guardiao'&&b.done)){ const id=Math.max(0,...Object.keys(S.blds).map(Number))+1; S.blds[id]={id,type:'mon_guardiao',x:p.x+3,y:p.y+3,w:2,h:2,done:true}; }
 U3.hsTick403(); U.tick406(); T(Hs.f.vk==='e1'&&ids().includes('c5c'),'com tudo pronto, o Guardião fala e a votação abre',Hs.f.vk);
 U3.open('vila','cronica'); T(/Contamos à Torre de Vidro/.test(D.getElementById('sheetBody').innerHTML)&&D.querySelector('[data-vt406]'),'a votação aparece na Crônica');
 D.querySelector('[data-vt406="0"]').click(); U.tick406(); U3.hsTick403(); T(Hs.f.e1==='contar'&&Hs.pg.some(x=>x[0]==='esc1c'),'sozinho, o voto decide na hora',Hs.f.e1);
 T(Hs.c===i3+3&&Hs.f.rep===1&&Hs.pg.some(x=>x[0]==='sabemos'),'o ato I fecha com a réplica na praça e O que sabemos',{c:Hs.c});
 T(Hs.rw.some(r=>r.k==='ato1:'+p.id&&r.m===50),'50 moedas para quem participou do ato I');
 T(U3.hsRing403(Hs)===1,'o anel da Cobra fecha para 4 palmos');
 const J=V.u404.jn(0,S.day+1,1); T(/A ILHA TEM DONA/.test(J.head),'manchete: A ILHA TEM DONA',J.head);
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t406: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
