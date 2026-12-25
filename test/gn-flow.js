// Trilha do Guardião de ponta a ponta no jsdom (Partes 566 a 571 e o que vier depois). Uso: node gn-flow.js <vila-viva.html>
const path=require('path'); const {JSDOM,VirtualConsole}=(()=>{ try{ return require('jsdom'); }catch(e){ return require(path.join('/tmp/smoke/node_modules','jsdom')); } })(); const fs=require('fs');
const file=process.argv[2]; let html=fs.readFileSync(file,'utf8'); { const m='// ===== Parte 284: save que falhava'; const i=html.indexOf(m); html=html.slice(0,i)+'window.__vila.E=function(__s){ return eval(__s); };\n'+html.slice(i); } const warns=[], errs=[];
const vc=new VirtualConsole(); vc.on('warn',(...a)=>warns.push(a.map(x=>x&&x.stack||String(x)).join(' '))); vc.on('error',(...a)=>errs.push(a.map(x=>x&&x.stack||String(x)).join(' '))); vc.on('jsdomError',e=>errs.push(String(e&&e.stack||e)));
const ctxStub=new Proxy({},{get:(t,k)=>{ if(k==='canvas') return {width:800,height:600}; if(k==='getImageData'||k==='createImageData') return (a,b,w,h)=>({data:new Uint8ClampedArray(Math.max(4,((w||a)|0)*((h||b)|0)*4||4)),width:w||a,height:h||b}); if(k==='measureText') return ()=>({width:10}); if(k==='createLinearGradient'||k==='createRadialGradient'||k==='createPattern') return ()=>({addColorStop(){}}); if(typeof k==='string'&&/^(fillStyle|strokeStyle|globalAlpha|font|lineWidth|textAlign|textBaseline|globalCompositeOperation|imageSmoothingEnabled|filter|shadowColor|shadowBlur|lineCap|lineJoin)$/.test(k)) return t[k]; return ()=>{}; }, set:(t,k,v)=>{ t[k]=v; return true; }});
let n=0,tt=0; const ok=(m,v,x)=>{ tt++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x===undefined?null:x))); };
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/',virtualConsole:vc,beforeParse(w){ w.HTMLCanvasElement.prototype.getContext=function(){ return ctxStub; }; w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,'; w.ImageData=class{ constructor(d,w2,h2){ this.data=d instanceof Uint8ClampedArray?d:new Uint8ClampedArray(d*w2*4); this.width=w2; this.height=h2; } }; w.AudioContext=undefined; w.matchMedia=()=>({matches:true,addListener(){},addEventListener(){}}); w.requestAnimationFrame=()=>0; w.fetch=()=>Promise.reject(new Error('sem rede')); }});
setTimeout(()=>{ const w=dom.window, E=s=>w.__vila.E(s); const V=w.__vila;
  try{
  E(`lobby=false; auto=false; window.__p=S.ents.find(e=>!PROF[e.prof].child); S.ctrl=__p.id; __p.sk={}; __p.fame=0; __p.items=[]; __p.equip={}; __p.tr566={s:0,d:S.day}; __p.bag=Object.assign({},__p.bag); for(const k in __p.bag) __p.bag[k]=0; S.inside=null; DG=null; try{ localStorage.removeItem(TUT_KEY); }catch(e){}`);
  const p=E('__p'); const U=V.u566;
  const tick=(k,dt)=>{ for(let i=0;i<(k||1);i++) E(`tutTick(${dt||.1})`); };
  const T=()=>p.tr566;
  tick(2); ok('personagem novo recebe a trilha', T()&&T().s===0&&!T().old, T());
  ok('cartão do topo chama para o Guardião', (E('goalPick(__p)')||{}).g144==='tr566');
  // o Guardião vem
  E(`__p.x=S.center.x+8; __p.y=S.center.y+6; __p.fx=__p.x; __p.fy=__p.y; __p.moveP=1;`);
  const d0=Math.hypot(U.G566.x-p.x,U.G566.y-p.y); tick(10); const d1=Math.hypot(U.G566.x-p.x,U.G566.y-p.y); ok('o Guardião voa até o novato', d1<d0&&U.G566.mode==='vem', [d0,d1,U.G566.mode]);
  tick(80); ok('boas-vindas abrem na caixa de fala', E('DLG404&&DLG404.id')==='g566_ola', E('DLG404&&DLG404.id'));
  ok('fala explica a vila', JSON.stringify(E('DLG404.L')).includes('doa ao armazém'));
  E('dlgClose404()'); tick(2); const ch=w.document.getElementById('ch566'); ok('escolha depois das boas-vindas', ch&&!ch.hidden&&ch.textContent.includes('Vamos'));
  ch.querySelector('[data-ch566="sim"]').click(); ok('missão 1 começa', T().s===1, T());
  ok('fala da missão 1', E('DLG404&&DLG404.id')==='g566_m1'); E('dlgClose404()'); tick(2);
  ok('o Guardião fica em casa durante a missão (Parte 620)', U.G566.mode==='fica', U.G566.mode);
  // Parte 620: a entrega perto do Guardião é testada em guardiao-620.js; aqui a trilha entrega em qualquer lugar
  E('if(typeof near620==="function") near620=function(){ return true; };');
  ok('cartão mostra a missão', /mochila/i.test((E('goalPick(__p)')||{}).t||''), E('goalPick(__p)'));
  // missão 1
  E('__p.bag.fibra=3; __p.bag.galho=2;'); tick(3);
  ok('mochila: prêmio e missão 2', T().s===2&&p.items.includes('bolsa_iniciante')&&(p.bag.fibra|0)===0, [T().s,p.items]);
  ok('bolsa equipada', p.equip.bolsa==='bolsa_iniciante', p.equip);
  E('dlgClose404()'); tick(2);
  // missão 2: doar madeira e pedra
  E(`const f=blds().find(b=>b.type==='fogueira'); __p.x=f.x+1; __p.y=f.y; __p.fx=__p.x; __p.fy=__p.y; __p.bag.madeira=5; __p.bag.pedra=5;`); tick(1); E('give()'); tick(3);
  ok('ferramentas: doação conta e dá machado e picareta', T().s===3&&p.items.includes('machado_pedra')&&p.items.includes('picareta_pedra'), [T().s,T().c,p.items]);
  E('dlgClose404()'); tick(2);
  // missão 3: escolha da arma
  const ch2=w.document.getElementById('ch566'); ok('escolha de arma aparece', ch2&&!ch2.hidden&&ch2.querySelectorAll('[data-ch566]').length===5, ch2&&ch2.textContent);
  ch2.querySelector('[data-ch566="lanca"]').click(); ok('lança de treino na mão', p.equip.arma==='lanca_iniciante'&&T().ch==='lanca', [p.equip,T().ch]);
  ok('arma é lança para o combate', E("window.__vila.u458.catOf458('lanca_iniciante')")==='lanca');
  E('dlgClose404()');
  const hit=(o)=>E(`window.__vila.u458.POST458.forEach(f=>f(Object.assign({p:__p,a:{kind:'slime',hp:0},dmg:1},${JSON.stringify(o)})))`);
  for(let i=0;i<5;i++) hit({killed:false,dg:false}); tick(2); ok('5 golpes ainda não fecham', T().s===3, T().c);
  hit({killed:true,dg:false}); tick(2); ok('6º golpe com abate fecha o combate', T().s===4, [T().s,T().c]);
  E('dlgClose404()'); tick(2);
  // missão 4: apresentação e caverna
  const has550=E("typeof cpFor550==='function'");
  if(has550){
    const who=T().c.who; ok('Guardião escolhe alguém para apresentar', who>0, T().c);
    ok('afinidade sobe ao mínimo da Parte 550', E(`relOf(entOf(${who}),__p)>=K550.rel`), E(`relOf(entOf(${who}),__p)`));
    E('dlgClose404()');
    hit({killed:true,dg:true}); tick(1); ok('sem companhia não conta', !(T().c.cav>0), T().c);
    const jw=E(`join550(entOf(${who}),__p)`); ok('morador aceita ir junto', jw==null, jw);
    for(let i=0;i<3;i++) hit({killed:true,dg:true}); tick(2); ok('3 monstros na caverna fecham a missão', T().s===5, [T().s,T().c]);
  } else {
    for(let i=0;i<3;i++) hit({killed:true,dg:true}); tick(2); ok('sem a Parte 550: 3 monstros na caverna bastam', T().s===5, [T().s,T().c]);
  }
  ok('tocha no prêmio', p.items.includes('tocha'));
  E('dlgClose404()'); tick(2);
  // missão 5: casa
  E(`window.__h=blds().find(b=>b.type==='casa'&&!b.own)||(()=>{ const id=newBid(); const b={id,type:'casa',x:S.center.x+20,y:S.center.y+20,w:2,h:2,done:false,prog:0,need:10,lvl:1,owner:'player'}; S.blds[id]=b; return b; })(); __h.own=__p.id; __h.ownN=__p.name; __h.done=false;`); tick(2);
  ok('casa em obra: metade', (E('window.__vila.u566.trProg566(__p)')||{}).v===1);
  E('__h.done=true;'); tick(2);
  ok('casa pronta: trilha acabou', T().s>=U.trEnd566()&&!U.trOn566(p), T());
  ok('chapéu do iniciante equipado e mais rápido', p.equip.chapeu==='chapeu_iniciante'&&E("bonus(__p,'speed')")>=.08, [p.equip,E("bonus(__p,'speed')")]);
  ok('móveis guardados na casa', E('__h.dinv&&__h.dinv.mesa>=1&&__h.dinv.tapete>=1'));
  ok('guia antigo marcado como feito', E('tutDone()'));
  E('dlgClose404()'); tick(30); ok('Guardião volta para casa', ['volta','casa'].includes(U.G566.mode), U.G566.mode);
  // save
  const snap=JSON.parse(E('JSON.stringify(snapshot())')); const ep=snap.ents.find(e=>e.id===p.id); ok('trilha vai para o save', ep&&ep.tr566&&ep.tr566.s>=6, ep&&ep.tr566);
  ok('presentes da casa marcados no save', snap.casa571&&snap.casa571[p.id]===1);
  // jogador antigo
  E(`window.__q=S.ents.find(e=>e!==__p&&!PROF[e.prof].child); __q.sk={lenhador:400}; delete __q.tr566; S.ctrl=__q.id;`); tick(3); ok('quem já jogava não recebe a trilha', E('__q.tr566.old===1'));
  if(has550){
  // convidado: pedidos vão para quem hospeda
  E(`window.__g=S.ents.find(e=>e!==__p&&e!==__q&&!PROF[e.prof].child&&!(window.__vila.u570&&e.id===(__p.tr566.c||{}).who)); __g.tr566={s:4,d:S.day}; window.__g.bag=Object.assign({},__g.bag); reqQ.length=0; role='guest'; S.ctrl=__g.id;`);
  const Mg=E('window.__vila.u566.M566[4]'); E('window.__vila.u566.M566[4].start(__g,window.__vila.u566.tr566(__g))'); const rq=E('JSON.stringify(reqQ)'); ok('convidado pede a apresentação a quem hospeda', /"tr566","apr"/.test(rq), rq);
  E("role='solo'"); const who2=E('__g.tr566.c.who'); E(`for(const o of reqQ) reqApply(o,__g.id)`); ok('quem hospeda faz a apresentação do convidado', E(`relOf(entOf(${who2}),__g)>=K550.rel`), E(`relOf(entOf(${who2}),__g)`));
    E(`__g.tr566.s=2; reqQ.length=0;`); E(`reqApply(['tr566','apr',${who2}],__q.id)`); ok('fora da missão 4 o pedido não vale', !E(`S.apr570[__q.id]`));
  E(`role='guest'; reqQ.length=0; window.__h2=(()=>{ const id=newBid(); const b={id,type:'casa',x:S.center.x+24,y:S.center.y+20,w:2,h:2,done:true,prog:1,need:10,lvl:1,owner:'player',own:__g.id,ownN:__g.name}; S.blds[id]=b; return b; })(); __g.tr566.s=5;`);
  E('window.__vila.u566.M566[5].reward(__g,__g.tr566)'); ok('convidado pede os móveis a quem hospeda', /"tr566","casa"/.test(E('JSON.stringify(reqQ)')));
  E("role='solo'"); E('for(const o of reqQ) reqApply(o,__g.id)'); ok('quem hospeda guarda os móveis na casa do convidado', E('__h2.dinv&&__h2.dinv.mesa===1'), E('__h2.dinv'));
  E('for(const o of reqQ) reqApply(o,__g.id)'); ok('móveis só uma vez por jogador', E('__h2.dinv.mesa===1'));
  }
  // fogueira e Guia
  E(`S.ctrl=__p.id;`); ok('fogueira tem a seção do Guardião', /O Guardião/.test(E(`bldPanel(blds().find(b=>b.type==='fogueira'),__p)`)));
  ok('Guia fala do Guardião', /missões do novato/.test(E('guiaHTML(__p)')));
  // nova chegada pela entrada
  E(`window.__n=bornNew({name:'Teste Novo',sn:'Silva',fem:true,prof:'coletor'});`); ok('quem chega pela entrada começa a trilha', E('__n&&__n.tr566&&__n.tr566.s===0&&!__n.tr566.old'), E('__n&&__n.tr566'));
  if(V.extraFlow) V.extraFlow(E,ok,tick);
  }catch(e){ ok('sem exceção no teste',false,String(e.stack||e)); }
  const pw=warns.filter(x=>/^Parte /.test(x)); ok('nenhum aviso de Parte', !pw.length, pw.slice(0,4)); ok('nenhum erro', !errs.length, errs.slice(0,3));
  console.log(`trilha do Guardião: ${n}/${tt}`); process.exit(n===tt?0:1);
},1500);
