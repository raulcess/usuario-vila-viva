// Parte 413. Sem navegador: npm i jsdom e depois node test/jsdom/historia-413.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u413, U3=V.u403, U6=V.u406, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 // pula até o capítulo 16
 S.hs403=null; S.hs404q=[]; S.era=5; U3.hsTick403(); const Hs=U3.hs403(); const i16=U3.CH403.findIndex(c=>c.id==='c16'); T(i16>0,'o capítulo 16 existe');
 Hs.c=i16; Hs.st=0; Hs.d={}; for(let i=0;i<i16;i++) Hs.k[i]=S.day||1; Hs.f.e1='contar'; Hs.f.e4='devolver'; S.omen=null; S.drag=null; S.dragH=[]; S.dragDay=-30; S.raid=null;
 U3.hsTick403(); T(!Hs.st,'na Cidade, o ato IV espera 10 dias');
 S.era=6; setHour(10); U3.hsTick403(); U.tick413(); T(Hs.st&&ids().includes('narr4')&&ids().includes('c16a'),'na Grande cidade abre o ato IV, com a anotação de Tainá');
 // a ilha: elos devolvidos acalmam
 { const m=U.mood(); T(m.why.some(x=>/elos voltaram ao mar/.test(x[0])),'elos devolvidos ao mar acalmam a ilha (+1)',m.why); }
 U.tick413(); T(!S.omen,'nos primeiros dias o dragão pode vir sozinho');
 S.day+=6; while([0,1,2,3].some(k=>(S.day+k)%8===0)) S.day++; U.tick413(); T(!!S.omen,'sem visita em 6 dias, a história começa os sinais do dragão');
 T(/Sinais do dragão: defesas/.test(U.dir413()),'a Crônica mostra as defesas',U.dir413());
 // afastado sem luta
 S.omen.prep=12; S.day=S.omen.arr; S.dragH.push({d:S.day,r:'e',b:0,k:'',n:[]}); S.omen=null; U.tick413(); T(Hs.f.dr16==='e'&&ids().includes('c16e'),'afastado sem luta: o dragão ruge para o vulcão');
 const e0=S.stock.escama_dragao|0; U3.hsTick403(); T(Hs.c===i16+1&&(S.stock.escama_dragao|0)===e0+1&&Hs.pg.some(x=>x[0]==='dragao'),'o capítulo 16 fecha com a escama de dragão',{c:Hs.c});
 // capítulo 17
 U3.hsTick403(); U.tick413(); T(Hs.st&&ids().includes('c17a'),'o Marechal chega com a comitiva e as botas amarradas');
 U.tick413(); T(Hs.f.vk==='e5','a votação IV abre');
 // Mãe-do-Ouro nas serras de noite
 { let mt=null; for(let y=0;y<112&&!mt;y++) for(let x=0;x<112;x++){ if(S.ground[y*112+x]===5){ mt={x,y}; break; } } if(mt){ p.x=mt.x; p.y=mt.y; setHour(22); U.tick413(); T(ids().includes('c17b'),'de noite nas serras aparece a Mãe-do-Ouro'); } else T(true,'(mapa sem serras)'); }
 U3.open('vila','cronica'); T(/O que respondemos ao Marechal/.test(D.getElementById('sheetBody').innerHTML),'a votação aparece na Crônica');
 D.querySelector('[data-vt406="2"]').click(); U6.tick406(); U.tick413(); T(Hs.f.e5==='comida'&&Hs.f.cdg>0&&Hs.f.cdl===(S.day|0)+4,'mandar comida: a meta e o prazo de 4 dias',{g:Hs.f.cdg});
 U3.hsTick403(); T(Hs.c===i16+1,'o capítulo espera a doação');
 const b=V.u405.fire405(); p.x=b.x; p.y=b.y; p.bag.pao=Hs.f.cdg; T(U.near413(p)&&U.near413(p).k==='cd','na praça aparece Mandar comida para o Norte'); U.act413('cd'); T(Hs.f.cdn===Hs.f.cdg&&!p.bag.pao,'a comida sai da mochila para a doação');
 U.tick413(); T(Hs.f.cdd===1&&ids().includes('c17c')&&Hs.pg.some(x=>x[0]==='esc4c'),'a doação completa: a Cidadela vira Aliada');
 U3.hsTick403(); T(Hs.c===i16+2&&Hs.pg.some(x=>x[0]==='norte'),'o capítulo 17 fecha',{c:Hs.c});
 // vender: contrato e ouro todo dia; prazo perdido vale como recusar
 { const F=Hs.f; F.e5='vender'; delete F.ctr; const a0=S.stock.aco|0; U.tick413(); T(F.ctr&&(S.stock.aco|0)===a0+30,'vender: carregamento 50% maior com "Contar tudo"'); const g0=S.stock.barra_ouro|0; S.day+=1; U.tick413(); T((S.stock.barra_ouro|0)===g0+2,'o contrato dá ouro todo dia'); const m=U.mood(); T(m.why.some(x=>/Mineiros do Norte/.test(x[0])&&x[1]===-2),'o contrato agita a ilha (-2)'); }
 { const F=Hs.f; const sv=Hs.c; Hs.c=i16+1; Hs.st=1; F.e5='comida'; delete F.cdd; delete F.cdg; delete F.ctr; U.tick413(); S.day=F.cdl; U.tick413(); T(F.cdd===2&&F.e5==='recusar','sem juntar tudo no prazo, vale como recusar'); Hs.c=sv; }
 const d=JSON.stringify(U3.snap()); T(/"e5"/.test(d),'o progresso vai para o save');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t413: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
