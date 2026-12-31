// Parte 901: abrir a vila desenhando o mapa e a névoa em volta da câmera na hora e o resto aos poucos. Uso: node test/abrir-901.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('blocos da névoa cobrem o mapa fora da área, os mais perto primeiro',J(`(()=>{ const L=fogBlocks901(112,112,40,40,60,60,16); const cobre=new Set(); L.forEach(([a,b,c,d])=>{ for(let y=b;y<=d;y++) for(let x=a;x<=c;x++) cobre.add(y*112+x); }); let falta=0; for(let y=0;y<112;y++) for(let x=0;x<112;x++){ const dentro=x>=48&&x<=47+16&&y>=48&&y<=47+16; if(!cobre.has(y*112+x)&&!(x>=40&&x<=60&&y>=40&&y<=60)) falta++; } const d=r=>Math.abs((r[0]+r[2])/2-50)+Math.abs((r[1]+r[3])/2-50); return falta===0&&d(L[0])<=d(L[L.length-1]); })()`));
  ok('a abertura suave terminou depois de abrir',J(`window.__vila.u901.open()===false`));
  ok('na abertura suave, a névoa da área da câmera sai na hora e o resto entra na fila',J(`(()=>{ const U=window.__vila.u901; U.setOpen(true); let n=0; const f0=fogRegion47; fogRegion47=function(){ n++; return f0.apply(this,arguments); }; try{ drawFog(); } finally{ fogRegion47=f0; U.setOpen(false); } return n===1&&FQ901.length>5; })()`));
  ok('a fila da névoa termina em poucos quadros',J(`(()=>{ for(let i=0;i<400&&FQ901.length;i++) rdTick91(50); return FQ901.length===0; })()`));
  ok('fora da abertura, a névoa é desenhada inteira',J(`(()=>{ drawFog(); return FQ901.length===0; })()`));
});
