// Parte 517: contorno e volume nos monstros, brilho de elite sem desfoque. Roda sem navegador. Uso: node test/contorno-517.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'); const h=fs.readFileSync(FILE,'utf8');
const mkG=()=>{ const g={ops:[],setTransform(){},clearRect(){},fillRect(){ g.ops.push('fill'); },drawImage(){ g.ops.push('img'); },createLinearGradient:()=>({addColorStop(){}}),set globalCompositeOperation(v){ g.ops.push('gco:'+v); },imageSmoothingEnabled:true}; return g; };
const base=[]; const C=load(['517'],{document:{createElement:()=>{ const g=mkG(); return {width:0,height:0,getContext:()=>g}; },addEventListener(){}},drawMon0:(c,a,X,Y)=>base.push([c,X,Y]),liteOn:()=>false,cfgHTML86:()=>'',PREF:{},savePref(){}},FILE);
const U=C.window.__vila.u517; ok('carregou',!!U);
const tgt=mkG(); C.drawMon0(tgt,{kind:'javali'},100,50,0,1); ok('desenha o bicho numa telinha à parte',base.length===1&&base[0][0]!==tgt&&base[0][1]===28&&base[0][2]===28);
ok('cola contorno (4) e o desenho (1)',tgt.ops.filter(o=>o==='img').length===5);
C.liteOn=()=>true; const t2=mkG(); C.drawMon0(t2,{kind:'javali'},100,50,0,1); ok('modo leve desenha direto',base[1][0]===t2&&t2.ops.length===0);
C.liteOn=()=>false; const t3=mkG(); let inner=0; C.glow517(t3,10,10,'rgba(255,205,60,.9)',(g,x,y)=>{ inner++; }); ok('brilho de elite: 8 contornos e o desenho',inner===1&&t3.ops.filter(o=>o==='img').length===9);
U.OL517.on=false; const t4=mkG(); C.drawMon0(t4,{kind:'javali'},1,1,0,1); ok('dá para desligar',base[base.length-1][0]===t4);
ok('elite sem desfoque de sombra',!/shadowBlur=2\.2/.test(h)&&/glow517\(c,X,Y,gold\?/.test(h));
ok('versão',C.VER214==='517');
report('contorno 517');
