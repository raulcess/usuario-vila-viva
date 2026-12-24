// Parte 434. Sem navegador: npm i jsdom e depois node test/jsdom/historia-434.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u434, U3=V.u403, U8=V.u418, S=V.S, ids=()=>(S.hs404q||[]).map(x=>x.id);
 S.hs403=null; S.hs404q=[]; U3.hsTick403(); const Hs=U3.hs403();
 Hs.f.fin='B'; Hs.f.cae15=1; await H.sleep(1700); T(Hs.f.diaPre434===0,'final B sem o conto feito'); U8.ctTick418(); T(!!Hs.f.ct_dia&&!Hs.f.cf_dia,'o conto Um Dia Inteiro continua aberto');
 T(!ids().includes('c25s'),'ainda sem a cena da espuma');
 Hs.f.cf_dia=1; await H.sleep(1700); T(Hs.f.esp434&&ids().includes('c25s')&&Hs.pg.some(x=>x[0]==='espuma'),'quando a vila termina o conto, Caetano e Naiá viram espuma de mar');
 // quem já tinha feito o conto antes do final não vê de novo
 S.hs403=null; S.hs404q=[]; U3.hsTick403(); const H2=U3.hs403(); H2.f.cf_dia=1; H2.f.fin='B'; await H.sleep(1700); T(!H2.f.esp434&&!ids().includes('c25s'),'com o conto feito antes, a espuma já foi no próprio final');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t434: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
