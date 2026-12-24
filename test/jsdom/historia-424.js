// Parte 424. Sem navegador: npm i jsdom e depois node test/jsdom/historia-424.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u424, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl);
 const setDH=(d,h)=>{ S.day=d; S.t=d-1+(((h-6+24)%24)/24); };
 S.hs403=null; S.hs404q=[]; S.era=7; U3.hsTick403(); const Hs=U3.hs403(); const i24=U3.CH403.findIndex(c=>c.id==='c24'); for(let i=0;i<i24;i++) Hs.k[i]=1; Hs.c=i24; Hs.st=0; U3.hsTick403(); T(!!Hs.st,'capítulo 24 aberto');
 // sem bardo: a vila vota
 U3.open('vila','cronica'); let h=D.getElementById('sheetBody').innerHTML; T(!D.querySelector('[data-cm420^="f4:"]')&&!!D.querySelector('[data-cm424="fv"]'),'sem bardo, não tem Escolher: a vila abre uma votação');
 T(!U.host420(p,'f4',1)&&Hs.f.fr4==null,'sem bardo, ninguém escolhe sozinho');
 D.querySelector('[data-cm424="fv"]').click(); T(Hs.f.vk==='fr4v','a votação da melodia abre'); U3.open('vila','cronica'); const vb=D.querySelector('[data-vt406="2"]'); T(!!vb,'botões de voto'); vb.click();
 await H.sleep(2300); T(Hs.f.fr4===2,'com todos votando, a melodia 3 fecha a Cantiga',Hs.f.fr4);
 // com bardo: só ele escolhe
 Hs.f.fr4=null; delete Hs.f.fr4v; const q=S.ents.find(e=>e.id!==p.id); p.prof='bardo'; U3.open('vila','cronica'); h=D.getElementById('sheetBody').innerHTML; T(/ofício de bardo/.test(h)&&!!D.querySelector('[data-cm420="f4:0"]'),'com bardo, a Crônica diz quem escolhe');
 T(U.host420(p,'f4',0)&&Hs.f.fr4===0,'o bardo escolhe');
 // a guarda acende o farol velho na vigília
 let g=U.guard424(); if(!g){ q.prof='guarda'; g=q; } S.farol152=0; Hs.f.vgd=20; setDH(20,21); T(V.u420.vgOn420(),'vigília acontecendo');
 U3.open('vila','cronica'); const gb=D.querySelector('[data-cm424="gf"]'); T(!!gb,'aparece Pedir à guarda'); gb.click(); T(!!Hs.f.gf424,'pedido feito');
 setDH(20,22.2); U.tick424(); T(S.farol152===1,'uma hora depois, a guarda acende o farol velho');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t424: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
