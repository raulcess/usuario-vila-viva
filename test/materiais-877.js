// Parte 877: materiais que dá para conseguir. Uso: node test/materiais-877.js public/vila-viva.html
require('./_ia586')(process.argv[2],(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`lobby=false; auto=false; S.explored.fill(1); S.day=20; for(const k of RES) S.stock[k]=600; 0`);
  ok('a tempestade de manhã deixa cristal no dia seguinte',J(`(()=>{ let n=0; for(let i=0;i<N&&n<20;i++) if(S.ground[i]===G.MOUNT&&S.obj[i]===O.NONE){ S.obj[i]=O.ROCK; n++; } if(!n) for(let i=0;i<N&&n<20;i++) if(S.ground[i]===G.GRASS&&S.obj[i]===O.NONE&&Math.hypot(i%W-S.center.x,(i/W|0)-S.center.y)>12){ S.ground[i]=G.MOUNT; S.obj[i]=O.ROCK; n++; } S.trov856=[]; S.t=20.3; wxSet('tempestade'); wxSet('chuva',.2); S.t=21; S.day=21; const a=S.trov856.length; S.day=20; S.weather='chuva'; newDay(); return [a,S.trov856.length>0]; })()`).join()==='0,true');
  ok('sem tempestade não deixa',J(`(()=>{ S.trov856=[]; S.st877=0; S.weather='sol'; newDay(); return S.trov856.length; })()`)===0);
  ok('roupa de festa pede duas lembranças',J(`Object.values(K859.ids).every(k=>Object.values(ITEMS[k].cost)[0]===2)`));
  ok('convidado ganha a lembrança uma vez',J(`(()=>{ const r0=role, f0=S.fest; const p=me(); p.bag.fita_arraial=0; S.fest={k:'arraial',st:'on',day:20,grand:1,need:{},got:{}}; role='guest'; const a=[souv877(),souv877(),p.bag.fita_arraial]; role=r0; S.fest=f0; return a; })()`).join()==='true,false,2');
  ok('a feira da vila filha vende os três, com limite por dia',J(`(()=>{ const c=S.center; S.vf662={k:'mata',x:c.x+20,y:c.y,n:'Mata Nova',d:1,cd:1,st:{},tot:{},ob:{cab:0,dep:0,ofi:0},ppl:[],x876:{n:20,l:0,b:[]}}; const p=me(); p.bag={moedas:999}; const a=buy877(p,'sisal'); S.vf662.x876.l=1; CAD.fr877=null; const h=html877(p); const b=[]; for(let i=0;i<7;i++) b.push(buy877(p,'rede_aldeia')?0:1); return [!!a,['rede_aldeia','ferro_serra','sisal'].every(k=>h.includes('data-fr877="'+k)),b.join(''),p.bag.rede_aldeia,p.bag.moedas]; })()`).join()==='true,true,1111110,6,867');
  E(`S.vf662=null; 0`); step(3);
});
