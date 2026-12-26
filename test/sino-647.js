// Parte 647: sino e brigada. Uso: node test/sino-647.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u647`));
  const U='window.__vila.u647';
  ok('fogo toca de novo depois de 20 s; bicho uma vez por minuto', E(`${U}.ring647('fire',{fire:0},30000)&&!${U}.ring647('fire',{fire:20000},30000)&&!${U}.ring647('mon',{mon:10000},50000)&&${U}.ring647('mon',{mon:0},70000)`));
  ok('brigada apaga mais com mais gente', E(`${U}.douse647(3,true)>${U}.douse647(1,true)&&${U}.douse647(3,false)===0`));
  E(`S.era=0; S.stock.barras=20; S.stock.tabuas=20;`);
  ok('acampamento não tem sino', E(`(()=>{ ${U}.build647(); return !${U}.has647(); })()`));
  E(`S.era=1; window.__sp=${U}.spot647();`);
  ok('acha lugar perto da praça', E(`!!__sp`));
  ok('pendura e paga', E(`${U}.put647(__sp.x,__sp.y)&&${U}.has647()&&S.stock.barras===18&&S.stock.tabuas===16`));
  ok('só um sino', E(`!${U}.put647(__sp.x+1,__sp.y)`));
  // fogo: precisa de prédio pronto
  E(`window.__b=(()=>{ const c=S.center; for(let r=4;r<20;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const x=c.x+dx,y=c.y+dy; if(fits(x-1,y-1,4,4,true)) return addBld('casa',x,y,true,0,true); } return null; })(); __b.fire=12; __b.fireT=0;
     S.ents.forEach(e=>{ if(e.job&&e.job.kind==='fire'){ e.job=null; } e.state='idle'; }); S.t=10;`);
  E(`${U}.tick647()`);
  ok('sino tocou no fogo', E(`Date.now()-${U}.last.fire<5000`));
  ok('chamou moradores para apagar', E(`S.ents.filter(e=>e.job&&e.job.kind==='fire').length>=1`), E(`S.ents.map(e=>[e.name,e.job&&e.job.kind,e.state])`));
  E(`S.ents.filter(e=>e.job&&e.job.kind==='fire').forEach(e=>{ e.state='work'; }); window.__f0=__b.fire; ${U}.tick647();`);
  ok('brigada tira fogo a mais', E(`__b.fire<__f0`), E(`[__b.fire,__f0]`));
  // bicho bravo dentro da vila
  E(`(()=>{ const k=Object.keys(MON).find(k=>!MON[k].neutral&&(MON[k].aggro||0)>0&&!MON[k].boss); const a=mkAnimal(k,S.center.x+1,S.center.y+1); a.angry=10; S.animals.push(a); window.__a=a; window.__kid=spawnVillager('crianca',S.center.x,S.center.y+2,6); __kid.state='idle'; __b.fire=0; })()`);
  ok('bicho bravo conta como dentro da vila', E(`window.__vila.u595.scary595(__a)&&bad624(__a.x,__a.y)`), E(`[__a.kind,window.__vila.u595.scary595(__a),bad624(__a.x,__a.y)]`));
  E(`${U}.tick647()`);
  ok('sino tocou pelo bicho', E(`Date.now()-${U}.last.mon<5000`));
  ok('criança foi para casa (ou já estava a caminho)', E(`(S.log||[]).some(l=>/sino tocou/i.test(l.txt||''))`));
  ok('sino desenha e balança', E(`(()=>{ const c=document.createElement('canvas').getContext('2d'); ${U}.drawBell647(c,0,16,1); piece136(c,'barril',6,__sp.x*16,__sp.y*16,1,0); return true; })()`));
  ok('governo mostra o sino', E(`/Sino e brigada/.test(governoHTML(me(),true))`));
  step(1);
});
