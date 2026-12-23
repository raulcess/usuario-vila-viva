// Parte 381: itens sem uso ganham uso. Roda sem navegador. Uso: node test/itens-381.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const has=(bag,c)=>Object.entries(c).every(([k,n])=>(bag[k]||0)>=n), pay=(bag,c)=>{ for(const k in c) bag[k]-=c[k]; };
let made=[];
const C=load(['381'],{
  CROPS:{abobora:{v:12},ginseng:{v:60},trigo:{v:2}}, WEIGHT:{trigo:.5}, VALUE:{trigo:.5,frutas:.5,pao:2,peixe:1}, FOODV:{frutas:1,pao:3,cenoura:1,peixe:1}, FOOD:['frutas','pao','cenoura','peixe'], NUT62:{},
  FARM_B:{galinheiro:{feed:['trigo','milho']},chiqueiro:{feed:['batata']},celeiro:{feed:['ervas']},apiario:{feed:[]}}, ITEMS:{espada:{}},
  DECOR:{tapete:{n:'Tapete',c:{tecido:2},cf:3},vaso:{n:'Vaso de planta',c:{argila:2},cf:2},mesa:{n:'Mesa',c:{tabuas:3},cf:2},estante:{n:'Estante',c:{tabuas:4},cf:3}},
  LABEL:{tapete:'Tapete de lã',vaso:'Vaso',mobilia_fina:'Mobília fina'}, has, pay, renderSheet(){},
  houseCmd(cmd,arg,b,p){ made.push(['orig',cmd,arg]); return true; },
  houseHTML:(b,p)=>['tapete','vaso','mesa','estante'].map(k=>`<div class="row"><div class="grow"><b>${k}</b></div><button class="small-btn ghost" data-b="dmake:${k}" disabled>Fazer</button></div>`).join('')
},process.argv[2]);
const U=C.window.__vila.u381;
ok('abóbora pesa',C.WEIGHT.abobora===1.5&&C.WEIGHT.ginseng===.5); ok('trigo mantém o peso',C.WEIGHT.trigo===.5);
ok('plantas têm preço',C.VALUE.ginseng===20&&C.VALUE.abobora===4); ok('carne tem preço',C.VALUE.carne===2);
const bag={cenoura:5}; const got=C.takeFood(bag,3); ok('cenoura sai da mochila',got===3&&bag.cenoura===2,bag);
const bagp={cenoura:5,pao:1}; C.takeFood(bagp,3); ok('a mais barata sai primeiro',bagp.pao===0&&bagp.cenoura===5,bagp);
const bag2={cenoura:1}; ok('sem comida suficiente devolve o que deu',C.takeFood(bag2,4)===1&&bag2.cenoura===0);
ok('bolacha é comida',C.FOOD.includes('bolacha')&&C.FOODV.bolacha===1&&C.NUT62.bolacha[0]>0);
ok('ração alimenta galinha, porco e celeiro',C.FARM_B.galinheiro.feed[0]==='racao'&&C.FARM_B.chiqueiro.feed[0]==='racao'&&C.FARM_B.celeiro.feed[0]==='racao');
ok('farinha de osso para as galinhas',C.FARM_B.galinheiro.feed.includes('farinha_osso'));
ok('equipamentos novos',['espada_lamina','couraca_troll','manto_nobre','colar_garra','anel_perola_eq','lampiao_oleo'].every(k=>C.ITEMS[k]&&C.ITEMS[k].cost&&C.ITEMS[k].at));
ok('cada material novo vira equipamento',['lamina_mithril','couro_troll','manto_seda','pingente_garra','anel_perola','oleo_peixe','garrafa_vidro'].every(m=>Object.values(U.ITEMS381).some(it=>it.cost[m])));
const b={own:1,dinv:{}}, p={id:1,bag:{tapete:1,tecido:0}};
C.houseCmd('dmake','tapete',b,p); ok('tapete de lã vira tapete da casa',b.dinv.tapete===1&&p.bag.tapete===0&&!made.length);
C.houseCmd('dmake','tapete',b,p); ok('sem o tapete cai no custo normal',made.length===1);
const h=C.houseHTML(b,{bag:{mobilia_fina:1}}); ok('estante libera com mobília fina',/ou com 1 mobília fina \(você tem\)<\/small><button class="small-btn ghost" data-b="dmake:estante">/.test(h));
ok('vaso mostra a outra opção mas segue travado',/ou com 1 vaso<\/small><button class="small-btn ghost" data-b="dmake:vaso" disabled>/.test(h));
ok('mesa sem opção não muda',/data-b="dmake:mesa" disabled>/.test(h)&&!/ou com[^<]*<\/small><button class="small-btn ghost" data-b="dmake:mesa"/.test(h));
C.houseCmd('dmake','tapete',{own:2},p); ok('casa de outra pessoa não',made.length===2);
report('itens 381');
