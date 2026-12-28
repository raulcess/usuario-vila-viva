// Parte 734: alegria com altos e baixos, vontades da vila, cofre que gasta e casa reformada só com gente. Uso: node test/vontade-734.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u734';
  ok('parte carregada',E(`!!${U}`));
  ok('alegria: cresce com o que é bom, nunca passa da soma antiga e cai com a era',E(`(()=>{ const c=${U}.curve734; return c(218,-16,7)>55&&c(218,-16,7)<80&&c(100,0,7)<c(200,0,7)&&c(10,0,0)<=55&&c(150,0,3)>c(150,0,6)&&c(0,-60,2)===0; })()`));
  ok('a conta que aparece na tela fecha',E(`(()=>{ S.era=4; computeJoy(); return Math.abs(45+S.joyF.reduce((a,f)=>a+f[0],0)-S.joyT)<=1||S.joyT===0; })()`));
  E(`while(pop()<20) spawnVillager(pickProf(),S.center.x,S.center.y+2); S.era=3; S.day=20; S.t=20.4; for(const k in S.stock) S.stock[k]=300; S.vt734=null; window.__v=${U}.want734();`);
  ok('nasce uma vontade que cabe na era',E(`!!__v&&__v.st==='w'&&${U}.VT734[__v.k].era<=3&&${U}.text734(__v).length>5`),E(`JSON.stringify(__v)`));
  ok('atender paga e alegra',E(`(()=>{ Object.assign(S.vt734,{k:'abono',st:'w',n:20,d:20}); S.stock.moedas=500; computeJoy(); const j=S.joyT, e=S.ents.find(e=>!PROF[e.prof].child&&!player721(e)), m=e.bag.moedas|0; const w=${U}.meet734('Ana'); return w===null&&S.stock.moedas===440&&(e.bag.moedas|0)===m+3&&S.joyT>=j+10; })()`));
  ok('sem material não atende',E(`(()=>{ Object.assign(S.vt734,{k:'remedio',st:'w',n:40,d:20}); S.stock.remedio=1; const w=${U}.meet734(''); return typeof w==='string'&&S.vt734.st==='w'&&S.stock.remedio===1; })()`));
  ok('não atendida, desanima um pouco e passa',E(`(()=>{ S.vt734.d=S.day-4; ${U}.day734(); const a=S.vt734.st; computeJoy(); const f=S.joyF.some(f=>f[0]===-8); S.vt734.d=S.day-3; const k=pop; S.era=0; ${U}.day734(); S.era=3; return a==='no'&&f&&S.vt734.st===''; })()`),E(`JSON.stringify(S.vt734)`));
  ok('cofre paga mão de obra e não passa da reserva',E(`(()=>{ const sp=spot282(2,2), b=addBld('casa',sp.x,sp.y,false,'vila'); b.need=50; b.prog=0; S.stock.moedas=700; S.nb557=null; S.vt734.ab=S.day; const o=${U}.spend734(); return o.obra>0&&b.prog>0&&S.stock.moedas===700-o.obra&&S.stock.moedas>=120; })()`));
  ok('cofre baixo não gasta',E(`(()=>{ S.stock.moedas=150; const o=${U}.spend734(); return S.stock.moedas===150&&!o.obra&&!o.abono; })()`));
  ok('cofre cheio divide um abono',E(`(()=>{ S.stock.moedas=3000; S.vt734.ab=0; const o=${U}.spend734(); return o.abono>0&&S.vt734.ab===S.day; })()`));
  ok('casa vazia demais não é reformada',E(`(()=>{ HC282={t:S.t,s:S,v:{pub:200,need:40,wip:0,short:-160}}; const a=${U}.room734(); HC282={t:S.t,s:S,v:{pub:40,need:40,wip:0,short:0}}; const b=${U}.room734(); HC282={t:-9,v:null}; return !a&&b; })()`));
  ok('a próxima era escolhe a casa mais adiantada',E(`(()=>{ blds().filter(b=>!b.done).forEach(completeBld); let L=blds().filter(b=>b.type==='casa'&&b.done); while(L.length<3){ const s=spot282(2,2); addBld('casa',s.x,s.y,true,'vila',true); L=blds().filter(b=>b.type==='casa'&&b.done); } L.forEach(b=>b.lvl=1); L[1].lvl=2; S.era=4; EC733.t=-9; for(const k in S.stock) S.stock[k]=300; blds().forEach(b=>delete b.upg); HC282={t:-9,v:null}; villagePlanner(); return !!L[1].upg; })()`));
  ok('fica no save e save estranho não quebra',E(`(()=>{ ${U}.want734(); const r=JSON.stringify(snapshot()), o=JSON.parse(r).vt734; const c=${U}.clean734({k:'xx',st:'zz',it:'<b>',n:9e9,last:['festa','q']}); return !!o&&loadFrom(r)&&S.vt734.k===o.k&&c.k===''&&c.st===''&&c.it===''&&c.n===200&&c.last.length===1; })()`));
  ok('aparece no Clima social',E(`(()=>{ Object.assign(S.vt734,{k:'festa',st:'w',n:20}); return /Vontade da vila/.test(humorHTML())&&/data-vt734/.test(humorHTML()); })()`));
});
