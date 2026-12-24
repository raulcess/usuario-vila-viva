// Parte 475: itens de combate na barra rápida. Roda sem navegador. Uso: node test/itens-475.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], PROD={}, RECIPES=[], hurt=[], dots=[], used=[];
const C=load(['458','475'],{ ITEMS:{espada:{n:'Espada',slot:'arma',b:{dmg:3}}}, MON:{urso:{n:'Urso',hp:10},lobo:{n:'Lobo',hp:6}}, BOSS:{}, BONUS_TXT:{}, RANGED59:null, ARR59:[], PROD, RECIPES, ICONS:{}, PREF:{},
  mat346:(k,n)=>{ PROD[k]={n}; }, rc346:(id,st,bld,sk,n,inp,out)=>RECIPES.push({id,bld,inp,out}),
  playerDmg0:p=>4, bonus:(p,k)=>k==='dmg'?3:0, melCd252:()=>600, r155:x=>Math.max(.5,Math.round(x*2)/2), monHit:(p,a,t)=>{ a.hp-=C.r155(C.playerDmg0(p)); }, huntHit59(){}, playerTarget:()=>null, dgTarget:()=>null, dgAction(){}, drawMon(){}, monMax:a=>10,
  setInterval:()=>1, animalGrid:new Map(), idx:(x,y)=>y*100+x, inb:()=>true, walk:()=>true, bldAt:()=>null, dgWalk:()=>true, dgMonAt:(x,y)=>C.DG.mon.find(m=>m.x===x&&m.y===y), floatText:t=>fl.push(t), burst63(){}, shake63(){}, dgKill(){}, dgStun273:()=>true, monName:a=>a.kind,
  SND:{}, sndVol:()=>0, fxVol108:()=>1, tone(){}, lastActAt:0, doAction(){}, setTimeout:()=>0, tilePx:()=>32, arrowBlock59:()=>false, hostile245:a=>!!C.MON[a.kind], dgMons273:(r,x,y)=>C.DG.mon.filter(m=>Math.hypot(m.x-x,m.y-y)<=r), dgHurt273:(p,m,d)=>{ m.hp-=d; hurt.push(d); },
  hbGet160:()=>[], hbInfo160:()=>({orig:1}), hbUse160:i=>used.push(i), hbHTML160:p=>{ const L=C.hbGet160(); let h='<p>para comer, beber ou trocar de ferramenta na hora.</p>'; for(let i=0;i<9;i++){ const s=L[i], v=s?s.t+':'+s.k:''; h+=`<select data-hb160="${i}"><option value="">(vazio)</option>${v?`<option value="${v}" selected>X (0)</option>`:''}</select>`; } return h; },
  hbRender160(){}, markInput(){}, savePref(){}, updateHUD(){}, drawParts63(){}, lerp:(a,b,k)=>a+(b-a)*k, help177:()=>'a<br>Na forja dá para b', VER214:'474' },process.argv[2]);
C.window.__vila.u464={dot464:(a,p,dg,fx,dps,s)=>dots.push([fx,dps,s])};
const U=C.window.__vila.u475; C.S.ctrl=1; C.S.animals=[];
ok('três itens e receitas',!!PROD.bomba_po&&!!PROD.oleo_fogo&&!!PROD.faca_arremesso&&RECIPES.some(r=>r.id==='bomba_po'&&r.bld==='herbario')&&RECIPES.some(r=>r.id==='faca_arremesso'&&r.bld==='ferraria'));
ok('faca bate pela arma (2+3)×0,6 = 3',U.knifeDmg475({})===3);
const p={id:1,x:5,y:5,face:[1,0],items:['espada'],equip:{arma:'espada'},bag:{bomba_po:2,oleo_fogo:1,faca_arremesso:3}}; C.__me=p;
const a={kind:'urso',x:6,y:5,hp:50}, b={kind:'lobo',x:5,y:7,hp:20}, f={kind:'lobo',x:9,y:5,hp:20}, boss={kind:'urso',x:4,y:5,hp:200,boss:1};
C.S.animals.push(a,b,f,boss);
C.__now=1000; ok('bomba gasta 1',U.use475(p,'bomba_po')&&p.bag.bomba_po===1);
ok('bomba deixa tontos os de perto e não o de longe',a.st458>1000&&b.st458>1000&&!f.st458,[a.st458,b.st458,f.st458]);
ok('chefe não fica tonto, perde equilíbrio',!(boss.st458>1000)&&boss.po472===35);
ok('espera entre um item e outro',!U.use475(p,'bomba_po')&&p.bag.bomba_po===1);
C.__now=2000; U.use475(p,'oleo_fogo'); ok('óleo deixa a arma em chamas por 60 s',p.oil475===62000&&p.bag.oleo_fogo===0);
C.monHit(p,a,{x:6,y:5}); ok('golpe com óleo queima',dots.some(d=>d[0]==='brasa'));
C.__now=70000; dots.length=0; C.monHit(p,a,{x:6,y:5}); ok('depois de 60 s não queima mais',!dots.length);
C.animalGrid.set(C.idx(9,5),f); C.__now=71000; U.use475(p,'faca_arremesso'); const r=C.ARR59[C.ARR59.length-1]; ok('faca voa até o lobo a 4 casas',r&&r.a===f&&r.ty==='faca_arremesso'&&r.dmg===3&&p.bag.faca_arremesso===2,r);
C.DG={px:2,py:2,mon:[{x:4,y:2,hp:10}]}; C.__now=72000; U.use475(p,'faca_arremesso'); ok('faca na caverna',hurt[0]===3&&C.DG.mon[0].hp===7);
C.__now=73000; C.DG.mon.push({x:2,y:3,hp:10,boss:1}); C.DG.mon.push({x:3,y:3,hp:10}); U.use475(p,'bomba_po'); ok('bomba na caverna',C.DG.mon[2].st458>73000&&C.DG.mon[0].st458>73000);
C.DG=null; p.bag.bomba_po=0; C.__now=80000; ok('sem item avisa',!U.use475(p,'bomba_po')&&C.__toasts.some(t=>/Sem bomba/.test(t)));
C.PREF.hb160=[{t:'c',k:'faca_arremesso'},{t:'c',k:'xx'},{t:'f',k:'pao'}]; const L=C.hbGet160(); ok('barra rápida guarda item de combate',L[0]&&L[0].t==='c'&&L[1]===null&&L[2].t==='f');
ok('barra mostra nome e quantidade',C.hbInfo160(p,L[0]).c===1&&C.hbInfo160(p,L[2]).orig===1);
C.__now=90000; C.hbUse160(0); ok('tecla do número usa o item',p.bag.faca_arremesso===0&&!used.length); C.hbUse160(2); ok('outras teclas seguem iguais',used[0]===2);
p.bag.oleo_fogo=2; const h=C.hbHTML160(p); ok('escolha na Mochila tem os itens',/value="c:oleo_fogo"/.test(h)&&/Facas de arremesso \(0\)/.test(h)&&/usar bomba/.test(h));
ok('guia explica',C.help177().includes('Itens de combate'));
ok('versão',C.VER214==='475');
report('itens de combate 475');
