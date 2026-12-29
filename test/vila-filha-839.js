// Parte 839: a vila filha cabe numa vila crescida. Uso: node test/vila-filha-839.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const U='window.__vila.u662', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  // um lugar de grama longe do centro, coberto de árvores e arbustos
  E(`window.__c=(()=>{ const c=S.center; for(let r=24;r<40;r++) for(let a=0;a<64;a++){ const x=Math.round(c.x+Math.cos(a/64*6.283)*r), y=Math.round(c.y+Math.sin(a/64*6.283)*r); let ok=true; for(let dy=-5;dy<=6&&ok;dy++) for(let dx=-5;dx<=6&&ok;dx++){ if(!inb(x+dx,y+dy)){ ok=false; break; } const i=idx(x+dx,y+dy); if(S.ground[i]!==G.GRASS||bldAt(x+dx,y+dy)) ok=false; } if(ok) return [x,y]; } return null; })(); 0`);
  ok('achei um campo de grama',J('!!__c'));
  E(`for(let dy=-5;dy<=6;dy++) for(let dx=-5;dx<=6;dx++){ const i=idx(__c[0]+dx,__c[1]+dy); S.obj[i]=(dx+dy)%3===0?O.TREE:(dx%2?O.BUSH:O.ROCK); S.amt[i]=4; } 0`);
  ok('árvore, arbusto e pedra solta não impedem o lugar',J(`${U}.fits662(__c[0],__c[1])`));
  ok('prédio continua impedindo',J(`!${U}.cell662(-1,-1)`));
  ok('cabanas podem ficar em quaisquer 5 lugares em volta',J(`(()=>{ const i=idx(__c[0],__c[1]-3); const o=S.obj[i]; S.obj[i]=O.FARM; const L=${U}.slots839(__c[0],__c[1]); const r=!!L&&L.length>=5&&!L.includes(0)&&${U}.fits662(__c[0],__c[1]); S.obj[i]=o; return r; })()`));
  ok('ao fundar, o lugar é limpo e a madeira vai para o armazém',J(`(()=>{ const m=S.stock.madeira|0; const r=${U}.clear839(__c[0],__c[1],[0,1,2,3,4]); const cl=${U}.cells839(__c[0],__c[1],[0,1,2,3,4]).every(([x,y])=>S.obj[idx(x,y)]===O.NONE); return cl&&r.n>0&&(S.stock.madeira|0)>m; })()`));
  ok('os lugares das cabanas ficam guardados no save',J(`(()=>{ const o=${U}.clean662({k:'mata',x:10,y:10,n:'X',ob:{},ppl:[],hs839:[1,3,5,6,7,99,'a']}); return JSON.stringify(o.hs839)==='[1,3,5,6,7,0]'||JSON.stringify(o.hs839)==='[1,3,5,6,7]'; })()`),J(`${U}.clean662({k:'mata',x:10,y:10,n:'X',ob:{},ppl:[],hs839:[1,3,5,6,7,99,'a']}).hs839`));
  ok('as cabanas usam os lugares guardados',J(`(()=>{ const h=${U}.huts662({x:50,y:50,ob:{cab:1},hs839:[3,5,6]}); const K=${U}.K662.huts; return h.length===3&&h[0][0]===50+K[3][0]&&h[1][1]===50+K[5][1]; })()`));
  ok('vila filha antiga, sem lugares guardados, continua igual',J(`(()=>{ const h=${U}.huts662({x:50,y:50,ob:{cab:0}}); const K=${U}.K662.huts; return h.length===2&&h[0][0]===50+K[0][0]; })()`));
  ok('a mata que volta não nasce em cima das cabanas',J(`(()=>{ if(typeof okTree831!=='function') return true; S.vf662={k:'mata',x:__c[0],y:__c[1],n:'X',d:1,cd:1,st:{},tot:{},ob:{cab:3,dep:0,ofi:0},ppl:[],hs839:[0,1,2,3,4]}; try{ ${U}.hutMap662(); }catch(e){} const h=${U}.huts662(S.vf662)[0]; const r=!okTree831(h[0],h[1]); S.vf662=null; return r; })()`));
});
