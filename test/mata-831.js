// Parte 831: mata que volta, casa quente e mais famílias. Uso: node test/mata-831.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`lobby=false; auto=true; while(pop()<70) spawnVillager('lenhador',S.center.x,S.center.y+2,24); S.explored.fill(1); S.season=0; 0`);
  ok('conta de mudas',J(`[goal831(20),goal831(90),goal831(500),plant831(-5,9),plant831(300,10),plant831(300,0),plant831(10,10)]`).join()==='170,345,380,0,22,4,2');
  E(`{ let k=0; for(let i=0;i<N;i++) if(TREE831(S.obj[i])&&k++%12){ S.obj[i]=O.NONE; S.amt[i]=0; } window.T0=forest831().at.length; } 0`);
  ok('mata rala volta ao longo dos dias',J(`(()=>{ for(let d=0;d<8;d++) day831(); return forest831().at.length-T0; })()`)>70);
  ok('nenhuma muda em cima de estrada, prédio ou gente',J(`(()=>{ let r=0; S.blds; for(const b of blds()) for(let y=0;y<b.h;y++) for(let x=0;x<b.w;x++) if(TREE831(S.obj[idx(b.x+x,b.y+y)])) r++; return r; })()`)===0);
  ok('no inverno não planta',J(`(()=>{ S.season=3; const n=day831(); S.season=0; return n; })()`)===0);
  ok('mata rala: lenhador traz toras de fora, no máximo o que falta',J(`(()=>{ const O2=S.obj.slice(), A2=S.amt.slice(); for(let i=0;i<N;i++) if(TREE831(S.obj[i])) S.obj[i]=O.NONE; S.season=3; S.stock.madeira=5; day831(); const g=S.stock.madeira-5; S.stock.madeira=9999; day831(); const h=S.stock.madeira-9999; S.season=0; for(let i=0;i<N;i++){ S.obj[i]=O2[i]; S.amt[i]=A2[i]; } return g>20&&h===0; })()`));
  ok('mata cheia não planta',J(`(()=>{ const p=K831.max,b=K831.base; K831.base=0; K831.per=0; const n=day831(); K831.base=b; K831.per=2.5; return n; })()`)===0);
  ok('carvão aquece e guarda o da usina',J(`(()=>{ S.stock.carvao=20; S.stock.moedas=0; const f=heat831(40); return [f,S.stock.carvao]; })()`).join()==='16,12');
  ok('o cofre compra o resto',J(`(()=>{ S.stock.carvao=0; S.stock.moedas=500; const f=heat831(20); return [f,S.stock.moedas<500,S.stock.moedas>=60]; })()`).join()==='0,true,true');
  ok('sem carvão e sem moeda passa frio',J(`(()=>{ S.stock.carvao=0; S.stock.moedas=10; return heat831(20); })()`)===20);
  ok('infância dura mais com escola e igual sem',J(`[1,2,3].map(g=>{ let a=0,d=0; while(a<14&&d<60){ a+=grow831(g,d,5); d++; } return d; })`).every((v,i)=>v===[14,12,10][i]||Math.abs(v-[14,12,10][i])<=1));
  E(`{ const A=S.ents.filter(e=>!isKid(e)&&relFree(e)&&!player721(e)&&!e.partner&&e.age>=18&&e.age<=50); for(let i=0;i+1<A.length;i+=2){ relAdd(A[i],A[i+1],30); relAdd(A[i+1],A[i],30); } S.wedding=null; } 0`);
  ok('mais casais por dia, sem família entre si',J(`(()=>{ let n=0; for(let d=0;d<3;d++) n+=pairs831(); return n>=3&&S.ents.every(e=>!e.partner||(entOf(e.partner)&&entOf(e.partner).partner===e.id)); })()`));
  ok('perto do teto a vaga é de quem nasce',J(`(()=>{ const a=[birth831(1),come831()]; const k=K733.pop; K733.pop=pop()+2; const b=[birth831(1),come831()], c=arrive721(); K733.pop=k; return [...a,...b,c]; })()`).join()==='0.5,0.8,0.85,0.2,0');
  ok('quem joga não é casado pela vila',J(`(()=>{ lobby=false; auto=false; const p=me(); p.partner=0; for(const o of S.ents) if(o!==p) relAdd(p,o,90); for(let d=0;d<6;d++) pairs831(); auto=true; return !p.partner; })()`)); step(5);
});
