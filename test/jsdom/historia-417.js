// Parte 417. Sem navegador: npm i jsdom e depois node test/jsdom/historia-417.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u417, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 S.hs403=null; S.hs404q=[]; S.era=7; U3.hsTick403(); const Hs=U3.hs403(); const i23=U3.CH403.findIndex(c=>c.id==='c23'); T(i23>0,'o capítulo 23 existe');
 Hs.c=i23; Hs.st=0; Hs.d={}; for(let i=0;i<i23;i++) Hs.k[i]=S.day||1; Hs.f.baia=1; Hs.f.e2='dist'; Hs.f.cae15=1; Hs.f.cnt=2; U3.hsTick403(); T(Hs.st,'capítulo 23 começa');
 let wt=null; for(let y=1;y<111&&!wt;y++) for(let x=1;x<111;x++){ if(S.ground[y*112+x]>1&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>S.ground[(y+b)*112+x+a]<=1)){ wt={x,y}; break; } }
 p.x=wt.x; p.y=wt.y; const n=U.near(p); T(n&&n.k==='lm','na beira d\'água aparece Mergulhar em Lumiar',n);
 for(let f=1;f<=5;f++){ const G=U.lmGen417(f); const v=[...G.obj.values()]; T(v.some(o=>o.ar)&&v.some(o=>o.enc!=null)&&(f===5||v.some(o=>o.k==='down')),`andar ${f}: bolsões de ar, um encantado${f<5?' e a descida':''}`); }
 U.lmEnter417(p); let Dg=U.dg(); T(Dg&&Dg.lm417&&Dg.air===100&&Hs.f.lmv.includes(p.id),'mergulhar entra em Lumiar com a barra de ar cheia');
 // ar
 Dg.obj.forEach((o,i)=>{ if(o.ar) Dg.obj.delete(i); }); U.airTick417(p,30); T(Dg.air<70,'fora dos bolsões o ar cai',Dg.air); const hp0=p.hp; Dg.air=0; U.airTick417(p,2.1); T(p.hp!==hp0,'sem ar, a vida cai aos poucos');
 // templo
 U.floor(3); Dg=U.dg(); T(Dg.floor===3,'desce até o Grande Templo');
 const ord=V.u408.ord408(S.seed||1); const press=k=>{ let at=null; Dg.obj.forEach((o,i)=>{ if(o.pil===k) at=i; }); Dg.px=at%Dg.w; Dg.py=((at/Dg.w)|0)+1; Dg.face=[0,-1]; Dg.mon=[]; U.action(p); };
 press(ord[1]); T(!Dg.pz417,'ordem errada não conta'); ord.forEach(press); T(Hs.f.cnt===3&&Hs.pg.some(x=>x[0]==='cantiga3'),'na ordem da Cantiga, a 3ª frase');
 // farol de Lumiar e o chefe
 U.floor(5); Dg=U.dg(); const b=Dg.mon.find(m=>m.boss); T(b&&b.kind==='lm_corina','mantendo distância, Corina guarda o último pilar');
 T(D.getElementById('dlg404'),'a cena do último pilar');
 const pull=k=>{ let at=null; Dg.obj.forEach((o,i)=>{ if(o.lev===k) at=i; }); Dg.px=at%Dg.w; Dg.py=((at/Dg.w)|0)+1; Dg.face=[0,-1]; const keep=Dg.mon; Dg.mon=[]; U.action(p); Dg.mon=keep; };
 pull(0); pull(1); T(!Hs.f.flu,'duas alavancas ainda não acendem'); pull(2); T(Hs.f.flu>0,'as três juntas acendem o Farol de Lumiar');
 b.hp=Math.floor(b.max*.4); U.tickDG(p,.016); T(b.ph417===1&&Dg.mon.some(m=>m.kind==='ls_cria'),'na metade, crias da Lua saem do chão (e Caetano fala com Corina)');
 U.host417(p,'win'); U.setDG(null); T(Hs.f.lmw===1&&ids().includes('c23d'),'vencida, Corina cai de joelhos');
 U3.hsTick403(); T(Hs.c===i23+1&&Hs.pg.some(x=>x[0]==='carta13'),'o capítulo 23 fecha com a Carta nº 13',{c:Hs.c});
 await H.sleep(2300); T((p.tt||[]).some(x=>x.t==='Quem Viu Lumiar'),'quem entrou vira Quem Viu Lumiar',p.tt);
 // o outro caminho
 Hs.f.e2='mao'; T(U.lmBoss417()==='lm_tiburcio','estendendo a mão, o chefe é Tibúrcio');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t417: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
