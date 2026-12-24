// Parte 473: arco que tensiona. Roda sem navegador. Uso: node test/arco-473.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[], dots=[], hits=[], L={}, PROD={}, RECIPES=[]; let tmo=null;
const C=load(['473'],{ ARR59:[], RANGED59:null, PROD, RECIPES, BONUS_TXT:{}, T:16, lerp:(a,b,k)=>a+(b-a)*k,
  mat346:(k,n)=>{ PROD[k]={n}; }, rc346:(id,st,bld,sk,n,inp,out)=>{ RECIPES.push({id,inp,out}); },
  arrowType59:p=>(p.bag.flecha||0)>0?'flecha':null, bowRange59:p=>5, bowDmg59:(p,ty)=>2,
  shootBow59(){ const p=C.me(); const now=C.__now; if(now-(p.bowAt||0)<650) return false; const ty=C.arrowType59(p); if(!ty) return false; p.bowAt=now; p.bag[ty]--; C.ARR59.push({x0:0,y0:0,x1:1,y1:0,t:0,dur:.2,a:C.__tgt,p,ty,dmg:C.bowDmg59(p,ty),R:C.bowRange59(p)}); return true; },
  drawArrows59(){}, arrowLand59(r){ C.huntHit59(r.p,{x:r.a.x,y:r.a.y}); r.p.bag[r.ty]=(r.p.bag[r.ty]||0)+1; return true; },
  huntHit59:(p,t)=>hits.push([t.x,t.y,C.RANGED59?C.RANGED59.dmg:null]), arrowBlock59:()=>false, animalGrid:new Map(), idx:(x,y)=>y*100+x,
  r155:x=>Math.max(.5,Math.round(x*2)/2), floatText:t=>fl.push(t), shake63(){}, burst63(){}, worn:()=>false, work:null, placing:null, MG:null, chatOpen:false,
  addEventListener:(t,f)=>{ L[t]=f; }, setInterval:()=>1, setTimeout:(f,ms)=>{ tmo=[f,ms]; return 1; }, help177:()=>'a<br>Na forja dá para b', entPos:p=>[p.x,p.y], VER214:'472' },process.argv[2]);
C.window.__vila.u464={dot464:(a,p,dg,fx,dps,s)=>dots.push([fx,dps,s])};
const U=C.window.__vila.u473; C.S.animals=[];
ok('força pela tensão',U.tier473(.2)===0&&U.tier473(.5)===1&&U.tier473(1)===2&&U.mulOf473(2)===1.5&&U.mulOf473(0)===.6);
ok('alcance pela tensão',U.rangeOf473(5,0)===3&&U.rangeOf473(5,1)===5&&U.rangeOf473(5,2)===8&&U.rangeOf473(2,0)===2);
ok('flechas novas e receitas',!!C.PROD.flecha_fogo&&!!C.PROD.flecha_veneno&&C.RECIPES.some(r=>r.id==='flecha_fogo'&&r.inp.oleo)&&C.RECIPES.some(r=>r.id==='flecha_veneno'&&r.inp.veneno));
const p={id:1,x:5,y:5,moveP:1,face:[1,0],equip:{arco:'arco'},bag:{flecha:10}}; C.__me=p; const a={id:9,kind:'lobo',x:6,y:5}, b={id:10,kind:'lobo',x:7,y:5}; C.__tgt=a; C.S.animals.push(a,b); C.animalGrid.set(C.idx(7,5),b);
C.__now=1000; ok('começa a puxar',U.start473()&&U.BW473.on===1);
C.__now=1200; U.release473(); let r=C.ARR59[C.ARR59.length-1]; ok('solto cedo: fraco e curto (2×0,6 → 1; alcance 3)',r.dmg===1&&r.R===3&&r.tier473===0,r);
C.__now=2000; U.start473(); C.__now=2500; U.release473(); r=C.ARR59[C.ARR59.length-1]; ok('meio: normal',r.dmg===2&&r.R===5&&!r.pierce473);
C.__now=3200; U.start473(); C.__now=4200; U.release473(); r=C.ARR59[C.ARR59.length-1]; ok('cheio: 50% a mais, longe e atravessa',r.dmg===3&&r.R===8&&r.pierce473===1,r);
hits.length=0; C.arrowLand59(r); ok('atravessa e acerta o de trás com 70%',hits.length===2&&hits[1][0]===7&&hits[1][2]===2,hits);
p.bag.flecha_fogo=2; C.__now=5000; U.start473(); C.__now=6000; U.release473(); r=C.ARR59[C.ARR59.length-1]; ok('tiro cheio usa flecha de fogo (+1)',r.ty==='flecha_fogo'&&r.sp473==='flecha_fogo'&&r.dmg===4.5&&p.bag.flecha_fogo===1,r);
C.arrowLand59(r); ok('fogo queima e não volta',dots.some(d=>d[0]==='brasa')&&p.bag.flecha_fogo===1,[dots,p.bag]);
C.__now=7000; U.start473(); C.__now=7400; U.release473(); r=C.ARR59[C.ARR59.length-1]; ok('tiro normal não gasta flecha especial',r.ty==='flecha'&&p.bag.flecha_fogo===1);
C.__now=7500; U.start473(); ok('puxar logo depois espera a corda',U.BW473.ready===8050&&U.tension473(8000)===0);
C.__now=7700; tmo=null; U.release473(); ok('soltar antes da hora atira quando der',tmo&&tmo[1]===350);
p.equip={}; ok('sem arco não puxa',!U.start473());
let stopped=0; p.equip={arco:'arco'}; C.__now=9000; L.keydown({code:'KeyX',isTrusted:true,repeat:false,preventDefault(){},stopImmediatePropagation(){ stopped=1; }});
ok('X de verdade segura o tiro de antes',stopped===1&&U.BW473.on===1); U.cancel473();
stopped=0; L.keydown({code:'KeyX',isTrusted:false,repeat:false,preventDefault(){},stopImmediatePropagation(){ stopped=1; }}); ok('controle e botão seguem com o tiro normal',stopped===0&&!U.BW473.on);
ok('guia explica',C.help177().includes('segure <b>X</b>'));
ok('versão',C.VER214==='473');
report('arco que tensiona 473');
