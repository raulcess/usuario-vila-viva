// Parte 524: animações, queda, boneco e Kraken para o convidado. Roda sem navegador. Uso: node test/animacoes-convidado-524.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const sent=[], corpses=[], grid=new Map(); let tick=null; const KR={pend:null};
const C=load(['524'],{role:'host',online:()=>true,NET:{hostPeer:'H'},MON:{urso:{},boneco477:{}},idx:(x,y)=>y*1000+x,animalGrid:grid,
  window:{__vila:{u502:{corpse502:a=>corpses.push(a.id)},u490:{KR490:KR,kraken490:(d,day,last,r)=>last==null},u477:{manage477(){}}}},
  sendSt(){ C.__seen=C.S.animals.map(a=>a.id); C.netEmit('st',{a:[]}); }, netEmit:(t,m)=>sent.push([t,m]), monDie(a){ C.__died=a.id; },
  onSt(m){ const d=m.data; if(!d.d){ const ids=new Set((d.a||[]).map(r=>r[0])); C.S.animals=C.S.animals.filter(a=>ids.has(a.id)); } },
  voyage176(){ return 'ok'; }, monStep(a){ a.stepped=(a.stepped|0)+1; }, setInterval:f=>{ tick=f; }},FILE);
const U=C.window.__vila.u524; ok('carregou',!!U);
ok('pura: marcas e volta',(()=>{ const a={wu502:true,lg502:900,up498:1500,down472:0,st458:1800,hid498:1}; const s=U.anim524(a,1000); const b={kind:'urso'}; U.put524(b,s,5000); return /w/.test(s)&&/l/.test(s)&&b.wu502&&b.lg502===5000&&b.up498===5500&&b.st458===5800&&b.hid498===1&&!b.down472; })());
// quem hospeda
C.__now=1000; const a={id:1,kind:'urso',wu502:true,down472:2500}, dm={id:2,kind:'boneco477',dummy477:1}, boss={id:3,kind:'urso',boss:1,wu502:true}; C.S.animals=[a,dm,boss];
C.sendSt(); ok('boneco fica fora do pacote e volta depois',!C.__seen.includes(2)&&C.S.animals.includes(dm));
ok('marcas vão no pacote (sem chefe)',sent[0][1].an524&&/d1500,/.test(sent[0][1].an524[1])&&!sent[0][1].an524[3]);
C.monDie(a); C.sendSt(); ok('morte vai no pacote',sent[1][1].dd524&&sent[1][1].dd524[0]===1&&C.__died===1);
// convidado
C.role='guest'; const g1={id:10,kind:'urso',hp:3,x:1,y:1}, g2={id:11,kind:'urso',hp:3}, d1={id:5,kind:'boneco477',dummy477:1,q477:4,x:3,y:3}; C.S.animals=[g1,g2,d1]; C.__now=8000;
C.onSt({peer:'H',data:{a:[[11,0,0,0,3]],dd524:[10],an524:{11:'wu400,'}}});
ok('morto por outro tomba em vez de sumir',corpses.includes(10)&&!C.S.animals.includes(g1));
ok('boneco do convidado continua (com número próprio)',C.S.animals.includes(d1)&&d1.id<0&&grid.get(C.idx(3,3))===d1);
ok('convidado vê urso em pé e encolhido',g2.wu502===true&&g2.up498===8400&&g2.an524===1);
C.onSt({peer:'H',data:{a:[[11,0,0,0,3]],d:1,an524:{}}}); ok('sem marca, volta ao normal',g2.wu502===false&&!g2.up498);
tick(); ok('boneco do convidado se mexe na tela dele',d1.stepped>=1);
C.voyage176({}, {d:3}); ok('Kraken pode subir para o convidado',KR.pend&&KR.pend.d===3);
KR.pend=null; C.voyage176({}, {d:3}); ok('não duas vezes no mesmo dia',KR.pend===null);
const h=fs.readFileSync(FILE,'utf8'); ok('boneco não some mais para o convidado',/if\(!p\)\{ mine\.forEach\(kill477\); return; \}/.test(h));
ok('versão',C.VER214==='524');
report('animações do convidado 524');
