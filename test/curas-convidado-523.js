// Parte 523: curas, chefe que levanta, elite marcada e mortes conferidas para o convidado. Roda sem navegador. Uso: node test/curas-convidado-523.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const ops=[], died=[], marks=[], sent=[], POST=[];
const C=load(['523'],{role:'guest',NET:{hostPeer:'H'},DG:null,MON:{urso:{},esqueleto:{}},remoteCtrl:new Map([[7,'P']]),sh:{ani:new Map()},
  window:{__vila:{u521:{q521:o=>ops.push(o)},u458:{POST458:POST},u497:{mark497:a=>marks.push(a.id)}}},
  monMax:()=>20, floatText(){}, burst63(){}, sendSt(){ C.netEmit('st',{a:[]}); }, netEmit:(t,m)=>sent.push([t,m]),
  onSt(m){ for(const r of (m.data.a||[])){ const a=C.S.animals.find(o=>o.id===r[0]); if(a&&r[4]<a.hp) a.hp=r[4]; C.sh.ani.set(r[0],r[4]); } },
  monDie(a,k){ died.push(a.id); if(C.role==='host'&&a.kind==='esqueleto'&&a.boss&&!a.rv481){ a.rv481=1; a.hp=8; } },
  applyHit(d){ const p=C.me(); p.hurt=C.S.t+1; }, onGuestDiff(m){ C.__og=m.data; }, runAs520:(g,f)=>f()},FILE);
const U=C.window.__vila.u523; ok('carregou',!!U&&POST.length===1);
ok('pura: cura só sobe sem golpe recente',U.heal523(5,8,0,5000)&&!U.heal523(5,8,4000,5000)&&!U.heal523(8,5,0,5000));
// convidado: vida que sobe
const a={id:1,kind:'urso',x:5,y:5,hp:4}; C.S.animals=[a]; C.sh.ani.set(1,4); C.__now=10000;
C.onSt({peer:'H',data:{a:[[1,5,5,9,9]]}}); ok('cura de quem hospeda aparece',a.hp===9&&C.sh.ani.get(1)===9);
POST[0]({a,dg:false}); a.hp=6; C.__now=10500; C.onSt({peer:'H',data:{a:[[1,5,5,9,9]]}}); ok('não desfaz o golpe que o convidado acabou de dar',a.hp===6);
a.hp=5; C.sh.ani.set(1,7); C.__now=20000; C.onSt({peer:'H',data:{a:[[1,5,5,9,9]]}}); ok('nem dano ainda não enviado',a.hp===5);
C.onSt({peer:'Z',data:{a:[[1,5,5,9,20]]}}); ok('de outro não vale',a.hp===5);
C.onSt({peer:'H',data:{a:[],rv523:[2],nm523:{1:3}}}); ok('sem erro com listas',true);
// chefe que levanta
const b={id:2,kind:'esqueleto',boss:1,x:6,y:6,hp:0}; C.S.animals.push(b); C.monDie(b,{id:7});
ok('na tela do convidado ele levanta sem prêmio',b.rv481===1&&b.hp===8&&died.length===0&&ops.some(o=>o[0]==='rv'&&o[1]===2));
C.monDie(b,{id:7}); ok('na segunda queda vale',died.length===1);
const n={id:3,kind:'urso',hp:5,nem497:{nick:'Cicatriz',n:1}}; C.S.animals.push(n); C.onSt({peer:'H',data:{a:[],rv523:[2],nm523:{3:2}}}); ok('nível do marcado chega',n.nem497.n===2);
// elite derruba convidado
const p={id:7,x:5,y:5,hurt:0}; C.me=()=>p; C.S.t=1; C.applyHit(3,{r520:1,id:9,elite:1}); ok('elite que derrubou vira pedido de marca',ops.some(o=>o[0]==='mk'&&o[1]===9));
// quem hospeda
C.role='host'; C.S.ents=[{id:7,x:5,y:5}]; const B2={id:20,kind:'esqueleto',boss:1,x:6,y:5,hp:3}, E={id:21,kind:'urso',elite:1,x:5,y:6,hp:4}, F={id:22,kind:'urso',x:60,y:60,hp:4}; C.S.animals=[B2,E,F]; died.length=0;
C.onGuestDiff({peer:'P',data:{cb521:[['rv',20],['mk',21],['mk',22]],k:[22,21,99]}});
ok('chefe levanta em quem hospeda',B2.rv481===1&&died[0]===20);
ok('elite marcado',marks.length===1&&marks[0]===21);
ok('morte de longe não vale',C.__og.k.length===2&&!C.__og.k.includes(22));
C.onGuestDiff({peer:'P',data:{cb521:[['rv',20]]}}); ok('chefe não levanta duas vezes',died.length===1);
C.sendSt(); ok('chefe que levantou e marcado vão no pacote',sent[0][1].rv523&&sent[0][1].rv523[0]===20);
ok('versão',C.VER214==='523');
report('curas e chefe do convidado 523');
