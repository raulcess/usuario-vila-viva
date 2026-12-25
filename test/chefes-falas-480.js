// Parte 480: títulos, falas e lenda dos chefes. Roda sem navegador. Uso: node test/chefes-falas-480.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const els={}; const doc={ getElementById:id=>els[id]||null, createElement:t=>{ const o={style:{},setAttribute(){},remove(){ for(const k in els) if(els[k]===o) delete els[k]; },getBoundingClientRect:()=>({bottom:90})}; return o; }, head:{appendChild(){}}, body:{appendChild:o=>{ els[o.id]=o; }} };
const T=[]; const BB={id:null,k:null,sp:null,dead:0}; const TT={javali:'Senhor da mata'};
const C=load(['480'],{ document:doc, setInterval:()=>0, setTimeout:(f,ms)=>{ T.push([f,ms]); return 0; }, window:{__vila:{u454:{BB454:BB,TT454:TT},u455:{PAT2_455:{slime:'salto'}}}},
  BOSS:{javali:{n:'Rei Javali',item:'presa_rei'},slime:{n:'Slime-rei'},x_guardiao:{n:'Guardião de Pedra'}}, MON:{javali:{n:'Javali'},slime:{n:'Slime'},x_guardiao:{n:'Guardião de Pedra'},serpente:{n:'Serpente do mar'}},
  ITEMS:{presa_rei:{n:'Presa do Rei Javali'}}, PAT152:{slime:'invoca',javali:'area'}, CAD:{col:{cri:{chefe_javali:1}}}, cadDirty:false, monMax:a=>a.max, bestHTML225:p=>'<b>bichos</b>', VER214:'479' },process.argv[2]);
const U=C.window.__vila.u480; C.S.animals=[]; C.S.day=12;
ok('todos os chefes de hoje têm título, falas e lenda',Object.values(U.CH480).every(o=>o.t&&o.w&&o.i&&o.f&&o.o&&o.l)&&Object.keys(U.CH480).length>=29);
ok('títulos que faltavam vão para a barra',TT.x_guardiao==='Escudo das Ruínas'&&TT.javali==='Senhor da mata');
ok('fala certa por momento',U.line480('javali','in')==='Quem pisou na minha mata?'&&U.line480('javali','out').startsWith('A mata')&&U.line480('nada','in')==='');
ok('fúria só uma vez, abaixo da metade',U.fury480(4,10,false)&&!U.fury480(4,10,true)&&!U.fury480(6,10,false)&&!U.fury480(0,10,false));
ok('golpes antigos entram como dica',U.TIPS480.slime.includes('chama ajudantes')&&U.TIPS480.slime.some(t=>/salta/.test(t))&&U.TIPS480.serpente.length===1);
ok('dica não repete',U.addTip480('slime','chama ajudantes').filter(t=>t==='chama ajudantes').length===1);
// entrada, fúria e queda
const a={id:7,kind:'javali',hp:20,max:20,x:1,y:1}; C.S.animals.push(a); BB.id=7; BB.sp='w'; BB.k='javali';
C.lobby=false; U.tick480(); T.find(t=>t[1]===1500)[0](); ok('entrada: fala embaixo da barra',/Quem pisou/.test(els.fa480&&els.fa480.innerHTML)&&C.CAD.bc480.javali===12);
a.hp=9; U.tick480(); ok('fúria: fala nova',/derrubo/.test(els.fa480.innerHTML)); els.fa480.innerHTML='x'; U.tick480(); ok('fúria não repete',els.fa480.innerHTML==='x');
BB.dead=1; U.tick480(); ok('queda: fala de despedida',/A mata/.test(els.fa480.innerHTML));
// bestiário
const h=C.bestHTML225({}); ok('Bestiário ganha a seção Chefes',/bichos/.test(h)&&/Chefes/.test(h)&&/Rei Javali/.test(h)&&/derrotado ✓/.test(h)&&/Presa do Rei Javali/.test(h));
ok('chefe nunca visto fica escondido, mas mostra onde',/\?\?\?/.test(h)&&/Escudo das Ruínas/.test(h));
ok('versão',C.VER214==='480');
report('chefes falas 480');
