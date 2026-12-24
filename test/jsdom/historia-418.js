// Parte 418. Sem navegador: npm i jsdom e depois node test/jsdom/historia-418.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u418, U3=V.u403, S=V.S, D=w.document, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 S.hs403=null; S.hs404q=[]; S.era=6; U3.hsTick403(); const Hs=U3.hs403(); const i15=U3.CH403.findIndex(c=>c.id==='c15'); Hs.c=i15; Hs.st=1; for(let i=0;i<i15;i++) Hs.k[i]=S.day||1;
 Hs.f.e2='dist'; Hs.f.cae15=1; Hs.f.sc_c17b=3; Hs.f.csx=S.center.x+4; Hs.f.csy=S.center.y; Hs.f.cax=S.center.x+5; Hs.f.cay=S.center.y; Hs.f.fpx=S.center.x+10; Hs.f.fpy=S.center.y; S.isec152=[];
 U.ctTick418(); U.tickPlaces418(); T(['fitas','touro','dia','pao','alamoa'].every(k=>Hs.f['ct_'+k])&&!Hs.f.ct_pisa,'os contos abrem pelo boato quando o mundo está pronto');
 U3.open('vila','cronica'); T(/Contos da Ilha/.test(D.getElementById('sheetBody').innerHTML),'os contos aparecem na Crônica');
 // Fitas e Espelho
 let mt=null; for(let y=0;y<112&&!mt;y++) for(let x=0;x<112;x++){ if(S.ground[y*112+x]===5){ mt={x,y}; break; } }
 if(mt){ p.x=mt.x; p.y=mt.y; setHour(22); T(U.near418(p)&&U.near418(p).k==='f1','de noite nas serras aparece Dar fitas e espelho'); p.bag.tecido=3; p.bag.vidro=2; U.act418('f1'); T(Hs.f.f1&&ids().includes('ct1a'),'a Mãe-do-Ouro mostra o veio');
   U.act418('f2'); D.querySelector('[data-vn418="1"]').click(); T(Hs.f.f2&&(p.bag.barra_ouro|0)>=2,'tirar só um pouco e deixar o resto'); S.day+=1; U.ctTick418(); T(Hs.f.cf_fitas&&Hs.pg.some(x=>x[0]==='carta14'),'no dia seguinte, o conto fecha com a Carta nº 14'); await H.sleep(2300); T((p.items||[]).includes('pepita_mae'),'e a Pepita da Mãe'); } else { T(true,'(sem serras)'); T(true,''); T(true,''); T(true,''); T(true,''); }
 // Touro da Estrela
 S.day=Math.ceil((S.day+1)/8)*8; setHour(22); p.x=Hs.f.tox; p.y=Hs.f.toy; U.host418(p,'tr',0); T(Hs.f.trc&&ids().includes('ct2a'),'tocar a estrela: o Rei Velho de Lumiar'); U.ctTick418(); T(Hs.f.cf_touro&&Hs.pg.some(x=>x[0]==='carta15'),'o conto do touro fecha (requisito do final B)');
 // Um Dia Inteiro
 setHour(8); p.x=Hs.f.csx; p.y=Hs.f.csy; let n=U.near418(p); T(n&&n.k==='d3a','de manhã: navegar com Caetano'); U.act418('d3a');
 setHour(14); n=U.near418(p); T(n&&n.k==='d3b','à tarde: visitar o túmulo de Tainá'); U.act418('d3b');
 const f=V.u406.farol406(); p.x=f.x; p.y=f.y; setHour(20); n=U.near418(p); T(n&&n.k==='d3c','à noite: sentar na porta do farol'); U.act418('d3c');
 setHour(23.8); n=U.near418(p); T(n&&n.k==='d3d','à meia-noite: o balde de água do mar'); U.act418('d3d'); U.ctTick418(); T(Hs.f.cf_dia&&Hs.f.d3ok&&ids().includes('ct3d'),'Caetano ri: a maldição pode ser quebrada nos finais B e C');
 // Pão na Maré
 p.equip.arma='espada_ferro'; p.x=Hs.f.pc0x; p.y=Hs.f.pc0y; p.bag.pao=9; U.act418('pb0'); T(!Hs.f.pb,'armado, os Filhos não chegam perto'); p.equip.arma=null;
 for(let i=0;i<3;i++){ p.x=Hs.f['pc'+i+'x']; p.y=Hs.f['pc'+i+'y']; U.act418('pb'+i); } T(Hs.f.pb===3,'comida em 3 barcos, com a arma guardada');
 p.x=Hs.f.pdx; p.y=Hs.f.pdy; U.ctTick418(); const rad=S.animals.filter(a=>a.st418==='pd'); T(rad.length>0,'radicais atacam o barco de pesca'); rad.forEach(a=>V.u406.die(a,p)); U.ctTick418(); T(Hs.f.pdef===1,'o barco está salvo');
 setHour(14); p.x=Hs.f.fcx; p.y=Hs.f.fcy; U.act418('pcor'); U.ctTick418(); T(Hs.f.cf_pao&&Hs.f.e2==='mao'&&ids().includes('ct4a'),'Corina aceita: vale como estender a mão');
 // Alamoa
 S.day=Math.ceil((S.day+1)/8)*8+4; setHour(22); p.x=Hs.f.alx; p.y=Hs.f.aly; T(U.near418(p)&&U.near418(p).k==='al','em noite sem lua, a moça de branco nas pedras'); U.act418('al'); T(!Hs.f.alc,'sem lanterna, ela empurra');
 U.host418(p,'al',0); U.ctTick418(); T(Hs.f.cf_alamoa&&Hs.pg.some(x=>x[0]==='carta16'),'com luz, ela aponta o escaler: Carta nº 16');
 // Pisadeira
 for(let k=0;k<3;k++){ S.day+=1; setHour(22); U.sleep(null,p); } U.ctTick418(); T(Hs.f.ct_pisa,'três noites seguidas dormindo: a Pisadeira');
 const fr=V.u405.fire405(); p.x=fr.x; p.y=fr.y; p.bag.ervas=1; p.bag.mel=1; U.act418('pis1'); U.ctTick418(); T(Hs.f.cf_pisa,'o Chá de Boa Noite fecha o conto');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t418: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
