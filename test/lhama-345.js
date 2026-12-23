// Parte 345: lhama. Roda sem navegador: tira o bloco da Parte 345 do jogo e testa com o resto de mentira.
// Uso: node test/lhama-345.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const a=html.indexOf('// ===== Parte 345:'), b=html.indexOf("console.warn('Parte 345'",a); const blk=html.slice(a,html.indexOf('\n',b));
const rects=[]; const canvas=()=>({width:0,height:0,getContext:()=>({set fillStyle(v){}, fillRect(x,y,w,h){ rects.push([x,y,w,h]); }}),toDataURL:()=>'data:la'});
const calls=[]; let night=false, monte=true; const cx={fillRect(x,y,w,h){ rects.push([x,y,w,h]); }};
const ctx={ Math, Object, String, console, window:{}, document:{createElement:canvas},
  PROD:{}, LABEL:{}, WEIGHT:{}, VALUE:{}, RES:[], ICONS:{}, FAN:{}, BICHO:{}, QTAME:{}, ITEMS:{}, CRIT:{},
  CR:(c,X,Y,f)=>(x,y,w,h,col)=>c.fillRect(X+(f>0?x:16-x-w),Y+y,w,h), R:(c,x,y,w,h)=>c.fillRect(x,y,w,h),
  fsp:(c,k)=>calls.push(k), wildKinds:p=>['cavalo'], hour:()=>night?22:10, S:{center:{x:0,y:0}}, gHab:{monte:()=>monte} };
vm.createContext(ctx); vm.runInContext(blk,ctx); const U=ctx.window.__vila.u345;
ok('lã fina vira material com nome, peso, valor e ícone',ctx.PROD.la_fina&&ctx.LABEL.la_fina==='Lã fina'&&ctx.WEIGHT.la_fina>0&&ctx.VALUE.la_fina>0&&ctx.RES.includes('la_fina')&&ctx.ICONS.la_fina==='data:la');
const L=ctx.FAN.lhama; ok('lhama à venda no celeiro, com lã fina quase todo dia',L&&L.b==='celeiro'&&L.prod[0][0]==='la_fina'&&L.prod[0][1]>=.5&&L.price>0&&L.lv>0);
ok('abater dá carne e couro',L.meat.carne>0&&L.meat.couro>0);
const B=ctx.BICHO.lhama; ok('montaria que leva carga e aguenta frio',B.m===1&&B.b.carry>=20&&B.b.warm>=1&&B.food==='ervas'&&B.need>=4);
ok('missão de domar aceita lhama',Array.isArray(ctx.QTAME.lhama));
const C=ctx.ITEMS.casaco_lhama; ok('casaco de lã fina na alfaiataria, mais quente que a capa de lobo',C.slot==='roupa'&&C.at==='alfaiataria'&&C.cost.la_fina>0&&C.b.warm>=4);
const far=p=>({x:p,y:0});
ok('aparece solta no pé da montanha, de dia, longe da vila',ctx.wildKinds(far(20)).filter(k=>k==='lhama').length===2);
ok('perto da vila não aparece',!ctx.wildKinds(far(5)).includes('lhama'));
night=true; ok('à noite não aparece',!ctx.wildKinds(far(20)).includes('lhama')); night=false;
monte=false; ok('longe das montanhas não aparece',!ctx.wildKinds(far(20)).includes('lhama')); monte=true;
ok('quem já monta uma lhama não acha outra',!ctx.wildKinds(Object.assign(far(20),{mount:{k:'lhama'}})).includes('lhama'));
ok('os outros bichos continuam aparecendo',ctx.wildKinds(far(20)).includes('cavalo'));
rects.length=0; ctx.CRIT.lhama(cx,0,0,1,true,.3); ok('desenho da lhama cabe no quadro 16×16',rects.length>10&&rects.every(([x,y,w,h])=>x>=0&&x+w<=16&&y>=0&&y+h<=16),rects.filter(([x,y,w,h])=>x<0||x+w>16||y<0||y+h>16));
rects.length=0; ctx.CRIT.lhama(cx,0,0,-1,false,0); ok('virada para o outro lado também cabe',rects.every(([x,y,w,h])=>x>=0&&x+w<=16));
rects.length=0; ctx.fsp(cx,'lhama',10,10); ok('celeiro desenha a lhama',rects.length>5&&!calls.length);
ctx.fsp({},'vaca',1,1); ok('celeiro continua desenhando os outros bichos',calls.join()==='vaca');
ok('puras',U.wild345(true,20,true)&&!U.wild345(false,20,true)&&!U.wild345(true,10,true));
// no jogo de verdade
ok('ervas, linha e couro fino existem no jogo',/\bervas:'/.test(html)&&/linha:\{n:/.test(html)&&/couro_fino:\{n:/.test(html));
ok('celeiro aceita ervas como ração',/celeiro:\{cap:4,feed:\['ervas'/.test(html));
ok('bloco fica antes da releitura do save (Parte 284)',a>0&&a<html.indexOf('// ===== Parte 284: save que falhava'));
console.log(`${n}/${t} ${n===t?'OK lhama 345':'FALHOU lhama 345'}`); process.exit(n===t?0:1);
