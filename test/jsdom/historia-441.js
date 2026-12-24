// Parte 441. Sem navegador: npm i jsdom e depois node test/jsdom/historia-441.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u441, U3=V.u403, U8=V.u418, S=V.S, p=S.ents.find(e=>e.id===S.ctrl);
 // 1) listas salvas
 T(JSON.stringify(U.cleanList441([3,'x',[1,2],[4,5,6,7]]))==='[3,[1,2],[4,5,6]]','limpa listas de números e pares');
 S.hs403=null; U3.hsTick403(); const Hs=U3.hs403(); Hs.f.sdn=[7,9]; Hs.f.gh433=[100,200,300]; Hs.f.mn433=[[10,20],[30,40]]; Hs.f.lmv=[1];
 const q=U.clean(Hs); T(JSON.stringify(q.f.sdn)==='[7,9]'&&q.f.gh433.length===3&&JSON.stringify(q.f.mn433)==='[[10,20],[30,40]]'&&q.f.lmv[0]===1,'as listas da história entram no que é salvo e enviado');
 const snap=U3.snap(); T(snap.hs403&&Array.isArray(snap.hs403.f.sdn)&&snap.hs403.f.sdn.length===2,'e no arquivo de save');
 // 2) Pão na Maré: radicais em chão firme
 let ok=0, auto=0; for(let k=0;k<6;k++){ S.hs403=null; U3.hsTick403(); const H2=U3.hs403(); H2.f.ct_pao=1; U8.ctTick418(); H2.f.pb=3; p.x=H2.f.pdx; p.y=H2.f.pdy; U8.ctTick418(); const rad=S.animals.filter(a=>a.st418==='pd'); if(rad.length>0) ok++; if(H2.f.pdef&&!rad.length) auto++; rad.forEach(a=>V.u406.die(a,p)); U8.ctTick418(); if(rad.length&&H2.f.pdef!==1) auto+=10; S.animals=S.animals.filter(a=>a.st418!=='pd'); }
 T(ok===6,'os radicais sempre aparecem perto do barco',ok); T(auto===0,'o barco só fica salvo depois da luta',auto);
 // sem chão firme por perto: não fica salvo sozinho
 S.hs403=null; U3.hsTick403(); const H3=U3.hs403(); let wt=null; for(let i=0;i<S.ground.length&&!wt;i++){ const x=i%112, y=(i/112)|0; if(x>8&&y>8&&x<103&&y<103){ let all=true; for(let dy=-6;dy<=6&&all;dy++) for(let dx=-6;dx<=6;dx++) if(S.ground[(y+dy)*112+x+dx]>1){ all=false; break; } if(all) wt={x,y}; } }
 if(wt){ H3.f.ct_pao=1; H3.f.pdx=wt.x; H3.f.pdy=wt.y; H3.f.pb=3; p.x=wt.x; p.y=wt.y; U8.ctTick418(); U8.ctTick418(); T(!H3.f.pdef&&!H3.f.pds,'no meio da água, o barco não fica salvo sem luta'); } else T(true,'(sem água funda no mapa)');
 // 3) convidado vê a ilhota afundar
 S.hs403=null; U3.hsTick403(); const H4=U3.hs403(); H4.f.fin='B'; const isle=(S.isle132||[])[0];
 if(isle){ S.isec152=[{tp:'farol',x:isle.x,y:isle.y}]; const n=U.sinkList441(); const L=H4.f.snkL; T(n>0&&Array.isArray(L)&&L.length===n,'o anfitrião guarda as casas que afundaram');
  L.forEach(i=>{ S.ground[i]=3; }); U.setRole('guest'); const g=U.sinkGuest441(); U.setRole('host'); T(g===L.length&&L.every(i=>S.ground[i]===1),'o convidado vê a ilhota afundar na hora'); }
 else T(true,'(sem ilhota no mapa)');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t441: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
