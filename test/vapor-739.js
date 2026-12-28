// Parte 739: a Era do Vapor. Uso: node test/vapor-739.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u739';
  E(`while(pop()<66) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); S.era=7; S.day=70; S.t=69.4; S.explored.fill(1); for(const k in LABEL) S.stock[k]=900; S.stock.moedas=3000; S.animals=[]; DZ62.length=0; FL282.t=-9; { const c=S.center; for(let y=c.y-16;y<c.y+18;y++) for(let x=c.x-16;x<c.x+16;x++){ if(!inb(x,y)||bldAt(x,y)) continue; const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; } }`);
  ok('era nova depois da Metrópole',E(`ERAS[8].n==='Cidade a vapor'&&!eraOk(8)`));
  ok('toda máquina usa material que existe e as linhas prontas funcionam',E(`Object.values(${U}.MQ739).every(m=>Object.keys(m.f).every(k=>LABEL[k]&&LABEL[m.f[k][1]]))&&${U}.PRE739.every(p=>${U}.batch739(p[0],p[1]))`));
  ok('a vila constrói os três, um por vez',E(`(()=>{ let n=0; for(let d=0;d<20;d++){ ${U}.day739(); const L=blds().filter(b=>${U}.VP739[b.type]&&!b.done); if(L.length>1) return false; L.forEach(b=>{ completeBld(b); n++; }); S.day++; S.t++; } return n===3; })()`),E(`JSON.stringify(blds().map(b=>b.type).filter(t=>/^vp_/.test(t)))`));
  ok('com os três prontos, vira Cidade a Vapor',E(`eraOk(8)`));
  E(`S.nb557=Object.assign({},S.nb557||{},{x:S.center.x+14,y:S.center.y+12,n:'Pedra Alta'}); S.tr739=null; for(let d=0;d<6;d++){ S.day++; S.t++; ${U}.day739(); } window.__l=S.tr739.L.find(l=>l.k==='aldeia');`);
  ok('trilhos chegam, sem pulo na diagonal',E(`!!__l&&${U}.ready739(__l)&&__l.i.every((v,j)=>!j||Math.abs(v%W-__l.i[j-1]%W)+Math.abs((v/W|0)-(__l.i[j-1]/W|0))===1)`),E(`JSON.stringify(S.tr739)`));
  ok('não se constrói em cima do trilho',E(`__l.i.every(i=>!canPlace(i%W,(i/W)|0))`));
  ok('o trem vai, para e volta',E(`(()=>{ const s=new Set(); let a=null, jump=0; for(let k=0;k<2000;k++){ const q=${U}.pos739(__l,70+k*.05/480); s.add(q.stop+':'+q.dir); if(a!=null&&Math.abs(q.d-a)>.3) jump++; a=q.d; } return s.has('-1:1')&&s.has('0:1')&&s.has('1:-1')&&s.has('0:-1')&&jump===0; })()`));
  ok('embarca, viaja e desce no destino',E(`(()=>{ const p=me(), s=${U}.at739(__l,0), e=${U}.at739(__l,__l.i.length-1); p.x=p.fx=s.x; p.y=p.fy=s.y+(walk(s.x,s.y+1)?1:0); let k=0; while(${U}.pos739(__l).stop!==-1&&k++<4000) S.t+=.05/480; const b=${U}.board739(p); let q=0; while(${U}.RD()&&q++<4000){ S.t+=.05/480; ${U}.ride739(); } return b&&!p.tr739&&Math.hypot(p.x-e.x,p.y-e.y)<4; })()`),E(`JSON.stringify([me().x,me().y,__l.to])`));
  ok('a ação de embarcar aparece',E(`(()=>{ const t=playerTarget(me()); return !!t&&t.kind==='tr739'; })()`),E(`JSON.stringify(playerTarget(me()))`));
  ok('traz carga por dia',E(`(()=>{ const t=S.stock.tecido; S.day++; S.t++; ${U}.day739(); return S.stock.tecido>=t+1&&S.vp739.cg.moedas>=20; })()`));
  ok('linha montada à mão: máquina errada não entra',E(`(()=>{ const a=${U}.set739(0,'b','minerio'), b=${U}.set739(0,'m','serra'), c=${U}.set739(0,'m','forno'), d=${U}.set739(0,'m','martelo'); return a===null&&typeof b==='string'&&c===null&&d===null&&S.vp739.f.L[0].a===0; })()`));
  ok('a linha produz aço e respeita a reserva',E(`(()=>{ S.t=Math.floor(S.t)+.23; let g=0; while(!(hour()>=9&&hour()<10)&&g++<200) S.t+=.02; const a=S.stock.aco, m=S.stock.minerio; for(let h=0;h<4;h++){ ${U}.hour739(); S.t+=1/24; } const r=S.stock.aco>a&&S.stock.minerio<m; S.stock.minerio=31; const n=S.stock.aco; for(let h=0;h<4;h++){ ${U}.hour739(); S.t+=1/24; } return r&&S.stock.minerio===31&&S.stock.aco===n; })()`));
  ok('sem carvão tudo para, nada se perde',E(`(()=>{ const k=S.stock.carvao; S.stock.carvao=0; S.day++; S.t++; ${U}.day739(); const r=!S.vp739.on&&!${U}.run739(__l)&&S.tr739.L.length>0; S.stock.carvao=k; S.day++; ${U}.day739(); return r&&!!S.vp739.on; })()`));
  ok('painéis e Governo',E(`blds().filter(b=>${U}.VP739[b.type]).every(b=>${U}.panel739(b,me()).length>60)&&/Era do Vapor/.test(governoHTML(me(),true))`));
  ok('fica no save',E(`(()=>{ const a=S.tr739.L.length, r=JSON.stringify(snapshot()); return loadFrom(r)&&S.tr739.L.length===a&&S.vp739.f.L[0].m.join()==='forno,martelo'; })()`));
  ok('save estranho não quebra',E(`(()=>{ const a=${U}.cleanV739({f:{L:[{b:'<x>',m:['zz']}],lv:99},cg:{zz:1}}), b=${U}.cleanR739({L:[{k:'x'},null,{k:'mina',i:[-1,2]}]}); return a.f.L.length===3&&a.f.lv===3&&!b.L.length; })()`));
});
