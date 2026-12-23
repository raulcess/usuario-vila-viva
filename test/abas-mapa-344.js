// Parte 344: abas Vila · Ilhas · Regiões no mapa. Roda sem navegador: tira o bloco da Parte 344 do jogo e testa com elementos de mentira.
// Uso: node test/abas-mapa-344.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const a=html.indexOf('// ===== Parte 344:'), b=html.indexOf("console.warn('Parte 344'",a); const blk=html.slice(a,html.indexOf('\n',b));
// regiões de verdade do jogo (só os campos que a aba usa)
const rs=html.indexOf('var RG279={'), re=html.indexOf('}};',rs)+2; const rgSrc=html.slice(rs,re).replace(/O\.[A-Z]+/g,'0');
const bs=html.indexOf('const BIO176={'); const bioSrc='var BIO176='+html.slice(bs+13,html.indexOf('}};',bs)+3).replace(/O\.[A-Z]+/g,'0');
// elementos de mentira
const els={}; const mk=id=>{ const e={id,hidden:false,_h:'',_ls:{},attrs:{},cls:new Set(),textContent:'',children:[],
  set innerHTML(v){ this._h=v; this.children=[...v.matchAll(/data-t344="(\w+)"/g)].map(m=>({dataset:{t344:m[1]},attrs:{},setAttribute(k,x){ this.attrs[k]=String(x); }})); }, get innerHTML(){ return this._h; },
  classList:{toggle(c,on){ on?e.cls.add(c):e.cls.delete(c); }}, setAttribute(k,v){ this.attrs[k]=String(v); }, addEventListener(k,f){ (this._ls[k]=this._ls[k]||[]).push(f); },
  querySelectorAll(){ return this.children; }, after(x){ els[x.id]=x; } }; return e; };
els.mapwrap=mk('mapwrap'); els.mapwrap.hidden=true; els.mapTitle123=mk('mapTitle123'); const hd=mk('hd');
let gone=null, opened=0;
const ctx={ Math, String, Object, console, window:{__vila:{}}, document:{ head:{appendChild(){}}, createElement:()=>mk(''), getElementById:id=>els[id]||null, querySelector:s=>s.includes('maphead123')?hd:null },
  $:id=>els[id], esc:s=>String(s).replace(/</g,'&lt;'), me:()=>({id:1}), S:{name:'Vila Teste',day:10}, CAD:{r279:{pantano:{d:10}}}, BOSS:{r_hidra:{n:'Hidra do Brejo'},r_farao:{n:'Rei de Areia'},r_tita:{n:'Titã de Magma'}},
  G:{b:{},po:{}}, rgS279:()=>ctx.G, A:null, arq176:()=>ctx.A, isles176:()=>[{id:0,n:'Ilha Coral',bio:'tropical',d:1},{id:1,n:'Ilha Musgo',bio:'floresta',d:2},{id:2,n:'Ilha Pedra',bio:'rochosa',d:3}],
  B:[], blds:()=>ctx.B, go293:c=>{ gone=c; }, openMap(){ opened++; els.mapwrap.hidden=false; } };
