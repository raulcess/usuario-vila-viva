// Parte 541: aviso de golpe com painel aberto. Roda sem navegador. Uso: node test/menu-perigo-541.js [caminho/vila-viva.html]
const path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
function el(id){ const e={id,hidden:false,children:[],style:{},classList:{s:new Set(),add(c){ this.s.add(c); },remove(c){ this.s.delete(c); },contains(c){ return this.s.has(c); }},
  setAttribute(){},append(...c){ this.children.push(...c); c.forEach(x=>x.parentNode=this); },appendChild(c){ this.append(c); return c; },addEventListener(t,f){ this['on'+t]=f; },remove(){ if(this.parentNode){ const k=this.parentNode.children.indexOf(this); if(k>=0) this.parentNode.children.splice(k,1); } delete D.ids[this.id]; this.parentNode=null; },
  get firstChild(){ return this.children[0]; }, textContent:'' }; return e; }
const D={ids:{},head:el('head'),body:el('body'),getElementById(i){ return this.ids[i]||null; },createElement(t){ const e=el(''); return new Proxy(e,{set(o,k,v){ o[k]=v; if(k==='id') D.ids[v]=e; return true; }}); }};
D.ids.sheet=el('sheet'); D.ids.mapwrap=el('mapwrap'); D.ids.mapwrap.hidden=true;
const p={hp:10}; let closed=0;
const C=load(['541'],{document:D,setTimeout:(f)=>0,clearTimeout(){},$:id=>D.ids[id],hpOf:e=>e.hp,hpMax:()=>10,fmt155:v=>String(v),closeSheet(){ closed++; C.sheetOpen=null; },
  applyHit(d){ p.hp-=d; }},FILE);
C.__me=p; const U=C.window.__vila.u541; ok('carregou',!!U);
ok('pura: painel tapando',U.covered541('vila',false)&&U.covered541(null,true)&&!U.covered541(null,false));
C.sheetOpen=null; C.applyHit(1); ok('sem painel não avisa',!D.ids.ban541&&p.hp===9);
C.sheetOpen='mochila'; C.applyHit(2); const b=D.ids.ban541; ok('com painel: faixa com a vida',!!b&&/apanhando! Vida 7\/10/.test(b.children[0].textContent));
ok('borda do painel pisca',D.ids.sheet.classList.contains('hurt541'));
ok('estilo entrou uma vez',!!D.ids.css541);
b.children[1].onclick({stopPropagation(){}}); ok('botão fecha o painel e a faixa',closed===1&&!D.ids.ban541);
C.sheetOpen='vila'; C.applyHit(0); ok('golpe que não tira vida não avisa',!D.ids.ban541);
ok('versão',C.VER214==='541');
report('perigo com menu aberto 541');
