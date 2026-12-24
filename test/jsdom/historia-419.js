// Parte 419. Sem navegador: npm i jsdom e depois node test/jsdom/historia-419.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u419, U8=V.u418, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 let cais=Object.values(S.blds).find(b=>b&&b.type==='cais'); if(!cais){ const id=Math.max(0,...Object.keys(S.blds).map(Number))+1; cais=S.blds[id]={id,type:'cais',x:S.center.x+6,y:S.center.y+6,w:2,h:2,done:true}; } cais.done=true; cais.arq176={ship:1,f:{},po:{}};
 S.hs403=null; S.hs404q=[]; S.era=6; U3.hsTick403(); const Hs=U3.hs403(); const i16=U3.CH403.findIndex(c=>c.id==='c16'); Hs.c=i16; Hs.st=1; for(let i=0;i<i16;i++) Hs.k[i]=S.day||1;
 Hs.f.e2='mao'; Hs.f.baia=1; ['adv1','adv2','adv3','adv4'].forEach(k=>Hs.pg.push([k,1])); p.mount={k:'cavalo'}; S.season=3;
 U8.ctTick418(); T(['fulo','alma','maedagua','adiv','lobo','corsario'].every(k=>Hs.f['ct_'+k]),'os contos 7 a 12 abrem pelo boato');
 // Fulozinha
 const fr=V.u405.fire405(); p.x=fr.x; p.y=fr.y; p.bag.mel=5; for(let k=0;k<3;k++){ S.day+=1; setHour(22); T(U.near419(p)&&U.near419(p).k==='fu',`noite ${k+1}: deixar um agrado na cerca`); U.act419('fu'); } U8.ctTick418(); T(Hs.f.cf_fulo&&Hs.f.fulo,'três noites seguidas: a Comadre cuida das montarias');
 // Alma
 const Dg={ci:{t:1},floor:2,w:10,h:10,px:1,py:1,obj:new Map(),mon:[]}; U.setDG(Dg); U.fltTick419(); U.FLT419.t-=21000; U.fltTick419(); U.setDG(null); T(Hs.f.flt&&p.bag.flauta_bambu===1,'no fundo de uma caverna, a flauta de bambu');
 p.x=Hs.f.fcx||S.center.x; p.y=Hs.f.fcy||S.center.y; if(Hs.f.fcx==null){ Hs.f.fcx=p.x; Hs.f.fcy=p.y; } T(U.near419(p)&&U.near419(p).k==='fld','perto dos Filhos aparece Devolver a flauta'); U.act419('fld'); U8.ctTick418(); T(Hs.f.cf_alma&&ids().includes('ct8a'),'a alma descansa');
 // Mãe-d'Água
 U8.ctTick418(); setHour(18); p.x=Hs.f.max; p.y=Hs.f.may; p.po160='dancar'; for(let k=0;k<21;k++) U.madTick419(); U8.ctTick418(); T(Hs.f.cf_maedagua&&Hs.f.mae&&Hs.pg.some(x=>x[0]==='carta17'),'dançar ao entardecer: a volta da Cantiga (menos vozes no final C)'); p.po160=undefined;
 // Adivinhas
 U3.open('vila','cronica'); T(D.querySelectorAll('[data-adv419]').length===12,'as quatro adivinhas aparecem na Crônica, com três respostas cada');
 D.querySelector('[data-adv419="0:1"]').click(); T(!Hs.f.advok,'resposta errada não conta');
 U.ADV419.forEach((a,i)=>{ D.querySelector(`[data-adv419="${i}:${a[3]}"]`).click(); }); U8.ctTick418(); T(Hs.f.cf_adiv&&ids().includes('ct10a'),'todas certas: a Matinta aparece de dia'); await H.sleep(2300); T((p.items||[]).includes('pena_matinta'),'e dá a Pena da Matinta');
 // Lobo Branco
 let sn=null; for(let y=0;y<112&&!sn;y++) for(let x=0;x<112;x++){ if(S.ground[y*112+x]===6){ sn={x,y}; break; } }
 if(sn){ p.x=sn.x; p.y=sn.y; setHour(12); U.act419('lbv'); U.host419(p,'lbv',0); p.bag.carne=5; for(let k=0;k<3;k++){ S.day+=1; S.season=3; setHour(22); U.act419('lbn'); } U8.ctTick418(); T(Hs.f.cf_lobo&&Hs.pg.some(x=>x[0]==='carta18'),'carne três noites: o lobo branco e a Carta nº 18'); } else { U.host419(p,'lbv',0); for(let k=0;k<3;k++){ S.day+=1; U.host419(p,'lbn',0); } U8.ctTick418(); T(Hs.f.cf_lobo,'(sem neve no mapa) o lobo branco'); }
 // Corsário
 const L=U.isl419(); T(L.length===3&&new Set(L).size===3,'três ilhas para as marcas do Corsário',L);
 for(let j=0;j<3;j++){ const I={id:L[j],d:1,bio:'tropical',n:'x'}; const F=U.gen(I,0); const e=[...F.obj.entries()].find(([i,o])=>o.csk===j+1); T(!!e,`na ilha ${j+1} há a marca ${j<2?'de caveira':'e o baú'}`); if(!e) continue; const Dd=Object.assign({isl:I,ci:{t:1},floor:1,loot:{}},F,{px:F.sx,py:F.sy,face:[0,-1],moveP:1}); U.setDG(Dd); const i=e[0]; Dd.px=i%F.w; Dd.py=((i/F.w)|0)+1; Dd.face=[0,-1]; let t=U.target(p); if(!t||t.k!=='csk'){ for(const [a,b] of [[1,0],[-1,0],[0,-1]]){ Dd.px=i%F.w+a; Dd.py=((i/F.w)|0)+b; Dd.face=[-a,-b]; t=U.target(p); if(t&&t.k==='csk') break; } } U.action(p); U.setDG(null); }
 U8.ctTick418(); T(Hs.f.cf_corsario&&Hs.pg.some(x=>x[0]==='carta19')&&ids().includes('ct12a'),'o baú do Corsário: Carta nº 19, e com a paz, o tesouro volta aos Filhos');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t419: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
