// Parte 889: os finais da mitologia própria. Uso: node test/mito-889.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const OLD='/Tainá|Caetano|Naiá|Saci|Matinta|Boiúna|Lumiar|Filhos da Maré|Cobra|\\belos?\\b|encantad|Sopro da Mãe|Olho de Fogo|Mãe-do-Ouro|corrente|Iraci|cabeça enorme/';
  ok('nomes novos dos finais',J(`[FNM420.A,FNM420.B,FNM420.C,FNM420.D].join('|')`)==='A Estrela Dorme|A Estrela Sobe|A Faísca Sobe|Ninguém Canta');
  ok('capítulos 24 e 25 com nome novo',J(`['c24','c25'].map(k=>CH403.find(c=>c.id===k).t).join('|')`)==='A Vigília|O Amanhecer');
  const BAD=J(`(()=>{ const H=S.hs403||(S.hs403=hsClean403({})), F=H.f, out=[]; Object.assign(F,{e2:'mao',cae15:1,cf_dia:1,cf_adiv:1,gor:1,btok:1,cf_fitas:1,f2:1,ofo:1});
    for(const f of ['A','B','C','D']){ F.fin=f; finLines420().forEach(l=>{ const sp=SPK404[l[0]]; if(${OLD}.test(l[1])||!sp||/Boiúna|Saci|Matinta|Caetano/.test(sp().name)) out.push(f+':'+l[0]); if(l[1].length>180) out.push('longa '+f); }); }
    visits420().forEach(l=>{ const sp=SPK404[l[0]]; if(${OLD}.test(l[1])||!sp||/Saci|Matinta/.test(sp().name)) out.push('vis:'+l[0]); });
    const R=req420(); for(const k in R) R[k].forEach(x=>{ if(${OLD}.test(x[1])) out.push('req '+x[1]); });
    for(const k of ['frase4','finA','finB','finC','fimA','fimB','fimC','fimD','irmas','despertar','espuma']) if(${OLD}.test(PG403[k])) out.push('pg '+k);
    for(const k of ['c24a','c25a','c25s']) SC404[k].l.forEach(l=>{ if(${OLD}.test(l[1])) out.push('sc '+k); });
    for(const k of ['A','B','C']) if(${OLD}.test(FDS420[k])) out.push('fds '+k);
    if(${OLD}.test(CORD404.c25)) out.push('cord'); F.fin=null; return out; })()`);
  ok('nenhum nome antigo nas falas, visitas, páginas e requisitos',BAD.length===0,BAD);
  ok('cada final canta a sua última frase',J(`(()=>{ const F=S.hs403.f, r={}; for(const f of ['A','B','C']){ F.fin=f; r[f]=finLines420().map(l=>l[1]).join(' '); } F.fin=null; return r.A.includes('dorme, que o céu espera mais um pouco')&&r.B.includes('sobe, estrela, que o céu é teu')&&r.C.includes('vai, faísca, e cobre o céu por nós'); })()`));
  ok('manchete do amanhecer',J(`(()=>{ const F=S.hs403.f; F.fin='B'; const a=HD404.c25; F.fin=null; return a==='A ESTRELA SUBIU'&&HD404.c25==='A estrela acordou com o sol'; })()`));
  const CAM=J(`(()=>{ const H=S.hs403, c0=H.c, s0=H.st; H.c=CH403.findIndex(c=>c.id==='c24'); H.st=1; const h=window.__vila.u420.camHTML420(); H.c=c0; H.st=s0; return h; })()`);
  ok('Caminhos do Amanhecer na Crônica',CAM.includes('Caminhos do Amanhecer')&&CAM.includes('A Estrela Dorme')&&!new RegExp(OLD.slice(1,-1)).test(CAM),CAM.slice(0,200));
  ok('o voto pergunta a frase',J(`VOTE406.ef.q`)==='Qual frase a vila canta no fim da Cantiga?');
  ok('final B põe a Cidade Acesa na carta',J(`(()=>{ const F=S.hs403.f; F.fin='B'; const L=extra427(); F.fin=null; return L.some(I=>I.n==='Cidade Acesa')&&!L.some(I=>/Lumiar/.test(I.n)); })()`));
  ok('final C: Nuno volta a pescar e ninguém é enterrado',J(`(()=>{ const F=S.hs403.f; F.fin='C'; F.cae15=1; F.cf_dia=1; delete F.caeD; const g=(S.graves||[]).length; window.__vila.u432.caeBury432(); const r=(S.graves||[]).length===g&&(S.log||[]).some(l=>/Nuno voltou a pescar/.test(l.txt||'')); F.fin=null; return r; })()`));
  ok('final B: a faísca vai para o barco de Nuno',J(`SC404.c25s.t==='Uma faísca na proa'&&/proa do barco/.test(PG403.espuma)&&SC404.c25s.l.some(l=>l[0]==='tai')`));
  ok('textos gravados dos finais e os marcos trocados',J(`(()=>{ S.log.push({d:1,txt:'Os sete elos foram fundidos com o Martelo de Brás: o Sino dos Sete Elos.'}); (S.marcos||(S.marcos=[])).push({d:1,txt:'Selo do Sono: a vila cantou a Cobra de volta ao sono, por mais uma era.'}); S.mt880=0; migrate880(); return S.log.some(l=>/Facho das Sete Brasas/.test(l.txt))&&S.marcos.some(m=>/estrela voltou a dormir/.test(m.txt))&&!S.marcos.some(m=>/Cobra/.test(m.txt))&&S.mt880>=9; })()`));
  ok('Furta-brasa fala com o nome dele',J(`SPK404.saci().name`)==='Furta-brasa');
  ok('legenda do anel fala da Brecha',J(`(()=>{ try{ return /A Brecha:/.test(hsHTML403())&&!/Cauda e boca/.test(hsHTML403()); }catch(e){ return String(e); } })()`)===true);
  ok('desenhos do amanhecer rodam',J(`(()=>{ try{ const c=document.createElement('canvas').getContext('2d'); const F=S.hs403.f; F.fin='C'; F.find=S.day|0; drawHead420(c); F.fin=null; return true; }catch(e){ return String(e); } })()`)===true);
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
