// Parte 403. Sem navegador: npm i jsdom e depois node test/jsdom/historia-403.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000); const U=V.u403, S=V.S, p=S.ents.find(e=>e.id===S.ctrl);
 // limpeza do que vem de fora
 let q=U.hsClean403({c:'2',d:{madeira:'5','<x>':9,pedra:-3},w:{0:[1,'2',0]},nm:[['<b>Bia</b>']],pg:[['pro',3],['xx',1]],rw:[{k:'pro:1',e:'1',m:99999}],off:1});
 T(q.c===2&&q.d.madeira===5&&!('pedra' in q.d)&&!('<x>' in q.d)&&q.w[0].join()==='1,2'&&q.nm[0][0]==='bBia/b'&&q.pg.length===1&&q.rw[0].m===500&&q.off===1,'limpa o que vem de fora',q);
 T(U.hsClean403(null).c===0&&U.hsClean403([1]).c===0,'save sem história começa do prólogo');
 // prólogo começa e fecha pelo armazém
 S.stock.madeira=0; S.stock.pedra=0; S.hs403=null; U.hsTick403(); let Hs=U.hs403();
 T(Hs.c===0&&Hs.st>0,'o prólogo começa sozinho',Hs);
 T(U.hsChip403()&&/História: A Primeira Fogueira/.test(U.hsChip403().t),'cartão do alto mostra o capítulo',U.hsChip403());
 S.stock.madeira=20; S.stock.pedra=12; U.hsTick403(); T(Hs.c===0&&Hs.d.madeira===20&&Hs.d.pedra===12,'metas do armazém andam',Hs.d);
 S.stock.pedra=25; U.hsTick403(); T(Hs.c===1&&Hs.k[0]>0&&Hs.nm[0][0]==='Ana','fecha o prólogo com o dia e quem ajudou',{c:Hs.c,k:Hs.k,nm:Hs.nm});
 T(Hs.pg.some(x=>x[0]==='pro')&&Hs.pg.some(x=>x[0]==='anel'),'libera as páginas da Crônica',Hs.pg);
 T(Hs.rw.some(r=>r.e===p.id&&r.m===15),'deixa 15 moedas para quem ajudou',Hs.rw);
 const m0=p.bag.moedas|0, f0=p.fame|0; U.hsClaim403(); T((p.bag.moedas|0)===m0+15&&(p.fame|0)>f0,'quem ajudou recebe no próprio aparelho',[m0,p.bag.moedas]);
 U.hsClaim403(); T((p.bag.moedas|0)===m0+15,'não recebe duas vezes');
 // capítulo de teste com meta de contador e porta por era
 U.CH403.splice(1); // só o motor: tira os capítulos que as partes seguintes acrescentam
 U.CH403.push({id:'tst',act:1,t:'Teste',x:'x',m:5,open:()=>S.era>=1||S.day>=6?true:'Abre na Pequena vila ou no dia 6.',g:[{k:'caca',n:3,t:'Cace {n}',ty:'c',c:['caca'],sc:1}]});
 const era0=S.era, day0=S.day; S.era=0; S.day=2; U.hsTick403(); T(Hs.c===1&&!Hs.st,'capítulo espera a era ou o dia',Hs);
 T(/Abre na Pequena vila/.test(U.hsHTML403()),'a Crônica diz o que falta para começar');
 S.era=1; U.hsTick403(); T(Hs.st>0,'começa quando a vila cresce');
 U.cnt('caca',2); T(Hs.d.caca===2,'o Caderno conta para a história',Hs.d);
 U.req(['hs403',1,'caca',9],p.id); U.hsTick403(); T(Hs.c===2,'pedido do convidado conta e fecha o capítulo',Hs);
 U.req(['hs403',0,'caca',9],p.id); T(Hs.c===2&&!Hs.d.caca,'pedido de capítulo velho não conta',Hs.d);
 // convidado manda pedido em vez de gravar
 U.CH403.push({id:'tst2',act:1,t:'Teste 2',x:'x',m:5,g:[{k:'caca',n:5,t:'Cace {n}',ty:'c',c:['caca']}]}); U.hsTick403(); U.setRole('guest'); const n0=U.reqQ().length; U.cnt('caca',1); const last=U.reqQ()[U.reqQ().length-1]; U.setRole('solo');
 T(U.reqQ().length===n0+1&&last[0]==='hs403'&&last[1]===2&&last[2]==='caca'&&!Hs.d.caca,'convidado manda pedido ao anfitrião',last);
 T(U.hsN403({n:10,sc:1},3)===20&&U.hsN403({n:10},3)===10,'metas que crescem com quem joga');
 // Humor da Ilha e anel
 S.joy=70; let M=U.hsMood403(); T(M.pts>=2&&M.why.length>=1,'Humor da Ilha soma a felicidade',M);
 S.joy=20; M=U.hsMood403(); T(M.st==='Agitada','vila infeliz deixa a ilha agitada',M);
 T(U.hsRing403({c:0})===0&&U.hsRing403({c:999})>=1,'anel anda com os atos');
 // aba e desligar
 const html=U.hsHTML403(); T(/Crônica da Ilha/.test(html)&&/A Primeira Fogueira/.test(html)&&/class="ring403"/.test(html)&&/Desligar o modo história/.test(html),'aba mostra capítulos, anel e o ajuste do dono',html.replace(/<[^>]+>/g,' ').slice(0,200));
 Hs.off=1; const c1=Hs.c; U.CH403.push({id:'tst3',act:1,t:'T3',x:'x',m:1,g:[]}); U.hsTick403(); T(Hs.c===c1&&U.hsChip403()===null&&/desligado/.test(U.hsHTML403()),'desligado, nada acontece');
 Hs.off=0;
 // salvar e abrir
 const d=U.snap(); T(d.hs403&&d.hs403.c===Hs.c&&d.hs403.k[0]>0,'a história vai no save',d.hs403&&d.hs403.c);
 // menu Vila abre a Crônica
 U.open('vila','cronica'); const D=w.document; T(D.querySelector('#tabs [data-tab="cronica"]')&&/Crônica da Ilha/.test(D.getElementById('sheetBody').innerHTML)&&D.querySelector('#tabs [data-tab="cronica"]').getAttribute('aria-selected')==='true','menu Vila › Mundo e ajuda abre a Crônica',D.getElementById('tabs').innerHTML.slice(0,300));
 U.open('vila','estacoes'); T(D.querySelector('#tabs [data-tab="cronica"]')&&D.querySelector('#tabs [data-tab="estacoes"]').getAttribute('aria-selected')==='true','as outras abas de Mundo continuam');
 S.era=era0; S.day=day0;
 T(!errs.length,'sem erros',errs.slice(0,3));
 // fecha e abre a página de novo: a história volta do save
 const c2=Hs.c; U.save(); await H.sleep(300); const ls={}; for(let i=0;i<w.localStorage.length;i++){ const k=w.localStorage.key(i); ls[k]=w.localStorage.getItem(k); } close();
 const b=await H.load(process.argv[2],{ls}); await H.sleep(2500); const S2=b.w.__vila.S; T(S2.hs403&&S2.hs403.c===c2&&S2.hs403.pg.length>=2,'ao abrir de novo, a história continua de onde parou',S2.hs403&&S2.hs403.c); T(!b.errs.length,'sem erros ao abrir de novo',b.errs.slice(0,3));
 const r=T.res(); console.log(`t403: ${r.ok}/${r.n}`); b.close(); process.exit(r.ok===r.n?0:1); })();
