// Parte 369: criaturas novas nascem antes do teto de monstros. Roda sem navegador.
// Uso: node test/teto-369.js [caminho/vila-viva.html]
const {load,report}=require('./_criaturas');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const P=[]; for(let i=347;i<=369;i++) P.push(String(i)); const C=load(P,process.argv[2]);
const CAP=10; C.CAP206=CAP; C.MON.javali={n:'Javali'}; const sp0=C.spawnMon; C.spawnMon=k=>C.S.animals.length>=CAP?null:sp0(k);
// os antigos enchem o teto quando chegam primeiro
C.__baseDay=()=>{ for(let i=0;i<20;i++) C.spawnMon('javali'); };
C.S.day=20; C.S.season=0; C.__r=0; C.S.animals=[]; C.monDaily();
const novos=C.S.animals.filter(a=>a.kind!=='javali').length, ant=C.S.animals.filter(a=>a.kind==='javali').length;
ok('com o teto, criaturas novas ainda nascem',novos>0,C.S.animals.map(a=>a.kind));
ok('novas ficam em até 40% do teto (mais as guardas dos ninhos)',novos>=1&&C.S.animals.filter(a=>C.MON[a.kind]&&C.MON[a.kind].rar!=null&&a.kind!=='formiga'&&a.kind!=='vespa').length<=4,{novos});
ok('os antigos ocupam o que sobra',ant>0,{novos,ant});
const R=C.window.__vila.u369.room369; ok('vagas para novas: 40% do teto menos as que já existem',R(40,0)===16&&R(40,10)===6&&R(40,30)===0);
C.role='guest'; C.S.animals=[]; C.monDaily(); ok('convidado não faz nascer criatura nova',C.S.animals.every(a=>a.kind==='javali')); C.role='solo';
C.S.day=1; C.S.animals=[]; C.__baseDay=null; C.monDaily(); ok('no 1º dia nada nasce',!C.S.animals.length);
const html=C.html; ok('bloco antes da releitura do save',html.indexOf('// ===== Parte 369:')>0&&html.indexOf('// ===== Parte 369:')<html.indexOf('// ===== Parte 284: save que falhava'));
const O=C.window.__vila.u369.order369, ord=Object.keys(C.window.__vila.u346.SP346);
ok('de estação nascem primeiro, depois as mais raras',ord.indexOf('urso_polar')<ord.indexOf('caranguejo')&&ord.indexOf('mamute')<ord.indexOf('foca')&&ord.indexOf('grifo')<ord.indexOf('porco_espinho'),ord);
ok('ordem pura',O({a:{},b:{season:[1]},c:{}},{a:{rar:0},b:{rar:0},c:{rar:3}}).join()==='b,c,a');
report('teto 369',n,t);
