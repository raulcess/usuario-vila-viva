// Parte 696: ferramentaria. Uso: node test/ferramentaria-696.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u696';
  ok('parte carregada', E(`!!${U}&&!!BD.ferramentaria`));
  ok('melhor guardada por tipo, ignorando a gasta', E(`(()=>{ const L=[{id:'machado_pedra',d:5},{id:'machado_ferro',d:0},{id:'machado_cobre',d:3},{id:'picareta_ferro',d:9}]; return ${U}.best696(L,'machado').id==='machado_cobre'&&${U}.best696(L,'picareta').id==='picareta_ferro'&&!${U}.best696(L,'foice'); })()`));
  E(`const c=S.center; let sp=null; for(let r=6;r<30&&!sp;r++) for(let dy=-r;dy<=r&&!sp;dy++) for(let dx=-r;dx<=r&&!sp;dx++){ if(Math.max(Math.abs(dx),Math.abs(dy))===r&&fits(c.x+dx,c.y+dy,2,2,true)) sp={x:c.x+dx,y:c.y+dy}; } clear282(sp.x,sp.y,2,2); window.__b=addBld('ferramentaria',sp.x,sp.y,true,'vila'); S.fr696={L:[]};
     window.__v=S.ents.find(e=>e.id!==S.ctrl&&!PROF[e.prof].child); if(__v.equip) delete __v.equip.machado;`);
  ok('morador sem ferramenta guardada usa só a dele', E(`toolTier(__v,'machado')===0`));
  E(`const p=me(); p.items=(p.items||[]).filter(x=>x!=='machado_ferro'); p.items.push('machado_ferro'); delete p.equip.machado; window.__w=${U}.give696(p,'machado_ferro');`);
  ok('doa ferramenta que sobrou', E(`__w===null&&S.fr696.L.length===1&&!me().items.includes('machado_ferro')`), E(`__w`));
  ok('morador passa a trabalhar com ela', E(`toolTier(__v,'machado')===ITEMS.machado_ferro.tier`));
  ok('o jogador não ganha nada sem pegar emprestado', E(`toolTier(me(),'machado')===0`));
  E(`const p=me(); p.equip.machado='machado_pedra'; p.items.includes('machado_pedra')||p.items.push('machado_pedra'); window.__b0=bonus(p,'wood'); window.__w=${U}.borrow696(p,0); window.__b1=bonus(p,'wood');`);
  ok('emprestado vale como a melhor ferramenta do dia', E(`__w===null&&toolTier(me(),'machado')===ITEMS.machado_ferro.tier&&__b1-__b0===(ITEMS.machado_ferro.b.wood||0)-(ITEMS.machado_pedra.b.wood||0)`), E(`[__w,__b0,__b1]`));
  ok('não doa a que está em uso', E(`!!${U}.give696(me(),'machado_pedra')`));
  ok('a mesma não é emprestada duas vezes no dia', E(`/já foi emprestada|já pegou/.test(${U}.borrow696(me(),0))`));
  E(`S.day++; `);
  ok('na virada do dia o empréstimo acaba', E(`toolTier(me(),'machado')===ITEMS.machado_pedra.tier`));
  E(`S.fr696.L[0].d=1; window.__g=${U}.day696();`);
  ok('a guardada gasta e some no fim', E(`__g===1&&S.fr696.L.length===0`));
  ok('limpeza do save', E(`${U}.clean696({L:[{id:'machado_ferro',d:999},{id:'espada',d:5},{id:'xx'}]}).L.length===1`));
  ok('painel e desenho não quebram', E(`/Guardadas/.test(bldPanel(__b,me()))&&(${U}.draw696({fillRect(){},set fillStyle(v){}},__b,0,0),true)`));
  step(1);
});
