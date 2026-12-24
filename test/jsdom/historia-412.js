// Parte 412. Sem navegador: npm i jsdom e depois node test/jsdom/historia-412.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u412, U3=V.u403, U6=V.u406, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 if(!Object.values(S.blds).some(b=>b&&b.type==='mon_guardiao'&&b.done)){ const id=Math.max(0,...Object.keys(S.blds).map(Number))+1; S.blds[id]={id,type:'mon_guardiao',x:S.center.x+4,y:S.center.y+4,w:2,h:2,done:true}; }
 const G=U.dreamGen412(); T(G.mon.length===0&&[...G.obj.values()].filter(o=>o.snh!=null).length===5&&[...G.obj.values()].some(o=>o.snhx),'o sonho tem 5 lugares, a escadaria e nenhum monstro');
 // pula até o capítulo 15
 S.hs403=null; S.hs404q=[]; S.era=5; U3.hsTick403(); const Hs=U3.hs403(); const i15=U3.CH403.findIndex(c=>c.id==='c15'); T(i15>0,'o capítulo 15 existe');
 Hs.c=i15; Hs.st=0; Hs.d={}; for(let i=0;i<i15;i++) Hs.k[i]=S.day||1; Hs.f.cax=S.center.x+5; Hs.f.cay=S.center.y; Hs.f.csx=S.center.x+4; Hs.f.csy=S.center.y; Hs.f.e1='segredo';
 setHour(10); U3.hsTick403(); T(Hs.st&&ids().includes('c15a'),'o Guardião avisa do sonho');
 T(!U.dreamOk412(p),'de dia não se sonha');
 // à noite, deitar numa cama entra no sonho
 setHour(22); T(U.dreamOk412(p),'à noite o sonho está aberto');
 const t0=S.t; U.sleep(null,p); const Dg=U.dg(); T(Dg&&Dg.dream412&&Dg.mon.length===0&&Math.floor(S.t)===Math.floor(t0),'deitar entra no sonho, sem passar a noite ainda');
 // anda até cada lugar e olha
 const go=k=>{ let found=null; Dg.obj.forEach((o,i)=>{ if(o.snh===k||(k==='x'&&o.snhx)) found=i; }); Dg.px=found%Dg.w; Dg.py=((found/Dg.w)|0)+(k==='x'?0:1); Dg.face=[0,-1]; };
 for(let k=0;k<4;k++){ go(k); const t=U.target(p); T(t&&t.k==='snh'&&t.o.snh===k,`perto do lugar ${k+1} aparece "${['Olhar o mercado','Entrar na oficina','Ouvir o coro','Olhar a parede de escamas'][k]}"`,t&&t.label); U.action(p); }
 T(Dg.seen412.slice(0,4).every(Boolean)&&!Dg.fl412,'quatro lugares vistos, sem fuga ainda');
 go(4); U.action(p); T(Dg.seen412[4]&&Dg.fl412>0,'Naiá fala e a água começa a subir');
 go('x'); const tx=U.target(p); T(tx&&tx.k==='snhx','no fim da rua aparece Subir a escadaria'); U.action(p);
 T(!U.dg()&&p.snh412===1&&Hs.f.sd===1&&Hs.f.sdn.includes(p.id)&&Hs.pg.some(x=>x[0]==='sonho'),'subir a escadaria acorda e conta o sonho para a vila');
 T(S.t>=Math.ceil(t0)-.001,'depois do sonho, a noite passa até a manhã');
 T(Hs.f.cnt>=2,'a 2ª frase da Cantiga');
 // a água alcança: também acorda
 { setHour(23); p.snh412=0; U.sleep(null,p); const D2=U.dg(); D2.seen412[4]=1; D2.fl412=w.performance.now()-1; U.tickDG(p,.016); T(!U.dg()&&p.snh412===1,'quem a água alcança acorda na cama, com o sonho contado'); }
 U.tick412(); T(ids().includes('c15b')&&Hs.f.vk==='e4','ao acordar, o Guardião fala e a votação III abre',Hs.f.vk);
 U3.open('vila','cronica'); const html=D.getElementById('sheetBody').innerHTML; T(/escolha sem volta/.test(html)&&/única escolha que não volta atrás/.test(html),'a votação mostra que esta escolha não volta atrás');
 // recado para Caetano, à noite
 setHour(22); p.x=Hs.f.csx; p.y=Hs.f.csy; T(U.near412(p)&&U.near412(p).k==='naia','de noite, perto de Caetano, aparece Levar o recado de Naiá'); U.caeHost412(p); T(Hs.f.cae15===1&&ids().includes('c15c'),'Caetano ouve o recado e vai embora sem terminar a frase');
 D.querySelector('[data-vt406="1"]').click(); U6.tick406(); U3.hsTick403(); T(Hs.f.e4==='devolver'&&Hs.pg.some(x=>x[0]==='esc3d'),'devolver os elos ao mar',Hs.f.e4);
 T(Hs.c===i15+1&&Hs.rw.some(r=>r.k==='ato3:'+p.id&&r.m===100)&&Hs.pg.some(x=>x[0]==='sabemos3'),'o ato III fecha: 100 moedas e O que sabemos',{c:Hs.c});
 T(U3.hsRing403(Hs)===3,'o anel da Cobra fecha para 2 palmos');
 setHour(22); U.tick412(); T(ids().includes('m5')&&Hs.pg.some(x=>x[0]==='adv3'),'naquela noite a Matinta traz a adivinha 3');
 S.day+=1; setHour(7); U.tick412(); T(Hs.f.elm===2,'ao amanhecer, os elos vão para o mar');
 const J=V.u404.jn(0,S.day+1,1); T(/ELA NÃO ESTAVA COM RAIVA/.test(J.head),'manchete: ELA NÃO ESTAVA COM RAIVA',J.head);
 const d=JSON.stringify(U3.snap()); T(/"e4"/.test(d),'o progresso vai para o save');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t412: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
