// Parte 415. Sem navegador: npm i jsdom e depois node test/jsdom/historia-415.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u415, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 S.hs403=null; S.hs404q=[]; S.era=6; U3.hsTick403(); const Hs=U3.hs403(); const i19=U3.CH403.findIndex(c=>c.id==='c19'); T(i19>0,'o capítulo 19 existe');
 Hs.c=i19; Hs.st=0; Hs.d={}; for(let i=0;i<i19;i++) Hs.k[i]=S.day||1; Hs.f.e4='guardar'; U3.hsTick403(); T(Hs.st,'capítulo 19 começa');
 const enter=id=>{ const F=U.gen(id); const Dg=Object.assign({reg:id,ci:{t:4,key:'r-'+id,n:id,floors:1,x:0,y:0},floor:1,loot:{},spd:.27},F,{px:F.sx,py:F.sy,fx:F.sx,fy:F.sy,face:[0,1],moveP:1,seen:new Uint8Array(F.w*F.h)}); U.setDG(Dg); return Dg; };
 let Dg=enter('vulcao'); T(![...Dg.obj.values()].some(o=>o.boi),'antes do Titã a câmara está fechada');
 const t=Dg.mon.find(m=>m.boss); t.hp=0; let err=null; try{ U.kill(t,p); }catch(e){ err=String(e); } U.setDG(null); T(Hs.f.el6===1,'o Titã de Magma derruba o 6º Elo',err);
 Dg=enter('vulcao'); const ib=[...Dg.obj.entries()].find(([i,o])=>o.boi); T(!!ib&&!Dg.mon.some(m=>m.boss),'depois do Titã, a Câmara do Boitatá abre no lugar dele');
 { const i=ib[0], x=i%Dg.w, y=(i/Dg.w)|0; Dg.px=x; Dg.py=y+1; Dg.face=[0,-1]; const tg=U.target(p); T(tg&&tg.k==='boi','perto dele aparece Falar com o Boitatá'); U.action(p); T(D.getElementById('boi415')&&D.querySelectorAll('[data-boi415]').length===3&&D.getElementById('dlg404'),'ele pergunta o que a vila quer do fogo, com 3 respostas'); }
 U.setDG(null);
 // ilha agitada: "primeiro cuidem da mata"
 const m0=V.u413.mood(); const calm=m0.st;
 D.querySelector('[data-boi415="2"]').click(); T(Hs.f.boiT===1&&Hs.f.boiLast==='escama','"Algo para nos defender": a Escama do Boitatá');
 U.host415(p,'boi',1); T(calm==='Agitada'?!Hs.f.ofo&&Hs.f.boiLast==='mata':Hs.f.ofo===1,'a luz que nunca apaga: com a ilha calma ou inquieta dá o Olho de Fogo; agitada, pede cuidar da mata',{calm,last:Hs.f.boiLast});
 await H.sleep(2300); T((p.bag.escama_boitata|0)===1,'a escama chega na mochila'); Hs.f.boiT=1; U3.hsTick403(); T(Hs.c===i19+1&&Hs.pg.some(x=>x[0]==='carta9')&&Hs.pg.some(x=>x[0]==='boitata'),'o capítulo 19 fecha com a Carta nº 9',{c:Hs.c});
 // capítulo 20: a forja
 U3.hsTick403(); T(Hs.st,'capítulo 20 começa');
 const DF={exp:'forja',ci:{t:4,key:'x'},floor:3,last:true,w:40,h:15,px:5,py:7,obj:new Map([[7*40+15,{k:'sel277',p:5}]]),mon:[{id:9,kind:'x_ferreiro',boss:true,x:20,y:7,hp:0,max:100}],sh277:{L:[7*40+15],b:{},hp:10,end:0},sq277:{},xd:{}};
 err=null; U.host415(p,'t7',0); T(Hs.f.el7===1&&ids().includes('c20a'),'esfriar as fornalhas e vencer o Ferreiro: Mestre Brás confessa',err);
 U3.hsTick403(); T(Hs.c===i19+2&&Hs.f.mart===1&&Hs.pg.some(x=>x[0]==='carta10')&&Hs.pg.some(x=>x[0]==='sabemos4'),'o ato IV fecha com o 7º Elo e o Martelo',{c:Hs.c});
 T(Hs.rw.some(r=>r.k==='ato4:'+p.id&&r.m===120),'120 moedas para quem participou do ato IV');
 T(U3.hsRing403(Hs)===4,'o anel da Cobra fecha para 1 palmo');
 U.opUnlock415(); T(!!U.OPS().forja,'o martelo libera uma obra-prima nova na ferraria');
 setHour(22); U.tick415(); T(ids().includes('m6')&&Hs.pg.some(x=>x[0]==='adv4'),'naquela noite a Matinta traz a adivinha 4');
 const J=V.u404.jn(0,S.day+1,1); T(/O FERREIRO DESCANSA/.test(J.head),'manchete: O FERREIRO DESCANSA',J.head);
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t415: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
