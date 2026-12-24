// Parte 427. Sem navegador: npm i jsdom e depois node test/jsdom/historia-427.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u427, U3=V.u403, U8=V.u418, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl);
 const setDH=(d,h)=>{ S.day=d; S.t=d-1+(((h-6+24)%24)/24); };
 let cais=Object.values(S.blds).find(b=>b&&b.type==='cais'); if(!cais){ const id=Math.max(0,...Object.keys(S.blds).map(Number))+1; cais=S.blds[id]={id,type:'cais',x:S.center.x+6,y:S.center.y+6,w:2,h:2,done:true}; } cais.done=true; cais.arq176={ship:1,f:{},po:{}};
 S.hs403=null; S.era=7; U3.hsTick403(); const Hs=U3.hs403();
 S.farol152=0; setDH(10,12); T(!U.extra427().length,'sem os faróis, a Ilha que Some não está na carta');
 S.farol152=1; Hs.f.fap=1; setDH(10,22); T(U.extra427().some(I=>I.som),'de noite, com os dois faróis, ela aparece na carta');
 setDH(11,12); T(!U.extra427().length,'de dia ela some'); Hs.f.som=1; T(U.extra427().some(I=>I.som),'depois que alguém pisa lá, fica na carta');
 U.chart(); let o=D.getElementById('arq176'); T(!!o&&!!o.querySelector('[data-x427="90"]'),'a carta náutica mostra a Ilha que Some');
 o.querySelector('[data-x427="90"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true})); o=D.getElementById('arq176'); T(!!o.querySelector('[data-x427go="90"]')&&/Ilha que Some/.test(o.querySelector('.pn').innerHTML),'escolher a ilha mostra Navegar até lá');
 Hs.f.fin='B'; U.chart(); o=D.getElementById('arq176'); T(!!o.querySelector('[data-x427="91"]'),'depois do final B, Lumiar entra na carta'); o.remove(); Hs.f.fin=null;
 // barcos do Pão na Maré nas ilhas
 Hs.f.ct_pao=1; delete Hs.f.cf_pao; const B=U.boatIsl427(); T(B.length===3,'três ilhas perto para os barcos');
 await H.sleep(700); T(Hs.f.pc0x===-99,'os barcos saem da praia da vila');
 const I=U.isles().find(x=>x.id===B[1]); const F=U.gen(I,0); const e=[...F.obj.entries()].find(([i,o])=>o.pb427===1); T(!!e,'a ilha tem o barco-acampamento dos Filhos');
 const Dd=Object.assign({isl:I,ci:{t:1},floor:1,loot:{}},F,{face:[0,-1],moveP:1}); const i=e[0]; U.setDG(Dd); let t=null; for(const [a,b] of [[0,1],[1,0],[-1,0],[0,-1]]){ Dd.px=i%F.w+a; Dd.py=((i/F.w)|0)+b; Dd.face=[-a,-b]; t=U.target(p); if(t&&t.k==='pb427') break; } T(t&&t.k==='pb427','perto do barco: Levar comida');
 p.equip=p.equip||{}; delete p.equip.arma; p.bag.pao=5; U.action(p); T(Hs.f.pbd1===1&&!Dd.obj.has(i),'com a arma guardada e 3 de comida, os Filhos aceitam'); U.setDG(null);
 // Tainá passageira
 const i13=U3.CH403.findIndex(c=>c.id==='c13'); Hs.c=i13; Hs.st=1; const tai=S.ents.find(x=>x.id!==p.id); Hs.f.tai=tai.id; Hs.f.tesc=p.id; delete Hs.f.tfa;
 let wt=null; for(let k=0;k<S.ground.length&&!wt;k++) if(S.ground[k]<=2){ const x=k%112, y=(k/112)|0; if(x>2&&y>2&&x<109&&y<109) wt={x,y}; } p.x=wt.x; p.y=wt.y; await H.sleep(700); T(tai.x===p.x&&tai.y===p.y&&Hs.f.tpas===1,'no barco, Tainá vai como passageira');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t427: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
