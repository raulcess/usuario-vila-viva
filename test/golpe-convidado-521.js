// Parte 521: o golpe do convidado controla o monstro de quem hospeda. Roda sem navegador. Uso: node test/golpe-convidado-521.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'); const h=fs.readFileSync(FILE,'utf8');
const POST=[], sent=[], grid=new Map(), added=[];
const C=load(['521'],{role:'guest',remoteCtrl:new Map([[7,'P']]),MON:{javali:{},slime:{}},DG:null,gdT:0,
  window:{__vila:{u458:{POST458:POST},u493:{trait493:a=>a.tr},u492:{add492:(k,x,y)=>{ added.push(k); return {}; }}}},
  onGuestDiff(m){ C.__og=m; }, netEmit:(t,m)=>sent.push([t,m]), guestTick(){}, inb:()=>true, walk:()=>true, idx:(x,y)=>y*1000+x, animalGrid:grid,
  movMon245:(a,x,y)=>{ a.x=x; a.y=y; }, floatText(){}},FILE);
const U=C.window.__vila.u521; ok('carregou',!!U&&POST.length===2);
// convidado bate: primeiro e último da lista
const a={id:9,kind:'javali',x:10,y:10,hp:5}, b={id:10,kind:'slime',x:12,y:11,hp:3}, far={id:11,kind:'slime',x:30,y:30,hp:3}; C.S.animals=[a,b,far];
const c={p:{id:7},a,dg:false}; C.__now=1000; POST[0](c);
a.st458=2400; a.slow464=4000; a.x=11; a.po472=30; a.fl500=5000; a.fd500=1; b.st458=2000; // o que as outras partes fariam
POST[1](c);
ok('anota o monstro e o vizinho',U.Q521.length===2&&U.Q521[0][0]==='cb'&&U.Q521[0][1]===9&&U.Q521[1][1]===10,U.Q521);
const o=U.Q521[0][2]; ok('tonto, lento, puxado, postura e medo',o.st===1400&&o.sl===3000&&o.x===11&&o.po===30&&o.fl===4000&&o.fd===1,o);
ok('quem está longe fica de fora',!U.Q521.some(q=>q[1]===11));
C.netEmit('gd',{h:[[9,4]]}); ok('vai junto com o pacote',sent.length===1&&sent[0][1].cb521.length===2&&U.Q521.length===0);
U.q521(['cb',9,{st:1}]); C.gdT=.5; C.guestTick(.016); ok('sai sozinho se não houver mais nada',sent.length===2&&sent[1][1].cb521.length===1);
ok('na caverna não anota',(()=>{ const c2={p:{id:7},a,dg:true}; POST[0](c2); return !c2.s521; })());
// pura
ok('limites',(()=>{ const r=U.clamp521({st:99999,dn:-5,sl:'x',fl:4000,po:500,ar:-3,x:1.5,y:2}); return r.st===3000&&!r.dn&&!r.sl&&r.fl===4000&&r.po===100&&r.ar===0&&r.x==null; })());
// quem hospeda aplica
C.role='host'; C.S.ents=[{id:7,x:10,y:12}]; const A={id:9,kind:'javali',x:10,y:10,hp:5}, Bb={id:12,kind:'slime',x:11,y:11,hp:3,boss:1}, Ch={id:13,kind:'slime',x:9,y:12,hp:3,tr:'chamador'}; C.S.animals=[A,Bb,Ch]; grid.set(C.idx(10,10),A);
C.__now=5000; C.onGuestDiff({peer:'P',data:{cb521:[['cb',9,{st:1400,sl:3000,x:11,y:10,po:30,fl:4000,fd:1,an:1}],['cb',12,{st:3000,x:12,y:11}],['ca',13],['ca',13],['cb',9,{dn:99999}]]}});
ok('monstro fica tonto e lento no mundo de verdade',A.st458>=6400&&A.slow464===8000&&A.bite>=1.4);
ok('e anda para onde foi puxado',A.x===11&&grid.get(C.idx(11,10))===A&&!grid.has(C.idx(10,10)));
ok('medo, raiva e queda (com limite)',A.fl500===9000&&A.fd500===1&&A.angry===6&&A.down472===8000&&A.po472===0);
ok('chefe não fica tonto nem é empurrado',!Bb.st458&&Bb.x===11);
ok('chamou ajuda uma vez só',added.length===2&&Ch.ca493===1);
ok('passa para o original',C.__og&&C.__og.peer==='P');
C.S.animals.push({id:20,kind:'slime',x:40,y:40,hp:3}); C.onGuestDiff({peer:'P',data:{cb521:[['cb',20,{st:1000}]]}}); ok('longe do convidado não vale',!C.S.animals[3].st458);
C.onGuestDiff({peer:'X',data:{cb521:[['cb',9,{sl:3000,x:12,y:10}]]}}); ok('de quem não é convidado não vale',A.x===11);
ok('guardas do convidado tiradas',!/if\(role==='guest'&&!c\.dg&&F\.fx!=='vida'/.test(h)&&!/a=c\.a; if\(role==='guest'&&!c\.dg\) return;/.test(h)&&/Q\.q521\(\['ca',a\.id\]\)/.test(h));
ok('versão',C.VER214==='521');
report('golpe do convidado 521');
