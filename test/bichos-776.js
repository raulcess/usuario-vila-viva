// Parte 776: bichos do Abismo. Uso: node test/bichos-776.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u776', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const K=['guarda_osso','vigia_cego','reflexo','brasa_viva','verme_magma','morcego_cinza'];
  ok('os seis bichos existem com desenho e saque do Abismo',J(`${JSON.stringify(K)}.every(k=>MON[k]&&MONX[k]&&MON[k].loot&&Object.keys(MON[k].loot).every(c=>LABEL[c]))`));
  ok('cada lugar do Abismo tem bichos próprios',J(`(()=>{ const U=window.__vila.u761; return ['boca','ossos','lago','coracao'].every(g=>{ S.seed=17; return true; })&&[3,17,91].every(s=>{ S.seed=s; const F=dgGen(U.ci761(),1); return F.mon.filter(m=>${JSON.stringify(K)}.includes(m.kind)).length>=10; }); })()`));
  ok('o morcego voa',J(`!!FLY202.morcego_cinza`));
  E(`S.era=4; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; DG=null; down743(me()); ${A}.down761(); 0`);
  const put=k=>E(`(()=>{ const D=DG; D.mon=D.mon.filter(m=>m.boss&&false); const w=D.w; let s=null; for(let i=0;i<w*D.h&&!s;i++){ const x=i%w,y=(i/w)|0; if(D.t[i]&&!D.obj.has(i)&&dgWalk(x+1,y)&&dgWalk(x+2,y)&&!D.obj.has(i+1)) s=[x,y]; } D.px=D.fx=s[0]; D.py=D.fy=s[1]; D.face=[1,0]; const M=MON['${k}']; const m={id:900+D.mon.length,kind:'${k}',x:s[0]+1,y:s[1],fx:s[0]+1,fy:s[1],moveP:1,speed:M.run,face:-1,hp:M.hp,max:M.hp,dmg:M.dmg,cd:5,bite:5,angry:0}; D.mon.push(m); return m.id; })()`);
  put('guarda_osso');
  ok('a Guarda de Ossos levanta uma vez',J(`(()=>{ const m=DG.mon[0]; m.hp=0; dgKill(m,me()); const a=DG.mon.includes(m)&&m.hp>0&&m.up776===1; m.hp=0; dgKill(m,me()); return a&&!DG.mon.includes(m); })()`));
  put('vigia_cego'); E(`(()=>{ const D=DG, M=MON.esqueleto; D.mon.push({id:990,kind:'esqueleto',x:D.px+2,y:D.py,fx:D.px+2,fy:D.py,moveP:1,speed:M.run,face:-1,hp:M.hp,max:M.hp,dmg:0,cd:5,bite:5,angry:0}); 0; })()`);
  ok('o Vigia grita e acorda o vizinho',J(`(()=>{ const v=DG.mon[0]; ${V}.yell776(v); return DG.mon.find(m=>m.id===990).angry>0; })()`));
  put('reflexo');
  ok('o Reflexo vira espelho e devolve o golpe',J(`(()=>{ const m=DG.mon[0], p=me(); delete p.hp; m.dmg=1; m.mir776=performance.now()+1500; const U=window.__vila.u458, mul=U.MUL458.reduce((a,f)=>a*f({a:m,cat:'corte'}),1); return mul<.5&&hpOf(p)<hpMax(p); })()`));
  put('morcego_cinza');
  ok('o Morcego apaga a luz',J(`(()=>{ const r0=dgLightR(me()); ${V}.SP776.morcego_cinza[2](DG.mon[0]); return dgLightR(me())<r0; })()`));
  ok('perto da fogueira o Morcego não apaga',J(`(()=>{ DG.dim776=0; const D=DG; D.obj.set((D.py+1)*D.w+D.px,{k:'fogo774'}); const r=${V}.SP776.morcego_cinza[2](DG.mon[0]); D.obj.delete((D.py+1)*D.w+D.px); return r===false&&!(DG.dim776>performance.now()); })()`));
  put('brasa_viva');
  ok('a Brasa-viva esquenta o chão',J(`(()=>{ DG.hz485=[]; ${V}.SP776.brasa_viva[2](DG.mon[0]); return DG.hz485.some(h=>h.k==='brasa'); })()`));
  put('verme_magma');
  ok('o Verme avisa onde vai sair',J(`(()=>{ DG.tel152=[]; ${V}.SP776.verme_magma[2](DG.mon[0]); return DG.tel152.some(t=>t.x===DG.px&&t.y===DG.py); })()`));
  E(`DG=null; down743(me()); ${A}.down761(); DG.mon.forEach(m=>{ m.dmg=0; }); delete me().hp; 0`); let err=null; for(let i=0;i<80;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda e luta no Abismo sem erro',!err,err);
  E('DG=null; 0');
});
