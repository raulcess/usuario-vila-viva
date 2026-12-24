// Parte 421. Sem navegador: npm i jsdom e depois node test/jsdom/historia-421.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u421, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl);
 S.hs403=null; S.era=7; U3.hsTick403(); const Hs=U3.hs403(); const i24=U3.CH403.findIndex(c=>c.id==='c24'); for(let i=0;i<i24;i++) Hs.k[i]=1; Hs.c=i24;
 Hs.f.e5='vender'; Hs.f.ctr=1; Hs.f.ctrd=S.day; S.stock.barra_ouro=12; S.stock.aco=30; S.townK=S.townK||{}; S.townK.cidadela={xp:20,v:0,o:0};
 const m0=0; U3.open('vila','cronica'); T(/Mineiros do Norte/.test(D.getElementById('sheetBody').innerHTML),'os mineiros pesam no humor'); T(U.ctrOn421(),'contrato valendo'); T(!V.u420.req420().C.find(x=>/contrato/.test(x[1]))[0],'com o contrato, o final C não fica pronto');
 U3.open('vila','cronica'); const b=D.querySelector('[data-rx421]'); T(!!b,'a Crônica mostra Romper o contrato'); b.click();
 T(Hs.f.ctrx&&!U.ctrOn421(),'o contrato foi rompido'); T(S.stock.barra_ouro===4&&S.stock.aco===20,'devolve 8 barras de ouro e 10 de aço');
 T(S.townK.cidadela.xp===10,'a Cidadela fica magoada'); U3.open('vila','cronica'); T(!/Mineiros do Norte/.test(D.getElementById('sheetBody').innerHTML),'a ilha deixa de perder 2 pontos'); void m0;
 T(V.u420.req420().C.find(x=>/contrato/.test(x[1]))[0],'o final C volta a ser possível'); T(Hs.pg.some(x=>x[0]==='ctrx'),'página da carta do Marechal');
 const g0=S.stock.barra_ouro; S.day+=2; await H.sleep(1500); T(S.stock.barra_ouro===g0,'o ouro de todo dia acabou');
 U3.open('vila','cronica'); T(!D.querySelector('[data-rx421]'),'o botão some depois');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t421: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
