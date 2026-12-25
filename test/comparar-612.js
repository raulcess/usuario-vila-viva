// Parte 612: comparar de verdade. Roda sem navegador. Uso: node test/comparar-612.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog'); const D=require('./_doc610');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const html=fs.readFileSync(FILE,'utf8');
const ITEMS={escudo_a:{n:'Escudo A',slot:'escudo',b:{def:1,blk462:.5}},escudo_b:{n:'Escudo B',slot:'escudo',b:{def:2,blk462:.65}},
  luva_a:{n:'Luva A',slot:'maos',b:{aspd:.08}},luva_b:{n:'Luva B',slot:'maos',b:{aspd:.12}},
  colar_serpente:{n:'Colar',slot:'amuleto',b:{luck:1}},amuleto_x:{n:'Amuleto',slot:'amuleto',b:{luck:1}},
  espada_x:{n:'Espada',slot:'arma',b:{dmg:2}},lanca_x:{n:'Lança',slot:'arma',b:{dmg:2},at:'ferraria'},
  roupa_l:{n:'Túnica',slot:'roupa',b:{def:1}},roupa_p:{n:'Couraça',slot:'roupa',b:{def:4},at:'ferraria'}};
const vila={u469:{RES469:{res_veneno:['colar_serpente']}},u458:{catOf458:k=>/lanca/.test(k)?'lanca':'espada',CAT458:{lanca:{n:'Lança',d:'alcança 2 casas'},espada:{n:'Espada',d:'equilibrado'}}},u468:{peso468:d=>d>=4?'pesada':d>=2?'media':'leve'}};
const C=load(['611','612'].slice(1),Object.assign(D([]),{ITEMS,esc:x=>String(x),
  cmp292:(nw,cur)=>{ const d=(nw.b.dmg||0)-(cur.b.dmg||0); return d?[{k:'dmg',d,txt:'golpe'}]:[]; },
  cmpHTML292:(k,curK)=>{ const D=C.cmp292(ITEMS[k],ITEMS[curK]); return D.length?`<small class="cmp292">Comparado com ${ITEMS[curK].n}: ${D.map(x=>`<span class="${x.d>0?'up':'dn'}">${x.txt}</span>`).join(' ')}</small>`:`<small class="cmp292">Igual ao que você usa (${ITEMS[curK].n}).</small>`; },
  craftHTML:(at,p)=>Object.keys(ITEMS).filter(k=>ITEMS[k].at===at).map(k=>`<div class="row"><div class="grow"><b>${ITEMS[k].n}</b><small>bônus</small>custo</div><button data-b="craft:${k}">Criar</button></div>`).join(''),
  merc124:(p,tb)=>`<div class="card124"><div class="top"><b>Couraça</b><small style="display:block">Roupa</small></div></div><small>+4 defesa</small><div class="bot"><button data-b="buyitem:roupa_p">Comprar</button></div></div>`}),FILE);
C.window.__vila=Object.assign(C.window.__vila,vila);
const U=C.window.__vila.u612; ok('carregou',!!U);
const R=U.R612();
let X=U.extra612(ITEMS.escudo_b,ITEMS.escudo_a,'escudo_b','escudo_a',R); ok('bloqueio do escudo em %',X.length===1&&X[0].txt==='+15% de bloqueio'&&X[0].d>0,X);
X=U.extra612(ITEMS.luva_a,ITEMS.luva_b,'luva_a','luva_b',R); ok('velocidade das luvas',X[0].txt==='golpe 4% mais lento'&&X[0].d<0,X);
X=U.extra612(ITEMS.colar_serpente,ITEMS.amuleto_x,'colar_serpente','amuleto_x',R); ok('ganha resistência',X[0].txt==='protege de veneno');
X=U.extra612(ITEMS.amuleto_x,ITEMS.colar_serpente,'amuleto_x','colar_serpente',R); ok('perde resistência',X[0].txt==='deixa de proteger de veneno'&&X[0].d<0);
ok('troca de tipo de arma',U.kind612(ITEMS.lanca_x,ITEMS.espada_x,'lanca_x','espada_x',R)[0]==='vira lança: alcança 2 casas');
ok('peso da armadura',/armadura pesada/.test(U.kind612(ITEMS.roupa_p,ITEMS.roupa_l,'roupa_p','roupa_l',R)[0]));
ok('cmp292 junta o novo',C.cmp292(ITEMS.escudo_b,ITEMS.escudo_a).some(x=>x.k==='blk'));
const hh=C.cmpHTML292('lanca_x','espada_x'); ok('igual em número mas muda o tipo',/Comparado com Espada: <span class="eq612">◆ vira lança/.test(hh),hh);
const p={equip:{arma:'espada_x',roupa:'roupa_l'}};
const cr=C.craftHTML('ferraria',p); ok('comparação na oficina, depois do bônus',/<b>Lança<\/b><small>bônus<\/small><small class="cmp292">Comparado com Espada/.test(cr)&&/<b>Couraça<\/b><small>bônus<\/small><small class="cmp292">/.test(cr),cr);
const mc=C.merc124(p,'equip'); ok('comparação no mercado, antes do preço',/<small>\+4 defesa<\/small><small class="cmp292">.*<\/small><div class="bot">/.test(mc),mc);
ok('item em uso diz que está usando',/Você está usando/.test(U.cmpFor612({equip:{arma:'lanca_x'}},'lanca_x')));
ok('sem nada em uso, a oficina não repete aviso',U.cmpFor612({equip:{}},'lanca_x')==='');
ok('versão',C.VER214==='612');
report('comparar de verdade 612');
