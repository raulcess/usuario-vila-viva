// Parte 408. Sem navegador: npm i jsdom e depois node test/jsdom/historia-408.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u408, U3=V.u403, U6=V.u406, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 // a Cantiga e a ordem dos pilares
 const cg=U.cantiga408(7,1); T(cg.length>=8&&cg.every(k=>k>=0&&k<=4),'a Cantiga usa só as 5 notas, sem saltos grandes',cg);
 const o=U.ord408(7); T(o.slice().sort().join()==='0,1,2,3'&&U.ord408(7).join()===o.join(),'a ordem dos 4 pilares é fixa para cada mundo',o);
 // pula até o capítulo 8
 S.hs403=null; S.hs404q=[]; S.era=3; U3.hsTick403(); const Hs=U3.hs403(); const i8=U3.CH403.findIndex(c=>c.id==='c8'); T(i8>0,'o capítulo 8 existe');
 Hs.c=i8; Hs.st=0; Hs.d={}; for(let i=0;i<i8;i++) Hs.k[i]=S.day||1; Hs.f.e1='segredo'; Hs.f.cax=S.center.x+5; Hs.f.cay=S.center.y; Hs.f.csx=S.center.x+4; Hs.f.csy=S.center.y;
 setHour(14); U3.hsTick403(); U.tick408(); T(Hs.st&&/Ordem dos pilares: (Dó|Ré|Mi|Sol)/.test(U.dir408()),'capítulo 8 começa e a Crônica mostra a ordem dos pilares',U.dir408());
 p.x=Hs.f.csx; p.y=Hs.f.csy; U.tick408(); T(ids().includes('c8a'),'à tarde, Caetano avisa que os pilares são instrumento');
 // quebra-cabeça: escudo com 4 pilares na ordem
 const boss={id:1,kind:'x_guardiao',boss:true,x:30,y:7,hp:20,max:70};
 const DG0={exp:'ruinas',ci:{t:'pedra',key:'t'},floor:3,w:40,h:15,px:20,py:7,fx:20,fy:7,face:[0,1],moveP:1,obj:new Map(),mon:[boss],ph277:0,sq277:{},tr277:[],xd:{}};
 U.setDG(DG0); T(U.pzOn408(),'o quebra-cabeça vale nas Ruínas durante o capítulo 8');
 let err=null; try{ U.shStart(boss); }catch(e){ err=String(e); } const L=DG0.sh277&&DG0.sh277.L; T(!err&&L&&L.length===4&&DG0.pz408,'o primeiro escudo usa os 4 pilares',err||(L&&L.length));
 const I=k=>[[15,3],[31,3],[15,11],[31,11]][k][1]*40+[[15,3],[31,3],[15,11],[31,11]][k][0], ord=U.ord408(S.seed||1);
 U.prog(I(ord[1]),6,true); T(DG0.pz408.i===0&&!(DG0.obj.get(I(ord[1]))||{}).on,'ordem errada: ruído e os pilares apagam');
 U.prog(I(ord[0]),6,true); U.prog(I(ord[1]),6,true); T(DG0.pz408&&DG0.pz408.i===2,'dois pilares certos seguidos');
 try{ U.prog(I(ord[2]),6,true); U.prog(I(ord[3]),6,true); }catch(e){ err=String(e); } U.setDG(null); T(!err&&Hs.f.pz===1,'a ordem certa resolve o quebra-cabeça',err);
 // a queda do Guardião (o anfitrião recebe)
 U.g8Host408(p); U3.hsTick403(); T(Hs.c===i8+1&&Hs.f.elo===1&&ids().includes('c8b')&&Hs.pg.some(x=>x[0]==='carta4')&&Hs.pg.some(x=>x[0]==='cantiga'),'vencer o Guardião fecha o capítulo: 1º Elo, Carta nº 4 e a Cantiga',{c:Hs.c});
 // capítulo 9
 setHour(10); U3.hsTick403(); T(!Hs.st,'capítulo 9 espera a noite');
 S.farol152=S.day; setHour(22); U3.hsTick403(); U.tick408(); T(Hs.st&&!S.farol152&&Hs.f.c9d,'à noite apagam o farol');
 T(Hs.f.fcx!=null,'o acampamento dos Filhos aparece numa praia longe');
 S.day+=1; setHour(8); U.tick408(); T(ids().includes('c9a'),'de manhã, a cobra pintada no muro');
 const f=U6.farol406(); T(!!f,'sempre há um farol para reacender',f);
 p.x=f.x; p.y=f.y; p.bag.madeira=14; p.bag.barras=3; U.act408('rf'); T(!Hs.f.c9f,'sem 15 madeiras não reacende');
 p.bag.madeira=15; T(U.near408(p)&&U.near408(p).k==='rf','perto do farol aparece Reacender'); U.act408('rf'); T(Hs.f.c9f===1&&S.farol152>0&&p.bag.madeira===0&&p.bag.barras===0,'trocar a lente gasta 15 madeiras e 3 barras');
 // ladrão: escapa e o elo vai para o acampamento do Círculo
 setHour(21); U.tick408(); const la=S.animals.find(a=>a.st408); T(!!la&&la.kind==='ladrao','na noite seguinte, um ladrão ronda a prefeitura');
 S.day+=1; setHour(5.5); U.tick408(); T(Hs.f.elo==='camp'&&!S.animals.some(a=>a.st408)&&Hs.f.rcx!=null&&ids().includes('c9l'),'se o ladrão fugir, o elo vai para o acampamento do Círculo');
 T(/acampamento do Círculo fica/.test(U.dir408()),'a Crônica diz para que lado fica o acampamento',U.dir408());
 p.x=Hs.f.rcx; p.y=Hs.f.rcy; T(U.near408(p)&&U.near408(p).k==='el','lá aparece Pegar o elo de volta'); U.act408('el'); T(Hs.f.elor===1&&Hs.f.elo===1,'o elo volta para a prefeitura');
 // pegar o ladrão também segura o elo
 { const sv={elo:Hs.f.elo,elor:Hs.f.elor}; Hs.f.elor=0; Hs.f.lds=0; S.day+=1; setHour(21); U.tick408(); const a=S.animals.find(x=>x.st408); if(a) U6.die(a,p); T(Hs.f.ladr===1,'pegar o ladrão segura o elo'); Hs.f.elor=sv.elor; }
 setHour(10); p.x=Hs.f.fcx; p.y=Hs.f.fcy; U.tick408(); T(Hs.f.c9v===1&&ids().includes('c9b'),'de dia, a Irmã Corina recebe a vila');
 U3.hsTick403(); T(Hs.c===i8+2&&Hs.pg.some(x=>x[0]==='filhos'),'capítulo 9 fecha',{c:Hs.c});
 T(Hs.rw.some(r=>r.k==='fama9:'+p.id&&r.f===5),'quem reacendeu o farol ganha fama');
 { const c=U.cul(); T(c[0]==='Radical da Maré Alta'&&c[1]==='Círculo da Maré Alta'&&!c[2],'o Círculo de cultistas vira o Círculo da Maré Alta, sem zumbis',c); }
 // capítulo 10
 setHour(9); const fr=V.u405.fire405?V.u405.fire405():S.center; p.x=S.center.x; p.y=S.center.y; U3.hsTick403(); U.tick408(); T(!Hs.f.sc_c10a,'o conselho espera a tarde');
 setHour(14); const pr=(V.u405.fire405&&V.u405.fire405())||S.center; p.x=pr.x; p.y=pr.y; U.tick408(); U.tick408(); T(ids().includes('c10a')&&Hs.f.vk==='e2','à tarde, o Conselho das Marés e a votação II',Hs.f.vk);
 U3.open('vila','cronica'); T(/O que fazemos com os Filhos da Maré/.test(D.getElementById('sheetBody').innerHTML),'a votação II aparece na Crônica');
 D.querySelector('[data-vt406="1"]').click(); U6.tick406(); U3.hsTick403(); T(Hs.f.e2==='dist'&&Hs.pg.some(x=>x[0]==='esc2d'),'Manter distância vence',Hs.f.e2);
 T(Hs.c===i8+3&&Hs.f.mos===1&&Hs.pg.some(x=>x[0]==='sabemos2'),'o ato II fecha com o mosaico na prefeitura e O que sabemos',{c:Hs.c});
 T(Hs.rw.some(r=>r.k==='ato2:'+p.id&&r.m===70),'70 moedas para quem participou do ato II');
 T(U3.hsRing403(Hs)===2,'o anel da Cobra fecha para 3 palmos');
 U.tick408(); T(Hs.f.pal===1,'com a distância, a paliçada sobe na praia');
 setHour(22); U.tick408(); T(ids().includes('m4')&&Hs.pg.some(x=>x[0]==='adv2'),'naquela noite a Matinta traz a adivinha 2');
 const J=V.u404.jn(0,S.day+1,1); T(/O POVO DA MARÉ EXISTIU/.test(J.head),'manchete: O POVO DA MARÉ EXISTIU, E AINDA EXISTE',J.head);
 // Estender a mão: troca e doação a cada estação
 Hs.f.e2='mao'; p.x=Hs.f.fcx; p.y=Hs.f.fcy; p.bag.pao=2; p.bag.peixe=0; p.ft408=0; T(U.near408(p)&&U.near408(p).k==='tr','com a mão estendida, os Filhos trocam na praia'); U.act408('tr'); T(p.bag.pao===0&&p.bag.peixe===5,'2 pães viram 5 peixes');
 p.bag.pao=2; U.act408('tr'); T(p.bag.pao===2,'uma troca por dia');
 S.stock.pao=50; U.tick408(); const se=Hs.f.dse; S.day+=4; U.tick408(); T(S.stock.pao<50&&Hs.f.dse===se+1,'a cada estação a vila manda comida aos Filhos',S.stock.pao);
 const d=JSON.stringify(U3.snap()); T(/"e2"/.test(d)&&/"fcx"/.test(d),'o progresso do ato II vai para o save');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t408: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
