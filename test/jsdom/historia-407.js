// Parte 407. Sem navegador: npm i jsdom e depois node test/jsdom/historia-407.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u407, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 // Caetano muda com a hora
 T(U.caeAge407(8)==='m'&&U.caeAge407(14)==='t'&&U.caeAge407(21)==='n'&&U.caeAge407(3)==='n','Caetano: menino de manhã, homem à tarde, velho à noite');
 T(U.caeEnt407('m').prof==='crianca'&&U.caeEnt407('t').hair==='#b5462a'&&U.caeEnt407('n').hair==='#eeeae2'&&U.caeEnt407('t').bd327===1,'desenho: criança, barba ruiva, barba branca');
 // pula até o capítulo 6
 S.hs403=null; S.hs404q=[]; S.era=1; U3.hsTick403(); const Hs=U3.hs403(); const i6=U3.CH403.findIndex(c=>c.id==='c6'); T(i6>0,'o capítulo 6 existe');
 Hs.c=i6; Hs.st=0; Hs.d={}; for(let i=0;i<i6;i++) Hs.k[i]=S.day||1; Hs.f.e1='contar';
 S.era=2; Hs.k[i6-1]=S.day; U3.hsTick403(); T(!Hs.st,'na Vila, o ato II espera 10 dias depois do ato I');
 S.era=3; U3.hsTick403(); U.tick407(); T(Hs.st&&ids().includes('narr2')&&ids().includes('c6a'),'no Vilarejo abre o ato II: narrador e a caixa das garrafas',ids().slice(-3));
 T(Hs.f.c6x===1,'com "Contar tudo", Benício chega da Torre');
 // 2º andar da caverna: acampamento, depois o salão do mural
 const DG0={ci:{t:'pedra',x:1,y:1},floor:1,w:10,h:10,px:2,py:2,obj:new Map()};
 U.setDG(DG0); U.cave407(); U.CAV407.t-=60000; U.cave407(); U.setDG(null); T(!Hs.f.c6a,'no 1º andar nada acontece');
 DG0.floor=2; U.setDG(DG0); U.cave407(); U.CAV407.t-=16000; U.cave407(); U.setDG(null); T(Hs.f.c6a===1&&Hs.f.c6by===p.id&&ids().includes('c6b')&&Hs.pg.some(x=>x[0]==='carta2'),'no 2º andar acha o acampamento de Olavo e a Carta nº 2');
 U.setDG(DG0); U.cave407(); U.CAV407.t-=21000; U.cave407(); const a=U.near407(p); U.setDG(null); T(Hs.f.c6s===1&&ids().includes('c6c'),'explorando mais, acha o salão do mural');
 T(a&&a.k==='mur','na caverna aparece Fazer o decalque');
 p.bag.carvao=0; U.setDG(DG0); U.act407('mur'); U.setDG(null); T(!Hs.f.c6m,'sem carvão não faz decalque');
 p.bag.carvao=1; U.setDG(DG0); U.act407('mur'); U.setDG(null); T(Hs.f.c6m===1&&p.bag.carvao===0&&Hs.pg.some(x=>x[0]==='carta3'),'decalque gasta 1 carvão e dá a Carta nº 3');
 U3.hsTick403(); T(Hs.c===i6+1&&Hs.pg.some(x=>x[0]==='lumiar'),'capítulo 6 fecha com a página Lumiar',{c:Hs.c});
 T(Hs.rw.some(r=>r.k==='bussola:'+p.id)&&Hs.rw.some(r=>r.k==='gema0:'+p.id),'prêmios: Bússola e gema da carta');
 const g0=p.bag.gema|0; await H.sleep(2300); T((p.items||[]).includes('bussola_olavo')&&(p.bag.gema|0)>=g0+2,'a Bússola de Olavo e as gemas chegam',{items:p.items,g:p.bag.gema});
 // a Bússola aponta a descida
 p.equip.amuleto='bussola_olavo'; const DG2={ci:{t:'pedra'},floor:3,w:10,h:10,px:2,py:2,obj:new Map([[2*10+7,{k:'down'}]])}; U.setDG(DG2); U.bus407(); U.setDG(null); const bu=D.getElementById('bus407');
 T(bu&&!bu.hidden&&/Descida a leste, a 5 passos/.test(bu.textContent),'dentro da caverna, a Bússola mostra a descida',bu&&bu.textContent);
 U.bus407(); T(bu.hidden,'fora da caverna a seta some');
 // capítulo 7
 setHour(8); U3.hsTick403(); U.tick407(); T(Hs.st&&Hs.f.cax!=null&&Hs.f.bqx!=null,'Caetano fica num barquinho e o barquinho de casca vai para a margem');
 T(S.ground[Hs.f.cay*112+Hs.f.cax]<=1,'o barquinho de Caetano está na água');
 p.x=Hs.f.csx; p.y=Hs.f.csy; let n=U.near407(p); T(n&&n.k==='cae'&&/Conversar/.test(n.t),'perto da água aparece Conversar com Caetano');
 U.act407('cae'); T(ids().includes('c7m')&&!Hs.f.c7m,'de manhã o menino pede o barquinho');
 T(/barquinho brilha/.test(U.dir407()),'a Crônica diz para que lado está o barquinho',U.dir407());
 p.x=Hs.f.bqx; p.y=Hs.f.bqy; U.tick407(); T(Hs.f.bqg===p.id,'achou o barquinho');
 p.x=Hs.f.csx; p.y=Hs.f.csy; n=U.near407(p); T(n&&/Devolver/.test(n.t),'aparece Devolver o barquinho'); U.act407('cae'); T(Hs.f.c7m===1&&ids().includes('c7m2'),'devolver fecha a conversa da manhã');
 U.act407('cae'); T(ids().filter(x=>x==='c7t').length===0,'de manhã não se adianta a conversa da tarde');
 setHour(14); U.act407('cae'); T(Hs.f.c7t===1&&ids().includes('c7t'),'à tarde fala o homem de barba ruiva');
 setHour(21); U.act407('cae'); T(Hs.f.c7n===1&&ids().includes('c7n'),'à noite o velho conta de Lumiar e de Naiá');
 U3.hsTick403(); T(Hs.c===i6+2&&Hs.pg.some(x=>x[0]==='caetano'),'capítulo 7 fecha com a página de Caetano',{c:Hs.c});
 await H.sleep(2300); T((p.tt||[]).some(x=>x.t==='Amigo do Menino'),'quem devolveu o barquinho vira Amigo do Menino',p.tt);
 // travessura do Saci: óculos de Tainá
 S.day+=1; setHour(8); U.tick407(); T(Hs.f.sx2&&Hs.f.osx!=null&&ids().includes('sx2'),'numa manhã, os óculos de Tainá somem');
 T(/óculos de Tainá/.test(U.dir407()),'a Crônica diz onde estão os óculos',U.dir407());
 p.x=Hs.f.osx; p.y=Hs.f.osy; U.tick407(); T(Hs.f.osf===1&&Hs.f.ord===1&&ids().includes('sx2b'),'achar os óculos dá a partitura do Saci');
 // com "Guardar segredo", o Saci devolve sozinho
 Hs.f.e1='segredo'; Hs.f.sx2=0; Hs.f.osf=0; delete Hs.f.ord; p.x=0; p.y=0; S.day+=1; U.tick407(); S.day+=1; U.tick407(); T(Hs.f.osf===1&&ids().includes('sx2c'),'com o segredo guardado, o Saci devolve no dia seguinte');
 // convidado manda o pedido
 U3.setRole('guest'); const n0=U3.reqQ().length; U.setDG({ci:{t:'pedra'},floor:2,w:10,h:10,px:1,py:1,obj:new Map()}); p.bag.carvao=1; S.hs403.c=i6; S.hs403.f.c6s=1; S.hs403.f.c6m=0; U.act407('mur'); U.setDG(null); T(U3.reqQ().slice(n0).some(o=>o[0]==='hs407'&&o[1]==='mur'),'o convidado manda o decalque para o anfitrião'); U3.setRole('solo');
 // salvar e abrir
 const d=JSON.stringify(U3.snap()); T(/"cax"/.test(d)&&/"c7n"/.test(d),'o progresso do ato II vai para o save');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t407: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
