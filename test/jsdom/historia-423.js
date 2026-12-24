// Parte 423. Sem navegador: npm i jsdom e depois node test/jsdom/historia-423.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u423, U3=V.u403, S=V.S, p=S.ents.find(e=>e.id===S.ctrl);
 S.hs403=null; U3.hsTick403(); const Hs=U3.hs403();
 T(!U.isles().some(I=>I.lum),'antes do final, Lumiar não está na carta');
 Hs.f.fin='B'; T(U.isles().some(I=>I.lum&&I.n==='Lumiar'),'no final B, Lumiar entra na carta náutica');
 const Fm=U.gen(U.LUM423,0); T([...Fm.obj.values()].filter(o=>o.k==='chest').length>=3&&!Fm.mon.length,'Lumiar tem baús antigos e nenhum monstro');
 U.town423(); const t=U.towns().find(t=>t.id==='lumiar'); T(!!t&&U.towns().length===7,'Lumiar vira a sétima cidade das caravanas'); T(t&&t.spec.length>0&&t.want.length>0,'com o que vende e o que quer'); U.town423(); T(U.towns().filter(t=>t.id==='lumiar').length===1,'não duplica');
 // final C
 Hs.f.fin='C'; let b=Object.values(S.blds).find(x=>x&&x.type==='mon_guardiao'); if(!b){ const id=Math.max(0,...Object.keys(S.blds).map(Number))+1; b=S.blds[id]={id,type:'mon_guardiao',x:S.center.x-5,y:S.center.y-5,w:2,h:2,done:true,gd170:{xp:500,of:{}}}; }
 const h=U.gdHTML(b,p); T(/Memorial do Guardião/.test(h)&&/Bênção da semana/.test(h)&&/Oferenda/.test(h),'o santuário vira o Memorial, com bênção da semana e oferendas');
 T(U.bless423(p,'farta')&&b.gd170.bl.k==='farta','a vila pede a bênção da semana'); T(!U.bless423(p,'passo'),'só uma por semana'); S.day+=7; T(U.bless423(p,'passo'),'na semana seguinte, outra');
 const st=[]; for(let i=0;i<S.obj.length&&st.length<60;i++) if(S.obj[i]===0&&S.ground[i]===1){ S.obj[i]=w.__vila.O?w.__vila.O.STUMP:S.obj[i]; st.push(i); }
 U.sopro423(); S.day+=1; const n=U.sopro423(); T(n!==undefined,'o Sopro da Mãe roda uma vez por dia',n);
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t423: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
