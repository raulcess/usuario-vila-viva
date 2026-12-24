// Parte 411. Sem navegador: npm i jsdom e depois node test/jsdom/historia-411.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u411, U3=V.u403, U6=V.u406, U5=V.u405, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 if(!Object.values(S.blds).some(b=>b&&b.type==='mon_guardiao'&&b.done)){ const id=Math.max(0,...Object.keys(S.blds).map(Number))+1; S.blds[id]={id,type:'mon_guardiao',x:S.center.x+4,y:S.center.y+4,w:2,h:2,done:true}; }
 // Tainá chega (capítulo 1) e depois a história pula para o capítulo 12 fechado
 S.hs403=null; S.hs404q=[]; S.era=1; U3.hsTick403(); const Hs=U3.hs403(); const i1=U3.CH403.findIndex(c=>c.id==='c1'); Hs.c=i1; Hs.st=0; for(let i=0;i<i1;i++) Hs.k[i]=1; U3.hsTick403(); U5.tick405(); const tai=U5.tai405(); T(!!tai,'Tainá está na vila');
 const i13=U3.CH403.findIndex(c=>c.id==='c13'); T(i13>0,'o capítulo 13 existe'); Hs.c=i13; Hs.st=0; Hs.d={}; for(let i=0;i<i13;i++){ Hs.k[i]=S.day||1; Hs.w[i]=[p.id]; } Hs.f.e1='contar'; Hs.f.fpx=S.center.x+10; Hs.f.fpy=S.center.y; S.isec152=[];
 // travessura dos chapéus
 S.day+=1; setHour(15); U.tick411(); T(Hs.f.sx3&&ids().includes('sx3')&&Hs.pg.some(x=>x[0]==='bilhete3'),'numa tarde, os chapéus trocados e o bilhete da mula');
 // capítulo 13
 U3.hsTick403(); U.tick411(); T(Hs.st&&Hs.f.tai0===1&&ids().includes('c13a'),'Tainá adoece e pede o farol');
 T(Hs.f.vk==='e3'&&Array.isArray(Hs.f.hc)&&Hs.f.hc[0][0]===p.id,'a votação do diário abre, com quem mais participou primeiro',Hs.f.hc);
 U3.open('vila','cronica'); T(/Quem herda o Diário de Olavo/.test(D.getElementById('sheetBody').innerHTML),'a votação aparece na Crônica');
 D.querySelector('[data-vt406="0"]').click(); U6.tick406(); T(Hs.f.e3===String(p.id),'sozinho, o voto escolhe o herdeiro',Hs.f.e3);
 setHour(10); p.x=tai.x+1; p.y=tai.y; T(!U.near411(p),'de manhã ainda não dá para levar Tainá');
 setHour(17); T(U.near411(p)&&U.near411(p).k==='esc','ao entardecer aparece Levar Tainá ao farol'); U.act411('esc'); T(Hs.f.tesc===p.id,'Tainá vai junto');
 p.x=Hs.f.fpx+5; p.y=Hs.f.fpy; U.tick411(); T(Math.hypot(tai.x-p.x,tai.y-p.y)<=2,'Tainá acompanha quem a leva');
 p.x=Hs.f.fpx; p.y=Hs.f.fpy; U.tick411(); T(Hs.f.tfa&&ids().includes('c13b'),'no farol, a despedida ao pôr do sol');
 U3.hsTick403(); T(Hs.c===i13,'o capítulo espera a manhã');
 S.day+=1; setHour(7); U.tick411(); T(Hs.f.tdd&&!U5.tai405()&&ids().includes('c13d'),'de manhã, Tainá adormeceu para sempre');
 const g=(S.graves||[]).slice(-1)[0]; T(g&&g.n==='Tainá'&&/deixou as páginas em branco para você/.test(g.ph),'o túmulo tem a inscrição dela',g&&g.ph);
 U3.hsTick403(); T(Hs.c===i13+1&&Hs.f.lan===1&&Hs.pg.some(x=>x[0]==='carta20'),'o capítulo 13 fecha com a Lanterna e a Carta nº 20',{c:Hs.c});
 await H.sleep(2300); T((p.tt||[]).some(x=>x.t==='Cartógrafa da Ilha')&&(p.tt||[]).some(x=>x.t==='Companhia da Última Luz')&&p.bag.diario_olavo===1,'o herdeiro fica com o título e o Diário; quem levou vira Companhia da Última Luz',p.tt);
 S.day+=1; U.tick411(); T(ids().includes('c13c'),'no dia seguinte, o Guardião fala de Tainá');
 // capítulo 14
 U3.hsTick403(); T(Hs.st&&ids().includes('c14a'),'capítulo 14 começa com a página da mula');
 S.day=Math.ceil((S.day+1)/8)*8; setHour(10); U.tick411(); T(!S.animals.some(a=>a.kind==='mula_sc'),'de dia a mula não vem');
 T(/Hoje é lua cheia/.test(U.dir411()),'a Crônica diz quando é a lua cheia',U.dir411());
 setHour(22); U.tick411(); const mu=S.animals.find(a=>a.kind==='mula_sc'); T(!!mu&&mu.st411,'na lua cheia aparece a mula-sem-cabeça');
 U.tick411(); mu.hp=Math.floor(mu.mx411*.4); U.tick411(); T(U.mulaPaused411(),'com menos da metade da vida, ela para e bufa');
 p.x=mu.x+1; p.y=mu.y; T(U.near411(p)&&U.near411(p).k==='fr','de perto aparece Arrancar o freio');
 U.act411('fr'); await H.sleep(2200); T(Hs.f.fr===1&&!S.animals.some(a=>a.kind==='mula_sc')&&ids().includes('c14b'),'segurar 2 segundos arranca o freio e solta a moça');
 U3.hsTick403(); T(Hs.c===i13+2&&Hs.f.elo3===1&&Hs.pg.some(x=>x[0]==='encantados'),'o capítulo 14 fecha com o 3º Elo',{c:Hs.c});
 await H.sleep(2300); T((p.tt||[]).some(x=>x.t==='Quebra-Encanto'),'quem soltou a moça vira Quebra-Encanto');
 S.day+=1; setHour(10); U.tick411(); T(ids().includes('mar1'),'com "Contar tudo", o Marechal faz a primeira visita');
 // janela perdida: a ação espera a próxima
 { const C=U3.CH403, sv=Hs.c; Hs.c=i13+1; Hs.st=1; Hs.f.fr=0; const a=V.u406.mk('mula_sc',p.x+1,p.y); Hs.f.mpz=0; p.x=a.x-1; p.y=a.y; T(!U.near411(p),'fora da janela não dá para arrancar o freio'); V.u406.die(a,p); T(Hs.f.fr===2,'vencida do jeito antigo, o freio cai sem a moça'); Hs.c=sv; Hs.f.fr=1; }
 const d=JSON.stringify(U3.snap()); T(/"elo3"/.test(d)&&/"lan"/.test(d),'o progresso vai para o save');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t411: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
