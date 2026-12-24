// Parte 420. Sem navegador: npm i jsdom e depois node test/jsdom/historia-420.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u420, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setDH=(d,h)=>{ S.day=d; S.t=d-1+(((h-6+24)%24)/24); };
 // começa no capítulo 24 com tudo do ato V feito
 S.hs403=null; S.hs404q=[]; S.era=7; U3.hsTick403(); const Hs=U3.hs403(); const i24=U3.CH403.findIndex(c=>c.id==='c24'); T(i24>0&&U3.CH403[i24+1].id==='c25','os capítulos 24 e 25 entram depois do 23');
 const i23=U3.CH403.findIndex(c=>c.id==='c23'); for(let i=0;i<i24;i++) Hs.k[i]=1; Hs.c=i24; Hs.st=0; Hs.nm[2]=['Ana','Beto'];
 Hs.f.e2='mao'; Hs.f.mart=1; Hs.f.e4='guardar'; Hs.f.fap=1; Hs.f.flu=1; S.farol152=1; Hs.f.cf_touro=1; Hs.f.cnt=3; Hs.f.ofo=1; Hs.f.e5='recusar'; Hs.f.cae15=1; Hs.f.gor=1; Hs.f.btok=1;
 await H.sleep(1300); T(Hs.f.sino===1,'com os Filhos em paz depois do capítulo 23, o Sino de Lumiar chega à vila'); T(Hs.f.far===3,'os três faróis acesos contam no Humor da Ilha');
 U3.hsTick403(); T(Hs.st&&ids().includes('c24a'),'abre “A Vila Canta” com a cena do santuário');
 // Caminhos do Despertar
 p.prof='bardo'; U3.open('vila','cronica'); let h=D.getElementById('sheetBody').innerHTML; T(/Caminhos do Despertar/.test(h)&&/Final A: Cantiga de Ninar/.test(h)&&/Final C: O Despertar Manso/.test(h),'a Crônica mostra Caminhos do Despertar com os três finais');
 T(U.okFin420('A')&&U.okFin420('B'),'A e B prontos com elos, martelo, faróis, sino e touro'); T(!U.okFin420('C'),'C ainda não (falta a 4ª frase, Guardião Ancestral, Ilha Calma, sino dos elos)');
 T(D.querySelectorAll('[data-pl420]').length===4&&D.querySelectorAll('[data-cm420^="f4:"]').length===4,'quatro melodias para ouvir e escolher');
 T(JSON.stringify(U.mel420(0))!==JSON.stringify(U.mel420(1)),'as melodias são diferentes entre si');
 p.prof='bardo'; U3.open('vila','cronica'); D.querySelector('[data-cm420="f4:2"]').click(); T(Hs.f.fr4===2,'a vila escolhe a 4ª frase');
 // fundir o sino tira o final A
 p.bag.barras=10; U3.open('vila','cronica'); const fb=D.querySelector('[data-cm420="sse"]'); T(!!fb,'aparece Fundir o sino'); fb.click(); T(Hs.f.sse&&p.bag.barras===5,'fundir gasta 5 barras e faz o Sino dos Sete Elos'); T(!U.okFin420('A'),'com os elos fundidos, o final A sai do voto');
 // vigília
 setDH(20,14); U3.open('vila','cronica'); D.querySelector('[data-cm420="vg"]').click(); T(Hs.f.vgd===20,'o dono da sala marca a vigília para esta noite');
 setDH(20,21); U.vgTick420(); T(U.vgOn420()&&Hs.f.vg1,'às 21h a vigília começou');
 const fr=V.u405.fire405(); p.x=fr.x; p.y=fr.y+1; p.po160='dancar'; U.vgTick420(); T((Hs.f.coro|0)>=3,'dançar perto da fogueira enche o Coro',Hs.f.coro);
 Hs.f.vgt-=.07; U.vgTick420(); T(S.animals.some(a=>a.cr420),'um tremor solta pesadelos perto da praça');
 setDH(20,22.5); U.vgTick420(); T(ids().includes('c24v')&&U.visits420().length>=4,'as visitas chegam (Curupira, Saci, Boto, vulcão)');
 // dar o C também: Ilha Calma e Guardião Ancestral
 if(!U.gd()){ const id=Math.max(0,...Object.keys(S.blds).map(Number))+1; S.blds[id]={id,type:'mon_guardiao',x:S.center.x-5,y:S.center.y-5,w:2,h:2,done:true,gd170:{xp:0}}; }
 const gb=U.gd(); T(!!(gb&&gb.gd170),'há santuário do Guardião'); if(gb&&gb.gd170) gb.gd170.xp=500; S.joy=80; T(U.okFin420('C'),'com Ilha Calma e Guardião Ancestral, o C fica pronto',JSON.stringify(U.req420().C.filter(x=>!x[0])));
 setDH(21,0.2); U.vgTick420(); T(ids().includes('c24b')&&Hs.f.vk==='ef','à meia-noite, a cena da praça e o voto do final');
 const opts=U.V().ef.o.map(o=>o[0]).join(); T(opts==='C,B','só entram os finais prontos, o mais cauteloso primeiro (A saiu com o sino fundido)',opts);
 U3.open('vila','cronica'); const vb=D.querySelector('[data-vt406="1"]'); T(!!vb,'botão de voto na Crônica'); if(vb) vb.click(); T(Hs.f['v_'+p.id]===1,'Ana vota no B');
 setDH(21,6); U.vgTick420(); T(Hs.f.vgok&&Hs.f.fin==='B','ao amanhecer a vigília fecha e vale o final B',Hs.f.fin); T(!S.animals.some(a=>a.cr420),'os pesadelos somem com o sol');
 U3.hsTick403(); T(U3.CH403[Hs.c].id==='c25','“A Vila Canta” fechou'); U3.hsTick403(); U3.hsTick403();
 T(Hs.c===i24+2,'“O Despertar” fechou'); T(ids().includes('c25a')&&ids().includes('c25f'),'a cena do Despertar e a do final B'); T(Hs.pg.some(x=>x[0]==='fimB')&&Hs.pg.some(x=>x[0]==='irmas'),'páginas do final B e da carta das Irmãs');
 T(U.som()[0]==='Lumiar'&&U.som()[1],'Lumiar fica sempre na carta');
 T((S.marcos||[]).some(m=>/Marco do Despertar/.test(m.txt)),'o Marco do Despertar com os nomes'); T(U.hd()==='LUMIAR VOLTOU','a manchete da Gazeta é LUMIAR VOLTOU'); T(Hs.f.patr!=null||!Object.keys(Hs.w||{}).length,'Patrono da Guilda');
 T(U.headOn420(),'a cabeça dela aparece no horizonte ao amanhecer');
 U3.open('vila','cronica'); h=D.getElementById('sheetBody').innerHTML; T(/O primeiro ciclo terminou/.test(h)&&/Lumiar voltou/.test(h),'a Crônica fecha o primeiro ciclo');
 // final C e final D pela regra
 const F=Hs.f; delete F.ef; F.fin=null; F.sse=1; T(U.fin420(F)==='C','sem voto vale C antes de B quando os dois estão prontos',U.fin420(F));
 const save={...F}; F.e2='longe'; F.sino=0; F.sse=0; F.mart=0; T(U.fin420(F)==='D','sem nenhum final pronto, vale o D');
 F.fin='D'; U.apply420(Hs); T(F.dre===(S.day|0)+16,'no final D a vila pode tentar de novo em 16 dias'); S.day+=16; U.retry420(); T(U3.CH403[Hs.c].id==='c21'&&!F.fin,'16 dias depois, o ato V recomeça no capítulo 21');
 void save; T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t420: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
