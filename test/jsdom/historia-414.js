// Parte 414. Sem navegador: npm i jsdom e depois node test/jsdom/historia-414.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u414, U3=V.u403, S=V.S, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 S.hs403=null; S.hs404q=[]; S.era=6; U3.hsTick403(); const Hs=U3.hs403(); const i18=U3.CH403.findIndex(c=>c.id==='c18'); T(i18>0,'o capítulo 18 existe');
 Hs.c=i18; Hs.st=0; Hs.d={}; for(let i=0;i<i18;i++) Hs.k[i]=S.day||1; Hs.f.e2='mao';
 U3.hsTick403(); U.tick414(); T(Hs.st&&ids().includes('c18d'),'estendendo a mão, Dita traz o recado');
 await H.sleep(2300); T((p.items||[]).includes('botas_brejo'),'e as Botas do Brejo',p.items);
 const enter=id=>{ const F=U.gen(id); const D=Object.assign({reg:id,ci:{t:2,key:'r-'+id,n:id,floors:1,x:0,y:0},floor:1,loot:{},spd:.27},F,{px:F.sx,py:F.sy,fx:F.sx,fy:F.sy,face:[0,1],moveP:1,seen:new Uint8Array(F.w*F.h)}); U.setDG(D); return D; };
 const at=(D,pred)=>{ let f=null; D.obj.forEach((o,i)=>{ if(f==null&&pred(o)) f=i; }); if(f==null) return false; const x=f%D.w, y=(f/D.w)|0; const n=[[0,1],[0,-1],[1,0],[-1,0]].find(([a,b])=>D.t[(y+b)*D.w+x+a]&&!D.obj.has((y+b)*D.w+x+a))||[0,1]; D.px=x+n[0]; D.py=y+n[1]; D.face=[-n[0],-n[1]]; return true; };
 // pântano
 let D=enter('pantano'); T([...D.obj.values()].some(o=>o.bpb===7)&&[...D.obj.values()].some(o=>o.lodo),'no pântano há o baú de pedra branca e a palafita de Seu Lodo');
 at(D,o=>o.bpb===7); let t=U.target(p); T(t&&t.k==='bpb','perto do baú aparece Abrir o baú de pedra branca'); U.action(p); T(Hs.f.ct7===1&&Hs.pg.some(x=>x[0]==='carta7'),'a Carta nº 7');
 at(D,o=>o.lodo); p.bag.lotus=1; t=U.target(p); T(t&&/Falar com Seu Lodo/.test(t.label),'sem lótus, só conversa'); U.action(p); T(!Hs.f.el4,'Seu Lodo pede 3 lótus ou a Hidra');
 p.bag.lotus=3; t=U.target(p); T(/Dar 3 lótus/.test(t.label),'com 3 lótus aparece Dar 3 lótus'); U.action(p); T(Hs.f.el4===1&&p.bag.lotus===0,'Seu Lodo troca a âncora pelos lótus: 4º Elo');
 U.setDG(null);
 // deserto
 D=enter('deserto'); T([...D.obj.values()].some(o=>o.bpb===8),'no deserto há outro baú de pedra branca');
 at(D,o=>o.bpb===8); U.action(p); T(Hs.f.ct8===1,'a Carta nº 8');
 const b=D.mon.find(m=>m.boss); if(b){ b.hp=0; let err=null; try{ U.kill(b,p); }catch(e){ err=String(e); } T(Hs.f.el5===1&&Hs.f.el5by===p.id,'o Rei de Areia cai e derruba o 5º Elo',err); } else T(false,'chefe do deserto presente');
 U.setDG(null); U3.hsTick403(); T(Hs.c===i18+1&&Hs.rw.some(r=>r.k==='elo4414:'+p.id&&r.m===110)&&Hs.rw.some(r=>r.k==='elo5414:'+p.id),'o capítulo 18 fecha: 110 moedas por elo',{c:Hs.c});
 // Hidra também vale
 { Hs.c=i18; Hs.st=1; Hs.f.el4=0; D=enter('pantano'); const h=D.mon.find(m=>m.boss); if(h){ h.hp=0; try{ U.kill(h,p); }catch(e){} T(Hs.f.el4===1,'vencer a Hidra também dá o 4º Elo'); } else T(false,'Hidra presente'); U.setDG(null); }
 // o outro caminho: anotação de Olavo
 { const H2=U3.hs403(); delete H2.f.c18x; H2.f.e2='dist'; U.tick414(); T(ids().includes('c18h'),'mantendo distância, o herdeiro acha a anotação de Olavo'); }
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t414: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
