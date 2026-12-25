// Parte 534: redesenho da virada do dia em pedaços pequenos. Roda sem navegador. Uso: node test/amanhecer-534.js [caminho/vila-viva.html]
const path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const calls=[]; let drawn=0;
const C=load(['534'],{W:112,H:112,cam:{x:50,y:50},rdQ91:[],rdSet91:new Set(),RDT394:false,
  rdTile91(x,y){ const bx=(x>>3)<<3, by=(y>>3)<<3, k=by*112+bx; if(C.rdSet91.has(k)) return; C.rdSet91.add(k); C.rdQ91.push([bx,by,Math.min(111,bx+7),Math.min(111,by+7)]); },
  redrawArea(x0,y0,x1,y1){ calls.push([x0,y0,x1,y1,C.RDT394]); C.__now+=(x1-x0+1)*(y1-y0+1)*0.2; },
  rdPut394(){}, rdTick91(){ return 0; }, drawAll(){ drawn++; C.rdQ91.length=0; C.rdSet91.clear(); }, S:{}},FILE);
const U=C.window.__vila.u534; ok('carregou',!!U);
ok('pura: pedaço pequeno fica pequeno',JSON.stringify(U.rect534(-1,3,1,5,112,112))==='[0,3,1,5]'&&U.small534([0,3,1,5])&&!U.small534([0,0,7,7]));
ok('pura: faixa de 2 linhas e o resto',(()=>{ const [a,b]=U.strip534([8,8,15,15],2); return a.join()==='8,8,15,9'&&b.join()==='8,10,15,15,2'; })());
C.rdPut394(10,10,10,10); C.rdPut394(10,10,10,10); ok('casa que mudou vai sozinha e sem repetir',C.rdQ91.length===1&&C.rdQ91[0].slice(0,4).join()==='10,10,10,10');
C.rdPut394(0,0,30,30); ok('área grande continua em blocos',C.rdQ91.length===1+16);
// um quadro respeita o tempo: cada pedaço custa 0,2 ms por casa
calls.length=0; C.__now=0; const n=C.rdTick91(); ok('um quadro faz só até 6 ms',n>=1&&C.__now<=6+16*0.2+0.01,{n,t:C.__now});
ok('desenha com a marca da fila ligada (Parte 394 não reenfileira)',calls.every(c=>c[4]===true)&&C.RDT394===false);
ok('bloco sai em faixas de 2 linhas',calls.some(c=>c[3]-c[1]===1&&c[2]-c[0]===7));
// tudo acaba saindo e nada fica para trás
let guard=0; while(C.rdQ91.length&&guard++<500){ C.__now=0; C.rdTick91(); }
ok('a fila esvazia',C.rdQ91.length===0&&guard<500);
const cover=new Set(); calls.forEach(c=>{ for(let y=c[1];y<=c[3];y++) for(let x=c[0];x<=c[2];x++) cover.add(x+','+y); });
ok('todas as casas da área grande foram redesenhadas',(()=>{ for(let y=0;y<=30;y++) for(let x=0;x<=30;x++) if(!cover.has(x+','+y)) return false; return true; })());
// mudança nova num bloco já começado volta para a fila
C.rdTile91(40,40); C.__now=0; C.rdTick91(); C.rdTile91(40,40); ok('bloco que já começou aceita mudança nova',C.rdQ91.filter(r=>r.length===4&&r[0]===40&&r[1]===40).length===1);
C.drawAll(); C.rdPut394(10,10,10,10); ok('depois do desenho completo a casa volta a entrar',C.rdQ91.length===1&&drawn===1);
ok('versão',C.VER214==='534');
report('amanhecer sem travar 534');
