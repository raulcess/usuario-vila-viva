// Parte 339: detalhes vivos nas cavernas. Roda sem navegador.
// Uso: node test/masmorra-339.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const line=pre=>{ const i=html.indexOf(pre); return html.slice(i,html.indexOf('\n',i)); };
const sc=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>')); try{ new vm.Script(sc); ok('script do jogo compila',true); }catch(e){ ok('script do jogo compila',false,e.message); }
let rects=0, lite=false; const g={save(){},restore(){},setTransform(){},fillRect(){ rects++; },set fillStyle(v){}};
let sd=7; const M2=Object.create(Math); M2.random=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
const C={Math:M2,T:16,R:()=>{ rects++; },ctx:g,DPR:1,VW:800,VH:600,tilePx:()=>36,lerp:(a,b,t)=>a+(b-a)*t,dgLightR:()=>2.8,liteOn:()=>lite}; vm.createContext(C);
vm.runInContext([fn('hash2'),fn('cave335'),line('var LV339='),fn('deco339'),fn('draw339'),fn('lit339'),fn('live339'),'this.deco=deco339;this.draw=draw339;this.lit=lit339;this.live=live339;this.LV=LV339;'].join('\n'),C);
ok('pedrinhas no chão de qualquer caverna; musgo e rachaduras só nas de pedra',C.deco('gelo',.05,true,false)==='pedras'&&C.deco('pedra',.1,false,true)==='musgo'&&C.deco('gelo',.1,false,true)===null&&C.deco('pedra',.5,true,false)===null);
ok('luz dos enfeites: forte perto de você, nada longe',C.lit({px:5,py:5},5,5,2.8)===1&&C.lit({px:5,py:5},12,5,2.8)===0);
// andar de teste com paredes de frente
const w=16,h=10,T0=new Uint8Array(w*h); for(let y=3;y<9;y++) for(let x=1;x<15;x++) T0[y*w+x]=1;
const D={ci:{n:'Gruta',t:1},w,h,t:T0,seen:new Uint8Array(w*h).fill(1),px:7,py:5,fx:7,fy:5,moveP:1,floor:1,th337:'pedra',obj:new Map()};
C.DG=D; C.me=()=>({}); C.live(1); rects=0; for(let k=0;k<30;k++){ if(k===10){ D.px=8; } C.live(1+k*.05); }
ok('poeira, gotas e passos são desenhados',rects>30,rects);
let maxD=0, seenD=0; for(let k=0;k<60;k++){ C.live(3+k*.05); maxD=Math.max(maxD,C.LV.drops.length); seenD+=C.LV.drops.length; }
ok('gotas pingam das paredes e somem (no máximo 14 de cada vez)',seenD>0&&maxD<=14,[seenD,maxD]);
ok('andar deixa poeirinha nos pés',C.LV.puffs.length>0||rects>0);
C.LV.nextBat=0; C.LV.bat=null; C.live(3); ok('morcego aparece de vez em quando',!!C.LV.bat);
lite=true; rects=0; C.live(4); ok('modo leve desliga tudo',rects===0);
lite=false; C.DG={ci:{xp:'a'},exp:'a',w,h,t:T0,seen:D.seen,px:1,py:1,fx:1,fy:1,moveP:1}; rects=0; C.live(5); ok('expedição fica como está',rects===0);
let err=null; try{ for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const i=y*w+x; C.draw({},D,i,x,y,x*16,y*16,!!T0[i],null,1); } }catch(e){ err=e.message; } ok('pedrinhas e musgo desenham sem erro',!err,err);
const i0=html.indexOf('// ===== Parte 339'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('enfeites ligados ao desenho e limpos a cada andar',/DEC337\.push\(draw339\)/.test(blk)&&/live339\(time\)/.test(blk)&&/LV339\.drops=\[\]; LV339\.puffs=\[\]; LV339\.bat=null;/.test(blk));
ok('sem eval no código',!/\beval\(/.test(blk));
console.log(`${n}/${t} ${n===t?'OK masmorra 339':'FALHOU masmorra 339'}`); process.exit(n===t?0:1);