vm.createContext(ctx); vm.runInContext(rgSrc+'\n'+bioSrc+'\n'+blk+'\nthis.F={rg344,isl344,tab344,body344,get TAB(){return TAB344}};',ctx); const F=ctx.F;
// 1) regiões (pura)
const bn=k=>ctx.BOSS[k].n;
let R=F.rg344(ctx.RG279,{b:{},po:{}},{},bn); ok('três regiões, na ordem do jogo',R.map(r=>r.id).join()==='pantano,deserto,vulcao',R.map(r=>r.id));
ok('no começo só o Pântano está aberto',R[0].st==='aberta'&&R[1].st==='fechada'&&R[2].st==='fechada',R.map(r=>r.st));
ok('região fechada diz qual vencer antes',/Pântano das Névoas/.test(R[1].sub),R[1].sub);
ok('região aberta diz o chefe',/Hidra do Brejo/.test(R[0].sub),R[0].sub);
R=F.rg344(ctx.RG279,{b:{pantano:3},po:{pantano:{lv:2,d:4}}},{pantano:true},bn);
ok('chefe vencido com posto mostra o nível do posto',R[0].st==='vencida'&&/posto nível 2/.test(R[0].sub)&&R[0].hoje,R[0]);
ok('vencer o Pântano abre o Deserto',R[1].st==='aberta'&&R[2].st==='fechada');
R=F.rg344(ctx.RG279,{b:{pantano:3}},{},bn); ok('sem lista de postos não quebra',R[0].sub==='Chefe vencido · dá para montar um posto',R[0].sub);
// 2) ilhas (pura)
const L=ctx.isles176(); let I=F.isl344(L,{f:{0:1},po:{0:1}},ctx.BIO176);
ok('ilha achada mostra nome e tipo',I[0].n==='Ilha Coral'&&/ilha tropical/.test(I[0].sub)&&I[0].po,I[0]);
ok('ilha não achada fica "Ilha desconhecida" sem entregar o nome',I[1].n==='Ilha desconhecida'&&!/Musgo/.test(JSON.stringify(I[1]))&&I[1].ic==='?',I[1]);
ok('distância aparece em palavras',/perto/.test(I[0].sub)&&/bem longe/.test(I[2].sub),[I[0].sub,I[2].sub]);
ok('sem carta não quebra',F.isl344(L,null,ctx.BIO176).every(r=>!r.f));
// 3) abas na tela
const bar=els.mt344, pn=els.mp344; ok('abas Vila, Ilhas e Regiões aparecem no mapa',bar&&bar.children.map(c=>c.dataset.t344).join()==='vila,ilhas,regioes'&&pn&&pn.hidden);
let stop=false; bar._ls.click[0]({stopPropagation(){ stop=true; },target:{closest:()=>({dataset:{t344:'regioes'}})}});
ok('tocar na aba não fecha o mapa',stop);
ok('aba Regiões mostra a lista e esconde o desenho do mapa',F.TAB==='regioes'&&!pn.hidden&&els.mapwrap.cls.has('t344')&&/Pântano das Névoas/.test(pn.innerHTML),pn.innerHTML.slice(0,200));
ok('título muda para Regiões',els.mapTitle123.textContent==='Regiões');
ok('aba marcada fica destacada',bar.children.find(c=>c.dataset.t344==='regioes').attrs['aria-pressed']==='true');
ok('você venceu hoje aparece',/você venceu hoje/.test(pn.innerHTML));
ok('sem Guilda, avisa que precisa dela para viajar',/precisa da Guilda/.test(pn.innerHTML));
ctx.B=[{type:'guilda',done:true,id:4,x:20,y:22,w:3,h:3}]; F.tab344('regioes'); ok('com Guilda, botão para mostrá-la no mapa',/data-s344="guilda"/.test(pn.innerHTML));
pn._ls.click[0]({stopPropagation(){},target:{closest:()=>({dataset:{s344:'guilda'}})}}); ok('botão volta para a aba Vila e centraliza na Guilda',F.TAB==='vila'&&gone&&gone.x===20&&gone.w===3&&pn.hidden&&!els.mapwrap.cls.has('t344'),[F.TAB,gone]);
ok('na aba Vila o título volta ao nome da vila',els.mapTitle123.textContent==='Vila Teste');
F.tab344('ilhas'); ok('sem cais, aba Ilhas explica como começar',/Construa um cais/.test(pn.innerHTML));
ctx.B.push({type:'cais',done:true,id:5,x:40,y:10,w:2,h:2}); ctx.A={f:{1:1},po:{}}; F.tab344('ilhas'); ok('com carta, mostra quantas ilhas foram achadas',/1 de 3 ilhas achadas/.test(pn.innerHTML)&&/Ilha Musgo/.test(pn.innerHTML)&&!/Ilha Coral/.test(pn.innerHTML),pn.innerHTML.slice(0,300));
ok('ilhas têm botão para mostrar o cais',/data-s344="cais"/.test(pn.innerHTML));
// 4) mapa abre sempre na aba Vila
els.mapwrap.hidden=true; ctx.openMap(); ok('ao abrir o mapa de novo, começa na aba Vila',F.TAB==='vila'&&opened===1);
F.tab344('regioes'); ctx.openMap(); ok('redesenhar com o mapa aberto não troca a aba',F.TAB==='regioes');
console.log(`\n${n}/${t} OK`); process.exit(n===t?0:1);
