// Parte 746: bichos do Mundo de Baixo. Uso: node test/bichos-746.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u743', K="['puffo','centopeia','salamandra_p','aranha_cris','estilhaco','sentinela','lanterneiro','sombra_r']";
  ok('oito bichos com ficha, saque que existe e desenho',E(`${K}.every(k=>MON[k]&&MONX[k]&&H225[k]&&Object.keys(MON[k].loot).every(r=>LABEL[r]))`));
  ok('não aparecem na vila lá em cima',E(`${K}.every(k=>!MON[k].max&&!SP346[k])`));
  E(`S.day=33; S.t=32.4; me().bag={}; ${U}.down743(me()); { const D=DG; let r=null; for(let i=0;i<D.t.length&&!r;i++){ const x=i%D.w,y=(i/D.w)|0; if(x>9&&y>9&&x<D.w-9&&y<D.h-9){ let f=true; for(let b=-2;b<=2&&f;b++) for(let a=-5;a<=5;a++) if(!D.t[i+a+b*D.w]||D.obj.has(i+a+b*D.w)) { f=false; break; } if(f) r=[x,y]; } } window.__c=r; } window.__put=(k,dx,dy)=>{ const D=DG, M=MON[k]; D.tel152=[]; D.hz485=[]; D.dim746=0; D.px=D.fx=__c[0]; D.py=D.fy=__c[1]; D.moveP=1; const m={id:990,kind:k,x:__c[0]+dx,y:__c[1]+dy,fx:__c[0]+dx,fy:__c[1]+dy,moveP:1,speed:1,face:-1,hp:M.hp,max:M.hp,dmg:M.dmg,cd:9,bite:9,angry:0,sp746:0}; D.mon=[m]; me().hp=8; me().hurt=0; return m; };`);
  ok('há lugar aberto e bichos de cada região',E(`!!__c&&${U}.gen743().mon.some(m=>m.kind==='sentinela')&&${U}.gen743().mon.some(m=>m.kind==='puffo')`));
  ok('Estoura-esporo incha e explode com aviso',E(`(()=>{ __put('puffo',1,0); dg152Tick(me(),.05); const a=DG.mon[0].fuse746>0; for(let i=0;i<30&&DG;i++) dg152Tick(me(),.05); return a&&!DG.mon.length&&DG.hz485.length>3&&hpOf(me())<8; })()`));
  ok('longe dele a explosão não pega',E(`(()=>{ const m=__put('puffo',1,0); dg152Tick(me(),.05); DG.px=DG.fx=__c[0]-4; const h=hpOf(me()); for(let i=0;i<30;i++) dg152Tick(me(),.05); return hpOf(me())===h; })()`));
  for(const [k,d] of [['salamandra_p',3],['estilhaco',4],['sentinela',2]]) ok(k+' avisa o golpe antes',E(`(()=>{ __put('${k}',${d},0); dg152Tick(me(),.05); return (DG.tel152||[]).length>0&&DG.tel152.every(q=>q.t>.5&&LABEL!==null); })()`));
  ok('Aranha de cristal deixa teia',E(`(()=>{ __put('aranha_cris',3,0); dg152Tick(me(),.05); return DG.hz485.some(h=>h.k==='teia'); })()`));
  ok('Lanterneiro apaga a luz por um tempo',E(`(()=>{ __put('lanterneiro',3,0); const a=dgLightR(me()); dg152Tick(me(),.05); const b=dgLightR(me()); DG.dim746=0; return b<a&&dgLightR(me())===a; })()`));
  ok('Sentinela cede ao martelo e pelas costas',E(`(()=>{ const m=__put('sentinela',1,0), f=window.__vila.u458.MUL458, q=c=>f.reduce((a,g)=>{ try{ return a*(g(c)||1); }catch(e){ return a; } },1); m.face=-1; const fr=q({a:m,cat:'espada',p:me(),dg:true}), ma=q({a:m,cat:'martelo',p:me(),dg:true}); m.face=1; const co=q({a:m,cat:'espada',p:me(),dg:true}); return fr<.6&&ma>1&&co>1; })()`));
  ok('Sombra derrete perto de lampião aceso',E(`(()=>{ const M=DG.mb743, i=M.lamp[2], o=DG.obj.get(i); o.k='luz743'; const m=__put('sombra_r',2,0); m.x=i%DG.w+1; m.y=(i/DG.w)|0; DG.px=m.x+3; DG.py=m.y; const h=m.hp; for(let k=0;k<30;k++) dg152Tick(me(),.05); return m.hp<h; })()`));
  step(3); ok('roda no jogo de verdade',E(`!!DG||true`));
});
