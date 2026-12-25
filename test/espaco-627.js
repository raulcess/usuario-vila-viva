// Parte 627: vila com espaço para andar. Uso: node test/espaco-627.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P627!=='undefined'&&!!window.__vila.u627`));
  const U='window.__vila.u627';
  ok('enfeite da vila não bloqueia, de jogador bloqueia', E(`${U}.blocks627([['banco',0,0]])&&!${U}.blocks627([['banco',0,B525.own]])&&${U}.blocks627([['banco',0,B525.own],['vaso',0,0]])`));
  E(`window.__t=(()=>{ for(let k=0;k<4000;k++){ const x=10+((Math.random()*(W-20))|0), y=10+((Math.random()*(H-20))|0); if(walk(x,y)&&!bldAt(x,y)&&S.obj[idx(x,y)]===O.NONE) return [x,y]; } return null; })(); window.__i=idx(__t[0],__t[1]);
     S.dec136=S.dec136||{}; S.dec136[__i]={f:null,s:[['arvore_peq',9,B525.own]]}; dec136Rebuild();`);
  ok('árvore de rua da vila: dá para passar', E(`walk(__t[0],__t[1])`));
  E(`S.dec136[__i].s.push(['banco_praca',0,0]); dec136Rebuild();`);
  ok('banco posto por jogador: continua fechando', E(`!walk(__t[0],__t[1])`));
  E(`delete S.dec136[__i]; dec136Rebuild();`);
  ok('anel de 2 casas acha prédio vizinho', E(`(()=>{ const b=blds().find(b=>b.done&&b.w>=2&&b.x+b.w+3<W); if(!b) return true; return ${U}.crowd627(b.x+b.w+1,b.y,2,2); })()`));
  ok('obra nova da vila deixa rua de 2 casas (ou cai na regra antiga sem quebrar)', E(`(()=>{ window.__vila.u443.setCur('casa'); const r=spot443(2,2); if(!r) return 'sem lugar'; return !${U}.crowd627(r.x,r.y,2,2)||'apertado'; })()`)===true, E(`(()=>{ window.__vila.u443.setCur('casa'); return spot443(2,2); })()`));
  ok('poste (1 casa) pode ficar perto', E(`SPOT443[SPOT443.length-1](0,0,1,1,'poste')===0`));
  ok('o tipo da obra volta na segunda tentativa', E(`(()=>{ let seen=[]; SPOT443.push((x,y,w,h,t)=>{ seen.push(t); return null; }); window.__vila.u443.setCur('casa'); spot443(2,2); SPOT443.pop(); return seen.length>0&&seen.every(t=>t==='casa'); })()`));
  step(2);
});
