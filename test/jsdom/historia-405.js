// Parte 405. Sem navegador: npm i jsdom e depois node test/jsdom/historia-405.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u405, U3=V.u403, U4=V.u404, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 // prólogo: a faísca na primeira noite perto da fogueira
 S.hs403=null; S.hs404q=[]; S.stock.madeira=0; S.stock.pedra=0; S.era=0; S.day=1; U3.hsTick403(); const Hs=U3.hs403(); const fr=U.fire405(); p.x=fr.x+1; p.y=fr.y+1;
 setHour(21); U.tick405(); T(ids().includes('p1')&&Hs.f.pmx!=null,'a faísca entra na pedra morna na primeira noite',{q:ids(),f:Hs.f});
 U.tick405(); T(ids().filter(x=>x==='p1').length===1,'a cena da faísca não repete');
 S.day=2; setHour(8); U.tick405(); T(ids().includes('p2'),'no dia 2 a ilha dá de novo');
 S.stock.madeira=30; S.stock.pedra=30; U3.hsTick403(); T(Hs.c===1,'prólogo fecha pelo armazém');
 // capítulo 1 espera a vila crescer
 S.day=3; U3.hsTick403(); T(!Hs.st,'Tainá só chega na Pequena vila ou no dia 6');
 S.era=1; U3.hsTick403(); U.tick405(); const t=U.tai405(); T(Hs.st&&t&&t.name==='Tainá'&&t.prof==='explorador'&&ids().includes('c1a'),'Tainá chega pela praia como exploradora',{st:Hs.st,t:t&&t.name});
 T(ids().includes('narr1'),'o narrador abre o ato I');
 // presentes de comida contam
 U3.cnt('tai405',2); T(Hs.d.comida===2,'comida de presente conta',Hs.d);
 // teto: sem casa, em 2 dias ela se ajeita
 t.homeId=0; S.day=Hs.st+2; U.tick405(); U3.hsTick403(); T(Hs.f.c1t===1&&Hs.d.teto===1&&ids().includes('c1t'),'sem casa, Tainá se ajeita perto da fogueira',Hs.f);
 // história à noite
 p.x=t.x+2; p.y=t.y; setHour(20); U.tick405(); U3.hsTick403(); T(ids().includes('c1b')&&Hs.c===2,'ouvir a história fecha o capítulo 1',{c:Hs.c,d:Hs.d});
 T(Hs.pg.some(x=>x[0]==='olavo1'),'o Diário de Olavo entra na Crônica');
 T((t.tt||[]).some(x=>x.t==='Cartógrafa da Ilha'),'Tainá vira a Cartógrafa da Ilha',t.tt);
 // Tainá não morre de velhice
 t.age=80; U.tick405(); T(t.age===66,'Tainá fica na vila até a história dela terminar');
 // capítulo 2
 U3.hsTick403(); T(!Hs.st,'capítulo 2 espera um dia');
 S.day=S.day+1; U3.hsTick403(); U.tick405(); T(Hs.st&&Hs.f.clx!=null&&ids().includes('c2a')&&(S.pg207||[]).length>0,'pegadas viradas levam até uma clareira',Hs.f);
 T(/clareira fica/.test(U3.hsHTML403()+'')||/clareira fica/.test(U.clDir405()),'a Crônica diz para que lado fica a clareira',U.clDir405());
 p.x=Hs.f.clx; p.y=Hs.f.cly; U.tick405(); T(Hs.f.c2v===1,'chegar na clareira conta');
 T(U.near405(p)&&U.near405(p).k==='of','aparece o botão de oferenda');
 p.bag.frutas=0; p.bag.mel=0; U.act405('of'); T(!Hs.f.c2o,'sem frutas nem mel não dá');
 p.bag.frutas=2; U.act405('of'); T(Hs.f.c2o===1&&p.bag.frutas===1,'oferenda gasta uma fruta');
 // mudas nos tocos
 const pts=[]; for(let dx=-3;dx<=3&&pts.length<6;dx++) pts.push([p.x+dx,p.y+2]);
 for(const [x,y] of pts){ const i=U.idx(x,y); S.obj[i]=U.STUMP; p.x=x; p.y=y-1; const a=U.near405(p); if(a&&a.k==='pl') U.act405('pl',a.a); }
 U3.hsTick403(); T(Hs.c===3,'seis mudas fecham o capítulo 2',{c:Hs.c,d:Hs.d,n:Hs.n});
 T(pts.every(([x,y])=>S.obj[U.idx(x,y)]===U.TREE),'os tocos viraram árvores novas');
 U.tick405(); T(ids().includes('c2b'),'o curupira aparece na clareira');
 T((p.tt||[]).some(x=>x.t==='Mão na Terra'),'quem plantou ganha Mão na Terra');
 U3.hsClaim403(); await H.sleep(2200); T(p.sem405===1&&(p.bag.semente_encantada|0)>=1,'o curupira deixa a semente encantada de presente',p.bag.semente_encantada); const s1=p.bag.semente_encantada|0; U3.hsClaim403(); T((p.bag.semente_encantada|0)===s1,'a semente vem uma vez só');
 T(Hs.pg.some(x=>x[0]==='humor'),'o Humor da Ilha ganha a página da ilha que sente');
 // curupira da Parte 364 não é mais vencido
 const a=U.curu(); if(a){ const n0=S.animals.length; U.die(a,p); T(!S.animals.includes(a)&&S.animals.length===n0-1,'o curupira se cansa e vai embora'); } else T(true,'(sem lugar para o curupira nascer)');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t405: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
