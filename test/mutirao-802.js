// Parte 802: a força dos jogadores. Uso: node test/mutirao-802.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('mais jogadores pesam mais',J(`[0,1,5,10,20].map(pace802)`).every((v,i,a)=>!i?v===0:v>a[i-1]*1.5||i===1));
  ok('a era nunca vem antes de um terço',J(`[era802(30,15,0),era802(30,15,3),era802(30,15,50),era802(30,9,50)]`).join()==='15,12,10,9');
  E(`lobby=false; auto=false; S.mt802=null; window.A=S.ents.find(e=>e.id!==S.ctrl&&!(PROF[e.prof]||{}).child); remoteCtrl.set(A.id,'t1'); window.B=S.ents.find(e=>e.id!==S.ctrl&&e!==A); lastInput=performance.now(); tick802(); 0`);
  E(`A.sk=Object.assign({},A.sk,{lenhador:(A.sk&&A.sk.lenhador||0)+50}); B.sk=Object.assign({},B.sk,{lenhador:(B.sk&&B.sk.lenhador||0)+500}); tick802(); 0`);
  ok('o trabalho do jogador conta e o do morador não',Math.round(J(`S.mt802.p`))===50&&J(`Object.keys(S.mt802.by).length`)===1);
  E(`A.sk.lenhador+=5000; tick802(); 0`); ok('um só não passa do limite do dia',Math.round(J(`S.mt802.p`))===240);
  E(`day802(); 0`); ok('vira um jogador ativo',J(`[S.mt802.n,S.mt802.f]`).join()==='1,0.06'); ok('obra mais rápida',Math.abs(J(`build802()`)-1.05)<1e-9);
  E(`S.mt802.p=need802(0)-1; A.sk.lenhador+=20; tick802(); 0`); ok('mutirão pronto',J(`[lv802('estrada'),S.mt802.H.length,S.mt802.H[0].ids[0]===A.id]`).join()==='1,1,true'); ok('o próximo é outro',J(`S.mt802.k`)!=='estrada');
  E(`S.mt802.H[0].ids.push(S.ctrl); window.m0=me().bag.moedas|0; claim802(); claim802(); 0`); ok('prêmio uma vez só',J(`(me().bag.moedas|0)-m0`)===45);
  E(`S.mt802.L.caixa=2; S.mt802.L.deposito=1; S.mt802.L.despensa=1; window.c0=S.stock.moedas|0; day802(); 0`); ok('ganhos do dia',J(`(S.stock.moedas|0)-c0`)===40);
  ok('dia sem ninguém não anda nem perde',J(`(()=>{ const f=S.mt802.f; remoteCtrl.clear(); auto=true; day802(); day802(); return S.mt802.n===0&&S.mt802.f===f; })()`));
  E(`MK802.forEach(k=>S.mt802.L[k]=5); 0`); ok('tudo no máximo não quebra',J(`(()=>{ add802(me(),50); return typeof html802(me())==='string'; })()`));
  E(`S.mt802.L={estrada:2}; window.R96=JSON.stringify(snapshot()); loadFrom(R96); 0`); ok('save guarda',J(`lv802('estrada')`)===2);
  ok('save estragado não quebra',J(`(()=>{ const q=clean802({f:'x',L:{estrada:99,zz:3},b:{a:1},H:[{k:'zz'},null],by:{'1':null}}); return [q.f,q.L.estrada,Object.keys(q.L).length,q.H.length]; })()`).join()==='0,5,1,0');
  ok('save antigo abre',J(`(()=>{ const d=JSON.parse(R96); delete d.mt802; return loadFrom(JSON.stringify(d))&&!S.mt802&&build802()===1; })()`));
  ok('painel e guia',J(`metasHTML(me()).includes('Mutirão dos jogadores')&&help744().includes('Mutirão dos jogadores')`)); step(5);
});
