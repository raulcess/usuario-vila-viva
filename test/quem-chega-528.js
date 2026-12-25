// Parte 528: escolher quem chega. Roda sem navegador. Uso: node test/quem-chega-528.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const req=[]; let nid=100, ints=0; const ar=['pescador','pedreiro','oleiro','pescador','bardo'];
const C=load(['528'],{ PROF:{lenhador:{shirt:'#a00'},pescador:{shirt:'#00a'},pedreiro:{shirt:'#aaa'},oleiro:{},bardo:{},crianca:{child:true}}, PROF_WEIGHT:{lenhador:1,pescador:1,pedreiro:1,oleiro:1,bardo:1}, PROF_NEEDS:{oleiro:'olaria'}, hasDone:t=>false,
  TRAITS:[{n:'Trabalhador',d:'trabalha mais rápido'},{n:'Alegre',d:'anima a vila'}], pickProf:()=>ar.shift()||'lenhador', pick:a=>a[0], pop:()=>10, esc:x=>String(x), lvlOf:()=>5, profLabel:e=>({lenhador:'Lenhador',pescador:'Pescador',pedreiro:'Pedreiro',bardo:'Bardo'})[e.prof]||e.prof,
  walk:()=>true, nearestWalk:(x,y)=>({x,y}), newId:()=>++nid, blds:()=>[{type:'estalagem',done:true,x:30,y:30,w:3,h:2}], permOf89:()=>1, entOf:id=>C.S.ents.find(e=>e.id===id), opRate89:()=>true, reqQ:req,
  spawnVillager:(prof,x,y,age)=>{ const e={id:++nid,name:'N'+nid,prof,trait:nid%2,age:age??25,x,y,sn:'Silva'}; C.S.ents.push(e); return e; },
  newDay(){ const e=C.spawnVillager(C.pickProf(),C.S.center.x,C.S.center.y+2); C.addLog(`${e.name} chegou à vila e vai trabalhar como pescador.`); C.toast(`${e.name} chegou à vila!`); C.spawnVillager('crianca',C.S.center.x,C.S.center.y+1,0); },
  governoHTML:()=>'<p>gov</p>', bldAction:()=>'base', reqApply:()=>'base', META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:raw=>JSON.parse(raw), setInterval:()=>ints++, renderSheet(){}, VER214:'527' },process.argv[2]);
C.S.center={x:20,y:20}; C.S.ents=[{id:1,name:'Raul',prof:'lenhador'},{id:2,name:'Ana',prof:'lenhador'}]; C.S.ctrl=1; C.S.day=5; C.S.name='Vila Teste';
const U=C.window.__vila.u528;
C.newDay();
ok('a pessoa que ia chegar vira candidata (não entra sozinha)',C.S.cand528&&C.S.cand528.L.length===3&&!C.S.ents.some(e=>e.prof==='pescador'),C.S.cand528);
ok('nascimento continua normal',C.S.ents.some(e=>e.prof==='crianca'));
ok('três ofícios diferentes, sem ofício que precisa de prédio que não existe',new Set(C.S.cand528.L.map(e=>e.prof)).size===3&&!C.S.cand528.L.some(e=>e.prof==='oleiro'));
ok('não avisa que chegou: avisa que tem gente querendo morar',!C.__logs.some(t=>/chegou à vila/.test(t))&&C.__logs.some(t=>/querem morar/.test(t))&&!C.__toasts.some(t=>/chegou/.test(t)));
{ const H=C.governoHTML({id:1,name:'Raul'}); ok('governo mostra os candidatos com jeito e ofício',/Quem quer morar aqui/.test(H)&&/Trabalhador|Alegre/.test(H)&&/data-b="ch528:2"/.test(H)&&/Ninguém/.test(H)&&/<p>gov<\/p>/.test(H)); }
ok('não pede de novo enquanto espera',(()=>{ const n=C.S.ents.length; C.newDay(); return C.S.cand528.d===5&&C.S.ents.length>=n+1; })());
C.S.day=5;
const pick2=C.S.cand528.L[1]; ok('escolher põe a pessoa na porta da estalagem',U.choose528(1,'Raul')===true&&C.S.ents.some(e=>e.name===pick2.name&&e.x===31&&e.y===32)&&!C.S.cand528&&C.__logs.some(t=>t.includes(pick2.name+' chegou à vila')&&/Raul escolheu/.test(t)));
ar.push('pescador','pedreiro','bardo'); C.S.ents=C.S.ents.filter(e=>e.prof!=='crianca'); C.S.day=6; C.newDay(); const first=C.S.cand528.L[0];
C.S.day=7; C.newDay(); ok('sem escolha até o dia seguinte, a vila fica com quem faz mais falta',C.S.ents.some(e=>e.name===first.name)&&C.__logs.some(t=>/a vila escolheu/.test(t)));
C.S.cand528={d:7,L:[{name:'X',prof:'lenhador'}]}; ok('dá para recusar todos',U.choose528(-1,'Raul')===true&&!C.S.cand528);
C.S.cand528={d:7,L:[{name:'X',prof:'lenhador',id:500}]}; C.role='guest'; C.bldAction('ch528:0',{id:7,name:'Visita'}); ok('convidado comum não escolhe',req.length===0&&C.__toasts.some(t=>/Só quem hospeda/.test(t)));
C.permOf89=()=>2; C.bldAction('ch528:0',{id:7,name:'Gestor'}); C.role='solo'; ok('gestor convidado pede ao anfitrião',JSON.stringify(req[0])==='["ch528",0]');
C.S.ents.push({id:7,name:'Gestor',prof:'lenhador'}); C.reqApply(['ch528',0],7); ok('anfitrião aplica a escolha do gestor',!C.S.cand528&&C.S.ents.some(e=>e.name==='X'));
ok('sincroniza e salva',C.META.includes('cand528')&&(()=>{ C.S.cand528={d:3,L:[{name:'Y',prof:'pescador'},{name:'Z',prof:'crianca'}]}; const d=C.snapshot(); C.S.cand528=null; C.loadFrom(JSON.stringify(d)); return C.S.cand528&&C.S.cand528.L.length===1; })());
ok('versão',C.VER214==='528');
report('quem chega 528');
