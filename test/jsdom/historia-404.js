// Parte 404. Sem navegador: npm i jsdom e depois node test/jsdom/historia-404.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000); const U=V.u404, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl);
 // quem vê
 T(U.scWho404(null,0,false)==='ver'&&U.scWho404({x:1,y:1},5,false)==='ver'&&U.scWho404({x:1,y:1},20,false)==='aviso'&&U.scWho404({x:1,y:1},5,true)==='faixa','perto vê, longe recebe aviso, com perigo vira faixa');
 // narrador nos três tons
 S.narr='bobo'; let L=U.scLines404('narr0','Ana'); T(L.length===1&&/Bem-vindos a /.test(L[0][1])&&L[0][1].includes(S.name),'narrador no tom da vila e com o nome da vila',L);
 S.narr='drama'; L=U.scLines404('narr0'); T(/seis almas/.test(L[0][1]),'tom dramático');
 // caixa de fala
 T(U.dlgOpen404('cord_pro')&&!D.getElementById('dlg404').hidden&&/Seis pessoas e uma brasa/.test(D.getElementById('dlg404').textContent),'abre a caixa de fala com o cordel');
 D.querySelector('#dlg404 [data-dlg404="ok"]').click(); T(D.getElementById('dlg404').hidden&&!U.DLG(),'fecha no fim');
 U.SC404.tst={t:'Teste',l:[['viz','Primeira fala'],['narr','Segunda fala']]}; U.dlgOpen404('tst'); T(/Primeira fala/.test(D.getElementById('dlg404').textContent)&&D.querySelector('#dlg404 [data-dlg404="pular"]'),'página 1 com Pular');
 D.querySelector('#dlg404 [data-dlg404="ok"]').click(); T(/Segunda fala/.test(D.getElementById('dlg404').textContent)&&/2 de 2/.test(D.getElementById('dlg404').textContent),'Continuar vai para a próxima página');
 U.dlgOpen404('tst'); D.querySelector('#dlg404 [data-dlg404="pular"]').click(); T(D.getElementById('dlg404').hidden,'Pular fecha');
 // cena vai para a fila uma vez só, e cada aparelho mostra
 U.resetSeen(); U.scWatch404(); T(U.hsScene404('tst',null)===true,'anfitrião dispara a cena'); T(U.hsScene404('tst',null)===false,'a mesma cena não se repete na vila');
 U.scWatch404(); T(U.DLG()&&U.DLG().id==='tst','a cena aparece para quem está na vila',U.DLG()); U.dlgClose404();
 T(U.scSeen404().includes('tst')&&/Rever/.test(U.scHTML404()),'a Crônica lista a cena para rever');
 // longe: só aviso
 U.SC404.tst2={t:'Algo no farol',l:[['narr','x']]}; U.hsScene404('tst2',{x:p.x+40,y:p.y}); U.scWatch404(); T(!U.DLG(),'longe não abre a caixa');
 // perto, com câmera
 U.SC404.tst3={t:'Perto',cam:1,l:[['narr','y']]}; U.hsScene404('tst3',{x:p.x+3,y:p.y}); U.scWatch404(); T(U.DLG()&&U.DLG().id==='tst3'&&U.camOv404(),'perto abre a caixa e a câmera desliza',U.camOv404()); U.dlgClose404();
 // motor: o cordel toca quando o prólogo fecha, e o narrador quando um ato abre
 S.hs403=null; S.stock.madeira=0; S.stock.pedra=0; U3.hsTick403(); S.stock.madeira=30; S.stock.pedra=30; U3.hsTick403(); await H.sleep(1800);
 T((S.hs404q||[]).some(x=>x.id==='cord_pro'),'o Bardo canta quando o capítulo fecha',S.hs404q);
 U3.open('vila','cronica'); const htm=D.getElementById('sheetBody').innerHTML; T(/Cordéis do Bardo/.test(htm)&&/Rever a história/.test(htm)&&!/Cenas para rever/.test(htm),'a Crônica guarda o cordel e as cenas');
 U3.CH403.push({id:'t1',act:1,t:'Ato 1 teste',x:'x',m:1,g:[{k:'k',n:1,t:'t',ty:'c',c:['zz']}]}); S.era=1; U3.hsTick403(); T((S.hs404q||[]).some(x=>x.id==='narr1'),'o narrador abre o ato novo',S.hs404q.map(x=>x.id));
 // manchete
 const J=U.jn(0,S.day+1,1); T(/Fogueira acesa/.test(J.head),'capítulo fechado vira manchete da Gazeta',J.head);
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t404: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
