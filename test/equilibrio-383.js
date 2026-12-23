// Parte 383: equilíbrio. Roda sem navegador. Uso: node test/equilibrio-383.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const C=load(['383'],{ ITEMS:{machado:{cost:{madeira:2},at:'fogueira'},armadura_mithril:{cost:{barra_mithril:4},lvl:3},espada:{cost:{aco:2},lvl:2},elmo_dragao:{cost:{escama_dragao:4},lvl:4},faca:{cost:{barras:1}}},
  lvMul371:L=>1+Math.max(0,Math.min(1.5,(L-10)/20)), auCost373:L=>5+L, go131Mult:n=>Math.pow(1.45,n), dayMul61:()=>({h:9,d:9}) },process.argv[2]);
const U=C.window.__vila.u383;
ok('era 0: só itens simples',U.dropOk383('machado',0)&&U.dropOk383('faca',0)&&!U.dropOk383('espada',0)&&!U.dropOk383('armadura_mithril',0));
ok('era 1: espada de aço',U.dropOk383('espada',1)&&!U.dropOk383('armadura_mithril',1));
ok('era 2: mithril ainda não',!U.dropOk383('armadura_mithril',2));
ok('era 3: mithril sim, dragão (nível 4) também',U.dropOk383('armadura_mithril',3)&&U.dropOk383('elmo_dragao',3));
ok('item que não existe',!U.dropOk383('nada',5));
ok('bônus por nível para em 2',C.lvMul371(10)===1&&C.lvMul371(40)===2&&C.lvMul371(50)===2&&C.lvMul371(25)===1.5);
ok('aula custa o dobro',C.auCost373(10)===30);
ok('grande obra igual até a 6ª',Math.abs(C.go131Mult(6)-Math.pow(1.45,6))<1e-9&&Math.abs(C.go131Mult(3)-Math.pow(1.45,3))<1e-9);
ok('depois cresce devagar',C.go131Mult(12)<Math.pow(1.45,6)*2&&C.go131Mult(12)>C.go131Mult(11));
C.S.day=90; C.S.era=0; let m=C.dayMul61(); ok('dia 90 na era 0: monstros quase iguais',Math.abs(m.h-1.1)<1e-9&&Math.abs(m.d-1.05)<1e-9,m);
C.S.era=6; m=C.dayMul61(); ok('dia 90 na era 6: igual a antes',Math.abs(m.h-2)<1e-9&&Math.abs(m.d-1.6)<1e-9,m);
C.S.day=10; m=C.dayMul61(); ok('começo segue pelo dia',Math.abs(m.h-(1+10/90))<1e-9,m);
ok('baú raro e prêmio de pedido usam a era',(C.html.match(/&&dropOk383\(k\)/g)||[]).length===2);
report('equilibrio 383');
