// Parte 433. Sem navegador: npm i jsdom e depois node test/jsdom/historia-433.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u433, U3=V.u403, S=V.S, p=S.ents.find(e=>e.id===S.ctrl), O=U.O();
 S.hs403=null; U3.hsTick403(); const Hs=U3.hs403();
 // garante alguns veios de ouro nas serras
 let put=0; for(let i=0;i<S.obj.length&&put<6;i++) if(S.ground[i]===5&&S.obj[i]===0){ S.obj[i]=O.GOLD; put++; }
 const gold=()=>{ let n=0; for(let i=0;i<S.obj.length;i++) if(S.obj[i]===O.GOLD&&S.ground[i]===5) n++; return n; }; const g0=gold(); T(g0>=2,'há veios de ouro nas serras',g0);
 Hs.f.e5='vender'; Hs.f.ctr=1; await H.sleep(2300); T(U.ctrOn433()&&(Hs.f.mn433||[]).length>0,'com o contrato, mineiros do Norte nas serras'); T(gold()===g0-Math.ceil(g0/2),'a Mãe-do-Ouro esconde metade dos veios',{g0,g:gold()});
 const [mx,my]=Hs.f.mn433[0]; p.x=mx; p.y=my; T(U.near433(p)&&U.near433(p).k==='mn433','perto deles: conversar com um mineiro');
 Hs.f.ctrx=S.day; await H.sleep(2300); T(gold()===g0,'rompido o contrato, os veios voltam'); T(!U.near433(p),'e os mineiros vão embora');
 Hs.f.e5='comida'; Hs.f.cdd=1; await H.sleep(2300); T(Array.isArray(Hs.f.gv433)&&S.obj[Hs.f.gv433[1]*112+Hs.f.gv433[0]]===O.GOLD,'quem mandou comida ganha um veio de ouro perto da vila');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t433: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
