// Parte 642: órfãos e adoção. Uso: node test/orfaos-642.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u642`));
  const U='window.__vila.u642';
  ok('órfão só sem nenhum dos pais vivos', E(`${U}.orphan642({par:[1,2]},new Set([3]))&&!${U}.orphan642({par:[1,2]},new Set([2]))&&!${U}.orphan642({par:[]},new Set())`));
  const L=`[{id:10,partner:11,wed:true,par:[],kids:3,rel:0},{id:11,partner:10,wed:true,par:[],kids:3,rel:0},{id:20,partner:21,wed:true,par:[],kids:0,rel:5},{id:21,partner:20,wed:true,par:[],kids:0,rel:0},{id:30,partner:0,wed:false,par:[7],kids:0,rel:0},{id:7,partner:0,wed:false,par:[],kids:1,rel:0}]`;
  ok('avó vem primeiro', E(`JSON.stringify(${U}.pick642({gp:[7]},${L}))`)==='{"par":[7],"why":"avo"}');
  ok('tio vem antes do casal', E(`JSON.stringify(${U}.pick642({gp:[8]},${L}.concat([{id:31,partner:0,wed:false,par:[8],kids:0,rel:0}])))`)==='{"par":[31],"why":"tio"}');
  ok('casal com menos filhos', E(`JSON.stringify(${U}.pick642({gp:[]},${L}))`)==='{"par":[20,21],"why":"casal"}');
  ok('ninguém: nada', E(`${U}.pick642({gp:[]},[])===null`));
  ok('texto dos pais', E(`${U}.parN642(['Ana','João'])==='Ana e João (adoção)'`));
  // cena: casal com dois filhos, um casal adotante
  E(`window.__A=spawnVillager('lenhador',S.center.x,S.center.y+1,30); window.__B=spawnVillager('pedreiro',S.center.x,S.center.y+1,30); __A.partner=__B.id; __B.partner=__A.id; __A.wed=__B.wed=1;
     window.__C=spawnVillager('pescador',S.center.x,S.center.y+1,35); window.__D=spawnVillager('coletor',S.center.x,S.center.y+1,35); __C.partner=__D.id; __D.partner=__C.id; __C.wed=__D.wed=1;
     S.ents.forEach(e=>{ if(e!==__A&&e!==__B&&e!==__C&&e!==__D&&!PROF[e.prof].child){ e.wed=0; } });
     window.__K1=spawnVillager('crianca',S.center.x,S.center.y+1,5); window.__K2=spawnVillager('crianca',S.center.x,S.center.y+1,8); __K1.par=__K2.par=[__A.id,__B.id]; __K1.parN=__K2.parN=__A.name+' e '+__B.name;
     S.ents.forEach(e=>{ if(e!==__C&&e!==__D&&e.wed&&e.partner&&e!==__A&&e!==__B){ e.wed=0; } }); relAdd(__K1,__C,30);`);
  E(`removeVillager(__A);`);
  ok('com um dos pais vivo, não adota', E(`__K1.par.includes(__B.id)&&!__K1.adot642`));
  E(`removeVillager(__B);`); step(.2);
  ok('sem os dois, a criança é adotada', E(`!!__K1.adot642&&!__K1.par.includes(__B.id)&&__K1.par.length>0`), E(`[__K1.par,__K1.parN,__K1.adot642]`));
  ok('irmãos ficam juntos', E(`JSON.stringify(__K1.par)===JSON.stringify(__K2.par)`));
  ok('ficha mostra adoção e guarda os pais antigos', E(`/\\(adoção\\)/.test(__K1.parN)&&/ e /.test(__K1.adot642.n)`));
  ok('pais novos estão vivos', E(`__K1.par.every(id=>S.ents.some(e=>e.id===id))`));
  ok('diário conta', E(`(S.log||[]).some(l=>l&&/adotad/.test(l.txt||''))`));
  // avós: neto cujo pai sai e a avó está viva
  E(`window.__G=spawnVillager('fazendeiro',S.center.x,S.center.y+1,60); window.__P=spawnVillager('lenhador',S.center.x,S.center.y+1,30); __P.par=[__G.id]; window.__N=spawnVillager('crianca',S.center.x,S.center.y+1,4); __N.par=[__P.id]; __N.parN=__P.name;`);
  E(`removeVillager(__P);`); step(.2);
  ok('avó adota o neto', E(`__N.par[0]===__G.id&&__N.adot642&&__N.adot642.w==='avo'`), E(`[__N.par,__G.id,__N.adot642]`));
  ok('varredura diária não quebra', E(`typeof ${U}.sweep642()==='number'`));
  step(1);
});
