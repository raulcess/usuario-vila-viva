// Parte 372: prêmio a cada 5 níveis. Roda sem navegador. Uso: node test/premios-372.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fs=require('fs'), path=require('path'); const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'),'utf8');
const RES=['tabuas','pedra_lapidada','pedra','carvao','barra_cobre','couro','carne','peixe','frutas','ervas','tijolo','mapa_regiao','barras','farinha','pao','couro_curtido','moedas'];
const ITEMS={machado_pedra:{n:'Machado de pedra',slot:'machado',tier:1}};
const C=load(['370','372'],{SKILLS:['lenhador','mineiro','construtor','pescador'],RES,ITEMS,CAD:{a:{}},cadSave(){},SP165:{},PFIELDS:[],OWN:[],
  giveItem:(e,id)=>{ if(!e.items.includes(id)) e.items.push(id); if(!e.equip[ITEMS[id].slot]) e.equip[ITEMS[id].slot]=id; },TALENTS:{},FAM254:{},famOf254:()=>null,NODE_REQ:{},qs:()=>({gp:0}),grank:()=>0,RANKS_G:[['F',0]],ERAS:[{}],achNext:()=>null,
  PROF:{lenhador:{m:'Lenhador'},mineiro:{m:'Mineiro'},construtor:{m:'Construtor'},pescador:{m:'Pescador'}}},process.argv[2]);
const U=C.window.__vila.u372;
ok('marcos 5, 15, 25, 35 e 45',JSON.stringify(U.MS372)==='[5,15,25,35,45]');
ok('itens novos existem mas não aparecem na lista de itens',!!C.ITEMS.chapeu372_lenhador&&!!C.ITEMS.mestre372_lenhador&&!!C.ITEMS.amuleto372_lenhador&&!Object.keys(C.ITEMS).some(k=>/372/.test(k)));
ok('ferramenta de mestre: machado tier 5 para lenhador',C.ITEMS.mestre372_lenhador.slot==='machado'&&C.ITEMS.mestre372_lenhador.tier===5);
ok('ofício sem ferramenta ganha avental',C.ITEMS.mestre372_construtor.slot==='roupa');
ok('kits só usam materiais que existem no jogo',Object.entries(U.KIT372).every(([s,k])=>Object.keys(k).every(r=>new RegExp('\\b'+r+":(\\{n:'|')").test(html))),Object.entries(U.KIT372).map(([s,k])=>Object.keys(k).filter(r=>!new RegExp('\\b'+r+":(\\{n:'|')").test(html))));
ok('devidos: nível 26 sem nada recebido = 5, 15, 25',JSON.stringify(U.due372(26,[]))==='[5,15,25]');
ok('devidos: já recebidos não voltam',JSON.stringify(U.due372(26,[5,15]))==='[25]');
const p={id:1,name:'Ana',fem:true,prof:'lenhador',sk:{lenhador:4*4*4},bag:{moedas:0},items:[],equip:{}};
C.gainXP(p,'lenhador',0.01); ok('nível 5: kit e 15 moedas',p.bag.tabuas===8&&p.bag.moedas===15,p.bag);
ok('não dá de novo',(C.gainXP(p,'lenhador',0.01),p.bag.tabuas===8));
p.sk.lenhador=4*24*24; C.gainXP(p,'lenhador',.01); ok('nível 25 de uma vez: chapéu e machado de mestre',p.items.includes('chapeu372_lenhador')&&p.items.includes('mestre372_lenhador'),p.items);
ok('equipa no espaço vazio',p.equip.chapeu==='chapeu372_lenhador');
p.sk.lenhador=4*34*34; C.gainXP(p,'lenhador',.01); ok('nível 35: título veterana e 30 moedas',C.CAD.a.sp_v372_lenhador===1&&C.SP165.v372_lenhador.t==='Veterana de lenhador'&&p.bag.moedas===45,[C.SP165,p.bag.moedas]);
p.sk.lenhador=4*44*44; C.gainXP(p,'lenhador',.01); ok('nível 45: amuleto',p.items.includes('amuleto372_lenhador'));
ok('guardado por ofício',JSON.stringify(p.pr372.lenhador)==='[5,15,25,35,45]');
ok('campo salvo e sincronizado',C.PFIELDS.includes('pr372')&&C.OWN.includes('pr372'));
const npc={id:9,prof:'lenhador',sk:{lenhador:4*30*30},bag:{moedas:0},items:[],equip:{}}; C.gainXP(npc,'lenhador',1); ok('morador não ganha prêmio',!npc.pr372&&!npc.items.length);
const q={id:1,prof:'mineiro',fem:false,sk:{mineiro:4*12*12},bag:{moedas:0},items:[],equip:{}};
const J=C.window.__vila.u370.jrItems370(q).find(x=>x.k==='pr372'); ok('jornada mostra o próximo prêmio (nv 15: chapéu)',J&&/nível 15/.test(J.t)&&/chapéu de mineiro/.test(J.t),J);
report('prêmios 372');
