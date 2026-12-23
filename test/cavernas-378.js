// Parte 378: cavernas, ilhas e regiões lembram o que foi pego; baú do chefe paga uma vez. Roda sem navegador. Uso: node test/cavernas-378.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const H={}; let saves=0;
// andar de mentira: sempre igual para o mesmo dia (como o dgGen de verdade)
const gen=(floor)=>({obj:new Map([[10,{k:'chest'}],[11,{k:'ore'}],[12,{k:'fonte'}],[13,{k:'down'}],[14,{k:'torch'}]]),mon:[{id:1,kind:'slime',hp:3},{id:2,kind:'slime',hp:3},{id:9,kind:'rei',hp:30,boss:true}],floor});
const C=load(['378'],{
  CAD:{cav:{}}, cadSave(){ saves++; }, setTimeout(f){ f(); }, addEventListener(){},
  dgFloor(n){ Object.assign(H.C.DG,gen(n),{floor:n}); },
  dgExit(){ H.C.DG=null; }, dgFaint(){ H.C.DG=null; },
  islEnter176(p,I){ H.C.DG=Object.assign({isl:I,ci:{t:1,key:'isl'+I.id},floor:1},gen(1)); },
  rgGo279(id){ H.C.DG=Object.assign({reg:id,ci:{t:1,key:'r-'+id},floor:1},gen(1)); return true; }
},process.argv[2]); H.C=C;
const U=C.window.__vila.u378;
const enter=()=>{ C.DG={ci:{t:1,key:'7,9',x:7,y:9},floor:1,loot:{}}; C.dgFloor(1); };
enter(); ok('primeira visita: tudo no lugar',C.DG.obj.size===5&&C.DG.mon.length===3);
C.DG.obj.get(10).k='chesto'; C.DG.obj.delete(11); C.DG.obj.get(12).k='fonteo'; C.DG.mon.splice(0,1);
C.dgExit(); ok('sair grava',saves===1&&Object.keys(C.CAD.cav.m378).length===1);
enter(); const D=C.DG;
ok('baú continua aberto',D.obj.get(10).k==='chesto');
ok('minério quebrado não volta',!D.obj.has(11));
ok('fonte usada continua usada',D.obj.get(12).k==='fonteo');
ok('escada e tocha ficam',D.obj.get(13).k==='down'&&D.obj.get(14).k==='torch');
ok('monstro morto não volta',!D.mon.some(m=>m.id===1)&&D.mon.some(m=>m.id===2));
ok('chefe não é tocado pela memória',D.mon.some(m=>m.boss));
ok('toast avisa',C.__toasts.some(t=>/já passou por aqui/.test(t)));
D.mon.splice(0,1); C.dgFloor(2); ok('descer grava o andar 1',C.CAD.cav.m378['c7,9/1'].m.length===2);
ok('andar 2 é novo',C.DG.obj.size===5&&C.DG.floor===2);
C.dgFloor(1); ok('voltar ao andar 1 mantém',C.DG.mon.filter(m=>!m.boss).length===0);
C.dgExit();
C.S.day=6; enter(); ok('dia seguinte: andar novo cheio',C.DG.obj.get(10).k==='chest'&&C.DG.obj.has(11)&&C.DG.mon.length===3);
C.dgExit(); ok('memória velha é limpa',!Object.keys(C.CAD.cav.m378).some(k=>C.CAD.cav.m378[k].d<6));
// dia que muda durante a visita não estraga o andar novo
enter(); C.DG.obj.delete(11); C.S.day=7; C.dgExit(); enter(); ok('virar o dia dentro da caverna não apaga minério do dia novo',C.DG.obj.has(11)); C.dgExit();
// desmaio também grava
enter(); C.DG.obj.get(10).k='chesto'; C.dgFaint({}); enter(); ok('desmaiar grava',C.DG.obj.get(10).k==='chesto'); C.dgExit();
// ilhas: período de 2 dias
C.S.day=8; C.islEnter176({},{id:3}); C.DG.obj.get(10).k='chesto'; C.DG.mon.splice(0,1); C.dgExit();
C.islEnter176({},{id:3}); ok('ilha lembra o baú',C.DG.obj.get(10).k==='chesto'&&C.DG.mon.length===2); C.dgExit();
C.S.day=9; C.islEnter176({},{id:3}); ok('ilha: mesmo par de dias ainda lembra',C.DG.obj.get(10).k==='chesto'); C.dgExit();
C.S.day=10; C.islEnter176({},{id:3}); ok('ilha: dois dias depois volta cheia',C.DG.obj.get(10).k==='chest'); C.dgExit();
// regiões
C.rgGo279('dunas'); C.DG.obj.delete(11); C.dgExit(); C.rgGo279('dunas'); ok('região lembra o minério',!C.DG.obj.has(11)); C.dgExit();
// expedição não usa memória
C.DG={exp:'x',ci:{xp:1},floor:1}; C.dgFloor(1); C.DG.obj.delete(11); C.dgExit(); C.DG={exp:'x',ci:{xp:1},floor:1}; C.dgFloor(1); ok('expedição fica como era',C.DG.obj.has(11));
// baú do chefe
const ln=C.html.split('\n').find(l=>l.includes("if(t.k==='chest'&&t.o.boss)"));
ok('baú do chefe sai antes do baú comum',/bossChest152\(p,t\);[^\n]*t\.o\.k='chesto';[^\n]*return; \}/.test(ln));
report('cavernas 378');
