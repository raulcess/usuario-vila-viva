// Parte 805: vila grande mais leve. Uso: node test/leve-805.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`lobby=false; auto=true; 0`);
  ok('fora da tela não desenha, na tela sim',J(`(()=>{ SEE805={x0:10,y0:10,x1:30,y1:30}; const a=[see805(ctx,20,20,1,1),see805(ctx,40,20,1,1),see805(ctx,20,5,1,1),see805(ctx,8,20,4,1),see805({},90,90,1,1)]; SEE805=null; a.push(see805(ctx,90,90,1,1)); return a; })()`).join()==='true,false,false,true,true,true');
  ok('cada árvore tem a sua vaga',J(`(()=>{ TS47.clear(); const cv=document.createElement('canvas'); cv.width=32; cv.height=48; const s=new Set(); let same=0; for(let i=0;i<400;i++){ const q=slot805(cv); TS47.set('t'+i,q); const k=FO805.indexOf(q.c)+':'+q.x+':'+q.y; if(s.has(k)) same++; s.add(k); if(q.x+32>q.c.width||q.y+48>q.c.height) same++; } TS47.clear(); return [same,s.size]; })()`).join()==='0,400');
  E(`{ const s=spot282(2,3); addBld('casa',s.x,s.y,false,'vila'); window.OB=blds().find(b=>!b.done&&!b.st&&!b.upg); OB.need=100; OB.prog=0; R805.skip=0; R805.draw=0; } 0`);
  ok('a obra anda igual e desenha só por fase',J(`(()=>{ let k=S.policy==='expansao'?1.5:1; const p0=OB.prog; for(let i=0;i<40;i++) workBld(OB,1); return [OB.prog>p0+39,R805.draw>=3&&R805.draw<=16,R805.skip>=20]; })()`).every(Boolean));
  ok('e termina',J(`(()=>{ for(let i=0;i<200&&!OB.done;i++) workBld(OB,1); return OB.done; })()`));
  ok('a procura vê os mesmos lugares ocupados',J(`(()=>{ const m=new Set(); S.ents.forEach(e=>m.add(e.y*4096+e.x)); S.animals.forEach(a=>m.add(a.y*4096+a.x)); let dif=0; for(let y=0;y<H;y+=1) for(let x=0;x<W;x+=1){ const a=occupied(x,y); OC805=m; const b=occupied(x,y); OC805=null; if(a!==b) dif++; } return dif; })()`)===0);
  ok('a procura acha terreno livre',J(`(()=>{ const s=spot282(2,3); return !!s&&!occupied(s.x,s.y); })()`));
  ok('depois da procura volta ao normal',J(`OC805===null&&occupied(me().x,me().y)`)); step(5);
});
