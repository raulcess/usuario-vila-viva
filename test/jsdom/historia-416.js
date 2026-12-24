// Parte 416. Sem navegador: npm i jsdom e depois node test/jsdom/historia-416.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u416, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 // um cais com veleiro
 let cais=Object.values(S.blds).find(b=>b&&b.type==='cais'); if(!cais){ const id=Math.max(0,...Object.keys(S.blds).map(Number))+1; cais=S.blds[id]={id,type:'cais',x:S.center.x+6,y:S.center.y+6,w:2,h:2,done:true}; } cais.done=true; cais.arq176={ship:1,f:{},po:{}};
 S.hs403=null; S.hs404q=[]; S.era=7; U3.hsTick403(); const Hs=U3.hs403(); const i21=U3.CH403.findIndex(c=>c.id==='c21'); T(i21>0,'o capítulo 21 existe');
 Hs.c=i21; Hs.st=0; Hs.d={}; for(let i=0;i<i21;i++) Hs.k[i]=S.day||1; Hs.f.e1='contar'; Hs.f.e2='mao'; Hs.f.cae15=1;
 setHour(7); U3.hsTick403(); U.tick416(); T(Hs.st&&ids().includes('narr5')&&ids().includes('c21a'),'na Metrópole abre o ato V, com o tremor e o Guardião');
 T(Hs.f.trn===1,'o primeiro tremor leve ao amanhecer'); S.day+=1; U.tick416(); T(Hs.f.trn===1,'no dia seguinte não treme'); S.day+=1; U.tick416(); T(Hs.f.trn===2,'treme de novo 2 dias depois');
 // o Farol Apagado
 const I=U.fai416(); T(!!I,'há uma ilha para o Farol Apagado',I&&I.n);
 const c=U.fapCost416(); T(c.madeira===10&&c.barras===3&&c.vidro===2,'com a lente da Torre, o farol custa a metade',c);
 let F=U.gen(I,0); const fi=[...F.obj.entries()].find(([i,o])=>o.fap); T(!!fi,'na ilha há o Farol Apagado');
 { const Dg=Object.assign({isl:I,ci:{t:1,key:'isl'+I.id,n:I.n,floors:1,x:0,y:0},floor:1,loot:{}},F,{px:F.sx,py:F.sy,face:[0,-1],moveP:1}); U.setDG(Dg); const i=fi[0], x=i%F.w, y=(i/F.w)|0; Dg.px=x; Dg.py=y+1; Dg.face=[0,-1]; if(!F.t[y*F.w+x+F.w]||F.obj.has((y+1)*F.w+x)){ Dg.px=x; Dg.py=y; } const t=U.target(p); T(t&&t.k==='fap','perto dele aparece Acender o Farol Apagado'); p.bag.madeira=10; p.bag.barras=3; p.bag.vidro=2; U.action(p); U.setDG(null); T(Hs.f.fap>0&&!p.bag.madeira,'acender gasta o material'); }
 // a Ilha que Some
 S.farol152=S.day; setHour(10); p.x=cais.x; p.y=cais.y; T(!U.near416(p),'de dia a Ilha que Some não aparece');
 setHour(22); T(U.both416()&&U.near416(p)&&U.near416(p).k==='som','de noite, com os dois faróis acesos, aparece Navegar até a Ilha que Some');
 U.enter(p,U.SOM416); const Dg=U.dg(); T(Dg&&Dg.isl&&Dg.isl.som&&Dg.mon.length===0&&Hs.f.som===1&&ids().includes('c21b'),'pisar na Ilha que Some: o cais e a parede de nomes');
 { const ti=[...Dg.obj.entries()].find(([i,o])=>o.trompa); T(!!ti,'a Concha-Trompa está no cais'); const i=ti[0]; Dg.px=i%Dg.w; Dg.py=((i/Dg.w)|0)+1; Dg.face=[0,-1]; let t=U.target(p); if(!t||t.k!=='trompa'){ Dg.px=i%Dg.w+1; Dg.py=(i/Dg.w)|0; Dg.face=[-1,0]; t=U.target(p); } T(t&&t.k==='trompa','perto dela aparece Pegar a Concha-Trompa'); U.action(p); T(Hs.f.trompa===1,'a Concha-Trompa vai para a vila'); }
 U.setDG(null); U3.hsTick403(); T(Hs.c===i21+1&&Hs.pg.some(x=>x[0]==='carta11'),'o capítulo 21 fecha com a Carta nº 11',{c:Hs.c});
 // capítulo 22: o Boto
 U3.hsTick403(); T(Hs.st,'capítulo 22 começa');
 let wt=null; for(let y=1;y<111&&!wt;y++) for(let x=1;x<111;x++){ if(S.ground[y*112+x]>1&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>S.ground[(y+b)*112+x+a]<=1)){ wt={x,y}; break; } }
 p.x=wt.x; p.y=wt.y; setHour(10); T(!U.near416(p)||U.near416(p).k!=='trompa','de dia a concha não chama ninguém');
 setHour(22); T(U.near416(p)&&U.near416(p).k==='trompa','de noite na beira d\'água aparece Soprar a Concha-Trompa');
 const ok=U.boto416(); if(!ok){ p.bag.peixe_dourado=2; U.act416('trompa'); T(!Hs.f.btok,'sem três peixes dourados o Boto espera'); p.bag.peixe_dourado=3; } U.act416('trompa'); T(Hs.f.btok===1,'o Boto aceita guiar');
 T(U.near416(p)&&U.near416(p).k==='seguir','aparece Seguir o Boto pelas brumas');
 U.act416('seguir'); const jr=D.getElementById('jr416'); T(jr&&jr.querySelectorAll('[data-jr416]').length===3&&/Caetano \(menino\)/.test(jr.innerHTML),'a viagem: trecho 1 com três caminhos e Caetano menino');
 const wrong=(U.jrPick416(0)+1)%3; jr.querySelector(`[data-jr416="${wrong}"]`).click(); T(/Trecho 1 de 3/.test(jr.innerHTML),'errar volta um trecho (no primeiro, fica nele)');
 jr.querySelector(`[data-jr416="${U.jrPick416(0)}"]`).click(); T(/Trecho 2 de 3/.test(jr.innerHTML)&&/Caetano \(homem\)/.test(jr.innerHTML),'acertar avança, e Caetano cresce');
 jr.querySelector(`[data-jr416="${U.jrPick416(1)}"]`).click(); T(/Caetano \(velho\)/.test(jr.innerHTML),'no 3º trecho ele está velho');
 jr.querySelector(`[data-jr416="${U.jrPick416(2)}"]`).click(); T(!D.getElementById('jr416')&&Hs.f.baia===1&&ids().includes('c22b'),'as brumas se abrem na Baía de Lumiar');
 U3.hsTick403(); T(Hs.c===i21+2&&Hs.pg.some(x=>x[0]==='carta12'),'o capítulo 22 fecha com a Carta nº 12',{c:Hs.c});
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t416: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
